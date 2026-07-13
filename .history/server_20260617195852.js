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

// Conexão com MongoDB
mongoose
  .connect(process.env.CONNECTIONSTRING, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Conectado ao MongoDB");
    app.emit("pronto");
  })
  .catch((e) => console.log("Erro ao conectar MongoDB:", e));

// Modelo de Usuário
const UserSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  senha: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", UserSchema);

// ========== MIDDLEWARES ==========
// Helmet - Configuração para desenvolvimento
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

// Configuração da sessão
const sessionOptions = session({
  secret:
    process.env.SECRET ||
    "akasdfj0út23453456+54qt23qvqwfqwerqwerqewrasdasdasdaa6()",
  store: MongoStore.create({ mongoUrl: process.env.CONNECTIONSTRING }),
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  },
});
app.use(sessionOptions);
app.use(flash());

// ========== CSRF PROTECTION ==========
// A configuração correta do CSRF
const csrfProtection = csrf({
  cookie: false, // Usa sessão em vez de cookie
});

// Aplica CSRF em TODAS as rotas POST, PUT, DELETE
app.use(csrfProtection);

// ========== MIDDLEWARE GLOBAL ==========
const middlewareGlobal = (req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.csrfToken = req.csrfToken(); // Gera o token para todas as views
  res.locals.currentPath = req.path;
  console.log("CSRF Token gerado:", req.csrfToken()); // Para debug
  next();
};

app.use(middlewareGlobal);

// Middleware de autenticação
const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    req.flash("errors", "Você precisa estar logado para acessar esta página");
    return res.redirect("/login");
  }
  next();
};

// Configuração das views
app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

// ========== CONTROLLERS ==========

// Home Controller
const homeController = {
  paginaInicial: (req, res) => {
    res.render("index", {
      titulo: "Página Inicial",
      mensagem: "Bem-vindo ao nosso site!",
    });
  },
  trataPost: (req, res) => {
    const { nome, email, mensagem } = req.body;
    console.log("Dados recebidos:", { nome, email, mensagem });
    req.flash("success", "Mensagem enviada com sucesso!");
    res.redirect("/contato");
  },
};

// Auth Controller
const authController = {
  loginPage: (req, res) => {
    if (req.session.user) {
      return res.redirect("/");
    }
    res.render("login", {
      titulo: "Login",
    });
  },

  login: async (req, res) => {
    try {
      const { email, senha } = req.body;

      // Verifica se o token CSRF foi enviado
      if (!req.body._csrf) {
        req.flash("errors", "Token CSRF não encontrado");
        return res.redirect("/login");
      }

      const user = await User.findOne({ email });
      if (!user) {
        req.flash("errors", "Email ou senha incorretos");
        return res.redirect("/login");
      }

      const senhaValida = await bcrypt.compare(senha, user.senha);
      if (!senhaValida) {
        req.flash("errors", "Email ou senha incorretos");
        return res.redirect("/login");
      }

      req.session.user = {
        id: user._id,
        nome: user.nome,
        email: user.email,
      };

      req.session.save((err) => {
        if (err) {
          console.error("Erro ao salvar sessão:", err);
          req.flash("errors", "Erro ao fazer login");
          return res.redirect("/login");
        }
        req.flash("success", `Bem-vindo, ${user.nome}!`);
        res.redirect("/");
      });
    } catch (error) {
      console.error("Erro no login:", error);
      req.flash("errors", "Erro ao fazer login");
      res.redirect("/login");
    }
  },

  registerPage: (req, res) => {
    if (req.session.user) {
      return res.redirect("/");
    }
    res.render("registro", {
      titulo: "Criar Conta",
    });
  },

  register: async (req, res) => {
    try {
      const { nome, email, senha, confirmarSenha } = req.body;

      // Verifica se o token CSRF foi enviado
      if (!req.body._csrf) {
        req.flash("errors", "Token CSRF não encontrado");
        return res.redirect("/registro");
      }

      if (!nome || !email || !senha || !confirmarSenha) {
        req.flash("errors", "Todos os campos são obrigatórios");
        return res.redirect("/registro");
      }

      if (senha !== confirmarSenha) {
        req.flash("errors", "As senhas não coincidem");
        return res.redirect("/registro");
      }

      if (senha.length < 6) {
        req.flash("errors", "A senha deve ter pelo menos 6 caracteres");
        return res.redirect("/registro");
      }

      const userExists = await User.findOne({ email });
      if (userExists) {
        req.flash("errors", "Este email já está cadastrado");
        return res.redirect("/registro");
      }

      const salt = await bcrypt.genSalt(10);
      const senhaHash = await bcrypt.hash(senha, salt);

      const user = new User({
        nome,
        email,
        senha: senhaHash,
      });

      await user.save();

      req.flash(
        "success",
        "Conta criada com sucesso! Faça login para continuar.",
      );
      res.redirect("/login");
    } catch (error) {
      console.error("Erro no registro:", error);
      req.flash("errors", "Erro ao criar conta");
      res.redirect("/registro");
    }
  },

  logout: (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error("Erro ao destruir sessão:", err);
      }
      req.flash("success", "Você foi desconectado com sucesso");
      res.redirect("/login");
    });
  },
};

const contatoController = {
  paginaInicial: (req, res) => {
    res.render("contato", {
      titulo: "Contato",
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
    titulo: "Dashboard",
    user: req.session.user,
  });
});

// ========== TRATAMENTO DE ERROS CSRF ==========
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    console.error("Erro CSRF detectado:", err);
    req.flash(
      "errors",
      "Token CSRF inválido. Por favor, recarregue a página e tente novamente.",
    );
    return res.redirect("back");
  }
  next(err);
});

// ========== INICIANDO SERVIDOR ==========
app.on("pronto", () => {
  app.listen(3001, () => {
    console.log("Acessar http://localhost:3001");
    console.log("Servidor executando na porta 3001");
  });
});
