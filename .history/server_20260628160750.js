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

// ============================================
// CONEXÃO COM MONGODB
// ============================================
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

// ============================================
// MODELOS
// ============================================

// Modelo de Usuário
const UserSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  senha: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});
const User = mongoose.model("User", UserSchema);

// Modelo de Contato
const ContatoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  sobrenome: { type: String, default: "" },
  email: { type: String, default: "" },
  telefone: { type: String, default: "" },
  endereco: { type: String, default: "" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});
ContatoSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});
const Contato = mongoose.model("Contato", ContatoSchema);

// ============================================
// MIDDLEWARES
// ============================================

// Helmet - Segurança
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

// Sessão
const sessionOptions = session({
  secret: process.env.SECRET || "minha_chave_secreta_123456",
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

// CSRF Protection
const csrfProtection = csrf({ cookie: false });
app.use(csrfProtection);

// Middleware Global
app.use((req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.csrfToken = req.csrfToken();
  res.locals.currentPath = req.path;

  console.log(
    `📍 ${req.method} ${req.path} - Usuário: ${req.session.user ? req.session.user.email : "Não logado"}`,
  );
  next();
});

// Middleware de Autenticação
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

// ============================================
// CONFIGURAÇÃO DAS VIEWS
// ============================================
app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

// ============================================
// CONTROLLERS
// ============================================

// ----- Home Controller -----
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

// ----- Auth Controller -----
const authController = {
  loginPage: (req, res) => {
    if (req.session.user) return res.redirect("/");
    res.render("login", { titulo: "🔐 Login" });
  },

  login: async (req, res) => {
    try {
      const { email, senha } = req.body;
      console.log(`🔑 Tentativa de login: ${email}`);

      const user = await User.findOne({ email });
      if (!user) {
        req.flash("errors", "❌ Email ou senha incorretos");
        return res.redirect("/login");
      }

      const senhaValida = await bcrypt.compare(senha, user.senha);
      if (!senhaValida) {
        req.flash("errors", "❌ Email ou senha incorretos");
        return res.redirect("/login");
      }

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

  registerPage: (req, res) => {
    if (req.session.user) return res.redirect("/");
    res.render("registro", { titulo: "📝 Criar Conta" });
  },

  register: async (req, res) => {
    try {
      const { nome, email, senha, confirmarSenha } = req.body;
      console.log(`📝 Tentativa de registro: ${email}`);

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

      const userExists = await User.findOne({ email });
      if (userExists) {
        req.flash("errors", "⚠️ Este email já está cadastrado");
        return res.redirect("/registro");
      }

      const salt = await bcrypt.genSalt(10);
      const senhaHash = await bcrypt.hash(senha, salt);

      const user = new User({ nome, email, senha: senhaHash });
      await user.save();

      console.log(`✅ Usuário criado: ${email}`);
      req.flash("success", "✅ Conta criada com sucesso! Faça login.");
      res.redirect("/login");
    } catch (error) {
      console.error("❌ Erro no registro:", error);
      req.flash("errors", "❌ Erro ao criar conta");
      res.redirect("/registro");
    }
  },

  logout: (req, res) => {
    const email = req.session.user ? req.session.user.email : "Usuário";
    req.session.destroy((err) => {
      if (err) console.error("❌ Erro ao destruir sessão:", err);
      console.log(`🚪 Logout: ${email}`);
      req.flash("success", "👋 Você foi desconectado com sucesso");
      res.redirect("/login");
    });
  },
};

// ----- Contato Controller (página estática) -----
const contatoController = {
  paginaInicial: (req, res) => {
    res.render("contato", {
      titulo: "📧 Contato",
      mensagem: "Entre em contato conosco",
    });
  },
};

// ----- Contato CRUD Controller -----
const contatoCrudController = {
  // LISTAR contatos (READ)
  index: async (req, res) => {
    try {
      const contatos = await Contato.find({ userId: req.session.user.id }).sort(
        { createdAt: -1 },
      ); // Mais recentes primeiro

      res.render("contatos/index", {
        titulo: "📇 Meus Contatos",
        contatos,
        total: contatos.length,
      });
    } catch (error) {
      console.error("❌ Erro ao listar contatos:", error);
      req.flash("errors", "❌ Erro ao carregar contatos");
      res.redirect("/dashboard");
    }
  },

  // Página de criar
  createPage: (req, res) => {
    res.render("contatos/create", {
      titulo: "📝 Novo Contato",
      contato: {},
    });
  },

  // Criar contato (CREATE)
  create: async (req, res) => {
    try {
      const { nome, sobrenome, email, telefone, endereco } = req.body;

      if (!nome) {
        req.flash("errors", "⚠️ O nome é obrigatório");
        return res.redirect("/contatos/create");
      }

      if (email) {
        const contatoExistente = await Contato.findOne({
          email,
          userId: req.session.user.id,
        });
        if (contatoExistente) {
          req.flash("errors", "⚠️ Já existe um contato com este email");
          return res.redirect("/contatos/create");
        }
      }

      const contato = new Contato({
        nome,
        sobrenome: sobrenome || "",
        email: email || "",
        telefone: telefone || "",
        endereco: endereco || "",
        userId: req.session.user.id,
      });

      await contato.save();
      console.log(`✅ Contato criado: ${contato.nome}`);
      req.flash("success", `✅ Contato "${contato.nome}" criado com sucesso!`);
      res.redirect("/contatos");
    } catch (error) {
      console.error("❌ Erro ao criar contato:", error);
      req.flash("errors", "❌ Erro ao criar contato");
      res.redirect("/contatos/create");
    }
  },

  // Página de editar
  editPage: async (req, res) => {
    try {
      const { id } = req.params;
      const contato = await Contato.findOne({
        _id: id,
        userId: req.session.user.id,
      });

      if (!contato) {
        req.flash("errors", "❌ Contato não encontrado");
        return res.redirect("/contatos");
      }

      res.render("contatos/edit", {
        titulo: "✏️ Editar Contato",
        contato,
      });
    } catch (error) {
      console.error("❌ Erro ao carregar contato:", error);
      req.flash("errors", "❌ Erro ao carregar contato");
      res.redirect("/contatos");
    }
  },

  // Atualizar contato (UPDATE)
  update: async (req, res) => {
    try {
      const { id } = req.params;
      const { nome, sobrenome, email, telefone, endereco } = req.body;

      if (!nome) {
        req.flash("errors", "⚠️ O nome é obrigatório");
        return res.redirect(`/contatos/edit/${id}`);
      }

      const contato = await Contato.findOne({
        _id: id,
        userId: req.session.user.id,
      });

      if (!contato) {
        req.flash("errors", "❌ Contato não encontrado");
        return res.redirect("/contatos");
      }

      if (email) {
        const contatoExistente = await Contato.findOne({
          email,
          userId: req.session.user.id,
          _id: { $ne: id },
        });
        if (contatoExistente) {
          req.flash("errors", "⚠️ Já existe outro contato com este email");
          return res.redirect(`/contatos/edit/${id}`);
        }
      }

      contato.nome = nome;
      contato.sobrenome = sobrenome || "";
      contato.email = email || "";
      contato.telefone = telefone || "";
      contato.endereco = endereco || "";
      contato.updatedAt = Date.now();

      await contato.save();
      console.log(`✅ Contato atualizado: ${contato.nome}`);
      req.flash(
        "success",
        `✅ Contato "${contato.nome}" atualizado com sucesso!`,
      );
      res.redirect("/contatos");
    } catch (error) {
      console.error("❌ Erro ao atualizar contato:", error);
      req.flash("errors", "❌ Erro ao atualizar contato");
      res.redirect(`/contatos/edit/${req.params.id}`);
    }
  },

  // DELETAR contato (DELETE)
  delete: async (req, res) => {
    try {
      const { id } = req.params;

      // Buscar contato antes de deletar para mostrar o nome
      const contato = await Contato.findOne({
        _id: id,
        userId: req.session.user.id,
      });

      if (!contato) {
        req.flash("errors", "❌ Contato não encontrado");
        return res.redirect("/contatos");
      }

      // Deletar o contato
      await Contato.findOneAndDelete({
        _id: id,
        userId: req.session.user.id,
      });

      console.log(
        `🗑️ Contato deletado: ${contato.nome} - Usuário: ${req.session.user.email}`,
      );
      req.flash(
        "success",
        `🗑️ Contato "${contato.nome}" deletado com sucesso!`,
      );
      res.redirect("/contatos");
    } catch (error) {
      console.error("❌ Erro ao deletar contato:", error);
      req.flash("errors", "❌ Erro ao deletar contato");
      res.redirect("/contatos");
    }
  },
};

// ============================================
// ROTAS
// ============================================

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

// Rotas de CRUD de Contatos (protegidas)
app.get("/contatos", requireAuth, contatoCrudController.index);
app.get("/contatos/create", requireAuth, contatoCrudController.createPage);
app.post("/contatos/create", requireAuth, contatoCrudController.create);
app.get("/contatos/edit/:id", requireAuth, contatoCrudController.editPage);
app.post("/contatos/edit/:id", requireAuth, contatoCrudController.update);
app.get("/contatos/delete/:id", requireAuth, contatoCrudController.delete);

// ============================================
// TRATAMENTO DE ERROS
// ============================================

// Erro CSRF
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    console.error("⚠️ Erro CSRF:", err);
    req.flash("errors", "⚠️ Token CSRF inválido. Recarregue a página.");
    return res.redirect("back");
  }
  next(err);
});

// Rota 404
app.use((req, res) => {
  res.status(404).render("404", {
    titulo: "404 - Página Não Encontrada",
  });
});

// ============================================
// INICIANDO SERVIDOR
// ============================================
app.on("pronto", () => {
  const PORT = 3001;
  app.listen(PORT, () => {
    console.log("=".repeat(50));
    console.log("🚀 SERVIDOR INICIADO COM SUCESSO!");
    console.log(`📡 URL: http://localhost:${PORT}`);
    console.log(`🌐 Ambiente: ${process.env.NODE_ENV || "development"}`);
    console.log("=".repeat(50));
    console.log("📌 FUNCIONALIDADES DISPONÍVEIS:");
    console.log("  ✅ Sistema de Autenticação (Login/Registro)");
    console.log("  ✅ CRUD de Contatos (Criar, Ler, Editar, Deletar)");
    console.log("  ✅ Listagem com busca em tempo real");
    console.log("  ✅ Exclusão com modal de confirmação");
    console.log("  ✅ Proteção de Rotas");
    console.log("  ✅ CSRF Protection");
    console.log("=".repeat(50));
  });
});
