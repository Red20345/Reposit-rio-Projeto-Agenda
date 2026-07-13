require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const path = require("path");
const helmet = require("helmet");
const csrf = require("csurf");
const bcrypt = require("bcryptjs");

const dns = require("dns");
dns.setServers(["1.1.1.1"]);

// ========== CONEXÃO COM MONGODB ==========
mongoose
  .connect(process.env.CONNECTIONSTRING, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Conectado ao MongoDB");
    app.emit("pronto");
  })
  .catch((e) => {
    console.log("❌ Erro ao conectar MongoDB:", e);
    process.exit(1);
  });

// ========== MODELO DE USUÁRIO ==========
const UserSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  senha: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", UserSchema);

// ========== MIDDLEWARES DE SEGURANÇA ==========
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        connectSrc: ["'self'", "http://localhost:*", "https://localhost:*"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: false,
    crossOriginResourcePolicy: false,
  }),
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.resolve(__dirname, "public")));

// ========== CONFIGURAÇÃO DA SESSÃO ==========
const sessionOptions = session({
  secret: process.env.SECRET || "minha_chave_secreta_123456",
  store: MongoStore.create({ mongoUrl: process.env.CONNECTIONSTRING }),
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 dias
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  },
});
app.use(sessionOptions);
app.use(flash());

// ========== CSRF PROTECTION ==========
const csrfProtection = csrf({ cookie: false });
app.use(csrfProtection);

// ========== MIDDLEWARE GLOBAL ==========
const middlewareGlobal = (req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.csrfToken = req.csrfToken();
  res.locals.currentPath = req.path;
  console.log(`📍 Rota acessada: ${req.method} ${req.path}`);
  console.log(
    `👤 Usuário logado: ${req.session.user ? req.session.user.email : "Não logado"}`,
  );
  next();
};

app.use(middlewareGlobal);

// ========== MIDDLEWARE DE AUTENTICAÇÃO ==========
const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    req.flash(
      "errors",
      "🔒 Você precisa estar logado para acessar esta página",
    );
    return res.redirect("/login");
  }
  next();
};

// ========== CONFIGURAÇÃO DAS VIEWS ==========
app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

// ========== CONTROLLERS ==========

// Home Controller
const homeController = {
  paginaInicial: (req, res) => {
    res.render("index", {
      titulo: "🏠 Página Inicial",
      mensagem: "Bem-vindo ao nosso sistema de autenticação!",
    });
  },
  trataPost: (req, res) => {
    const { nome, email, mensagem } = req.body;
    console.log("📩 Mensagem recebida:", { nome, email, mensagem });
    req.flash("success", "✅ Mensagem enviada com sucesso!");
    res.redirect("/contato");
  },
};

// Auth Controller
const authController = {
  // Página de Login
  loginPage: (req, res) => {
    if (req.session.user) {
      return res.redirect("/");
    }
    res.render("login", {
      titulo: "🔐 Login",
    });
  },

  // Processar Login
  login: async (req, res) => {
    try {
      const { email, senha } = req.body;
      console.log(`🔑 Tentativa de login: ${email}`);

      // Buscar usuário no banco
      const user = await User.findOne({ email });
      if (!user) {
        console.log(`❌ Usuário não encontrado: ${email}`);
        req.flash("errors", "❌ Email ou senha incorretos");
        return res.redirect("/login");
      }

      // Verificar senha
      const senhaValida = await bcrypt.compare(senha, user.senha);
      if (!senhaValida) {
        console.log(`❌ Senha incorreta para: ${email}`);
        req.flash("errors", "❌ Email ou senha incorretos");
        return res.redirect("/login");
      }

      // Criar sessão
      req.session.user = {
        id: user._id,
        nome: user.nome,
        email: user.email,
      };

      req.session.save((err) => {
        if (err) {
          console.error("❌ Erro ao salvar sessão:", err);
          req.flash("errors", "❌ Erro ao fazer login");
          return res.redirect("/login");
        }
        console.log(`✅ Login bem-sucedido: ${user.email}`);
        req.flash("success", `🎉 Bem-vindo, ${user.nome}!`);
        res.redirect("/");
      });
    } catch (error) {
      console.error("❌ Erro no login:", error);
      req.flash("errors", "❌ Erro ao fazer login");
      res.redirect("/login");
    }
  },

  // Página de Registro
  registerPage: (req, res) => {
    if (req.session.user) {
      return res.redirect("/");
    }
    res.render("registro", {
      titulo: "📝 Criar Conta",
    });
  },

  // Processar Registro
  register: async (req, res) => {
    try {
      const { nome, email, senha, confirmarSenha } = req.body;
      console.log(`📝 Tentativa de registro: ${email}`);

      // Validações
      if (!nome || !email || !senha || !confirmarSenha) {
        req.flash("errors", "⚠️ Todos os campos são obrigatórios");
        return res.redirect("/registro");
      }

      if (senha !== confirmarSenha) {
        req.flash("errors", "⚠️ As senhas não coincidem");
        return res.redirect("/registro");
      }

      if (senha.length < 6) {
        req.flash("errors", "⚠️ A senha deve ter pelo menos 6 caracteres");
        return res.redirect("/registro");
      }

      // Verificar se email já existe
      const userExists = await User.findOne({ email });
      if (userExists) {
        req.flash("errors", "⚠️ Este email já está cadastrado");
        return res.redirect("/registro");
      }

      // Hash da senha
      const salt = await bcrypt.genSalt(10);
      const senhaHash = await bcrypt.hash(senha, salt);

      // Criar usuário
      const user = new User({
        nome,
        email,
        senha: senhaHash,
      });

      await user.save();
      console.log(`✅ Usuário criado com sucesso: ${email}`);

      req.flash(
        "success",
        "✅ Conta criada com sucesso! Faça login para continuar.",
      );
      res.redirect("/login");
    } catch (error) {
      console.error("❌ Erro no registro:", error);
      req.flash("errors", "❌ Erro ao criar conta");
      res.redirect("/registro");
    }
  },

  // Logout
  logout: (req, res) => {
    const email = req.session.user ? req.session.user.email : "Usuário";
    req.session.destroy((err) => {
      if (err) {
        console.error("❌ Erro ao destruir sessão:", err);
      }
      console.log(`🚪 Logout realizado: ${email}`);
      req.flash("success", "👋 Você foi desconectado com sucesso");
      res.redirect("/login");
    });
  },
};

// Contato Controller
const contatoController = {
  paginaInicial: (req, res) => {
    res.render("contato", {
      titulo: "📧 Contato",
      mensagem: "Entre em contato conosco",
    });
  },
};

// ========== ROTAS ==========

// Rotas públicas
app.get("/", homeController.paginaInicial);
app.post("/", homeController.trataPost);
app.get("/contato", contatoController.paginaInicial);

// Rotas de autenticação
app.get("/login", authController.loginPage);
app.post("/login", authController.login);
app.get("/registro", authController.registerPage);
app.post("/registro", authController.register);
app.get("/logout", authController.logout);

// Rotas protegidas
app.get("/dashboard", requireAuth, (req, res) => {
  res.render("dashboard", {
    titulo: "📊 Dashboard",
    user: req.session.user,
  });
});

// ========== TRATAMENTO DE ERROS ==========

// Erro CSRF
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    console.error("⚠️ Erro CSRF detectado:", err);
    req.flash(
      "errors",
      "⚠️ Token CSRF inválido. Recarregue a página e tente novamente.",
    );
    return res.redirect("back");
  }
  next(err);
});

// Erro 404
app.use((req, res) => {
  res.status(404).render("404", {
    titulo: "404 - Página Não Encontrada",
  });
});

// ========== INICIANDO SERVIDOR ==========
app.on("pronto", () => {
  const PORT = 3001;
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📝 Ambiente: ${process.env.NODE_ENV || "development"}`);
    console.log(`✅ Sistema de login ativado!`);
  });
});
