// server.js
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

// ========== MIDDLEWARES DE SEGURANÇA ==========
// ========== MIDDLEWARES DE SEGURANÇA ==========
// Helmet para segurança dos headers HTTP
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        connectSrc: [
          "'self'",
          "http://localhost:3001",
          "https://localhost:3001",
          "ws://localhost:3001",
          "wss://localhost:3001",
          // Para desenvolvimento do Chrome
          "http://localhost:*",
          "https://localhost:*",
          "ws://localhost:*",
          "wss://localhost:*",
        ],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        styleSrcElem: [
          "'self'",
          "'unsafe-inline'",
          "https://fonts.googleapis.com",
        ],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        imgSrc: ["'self'", "data:", "https:"],
        frameSrc: ["'self'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
    // Desabilitar em desenvolvimento para facilitar debug
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: false,
    crossOriginResourcePolicy: false,
  }),
);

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

// CSRF Protection
const csrfProtection = csrf({ cookie: false });
app.use(csrfProtection);

// ========== MIDDLEWARE GLOBAL ==========
const middlewareGlobal = (req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.csrfToken = req.csrfToken();
  res.locals.currentPath = req.path;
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
};

// Auth Controller
const authController = {
  // Página de login
  loginPage: (req, res) => {
    if (req.session.user) {
      return res.redirect("/");
    }
    res.render("login", {
      titulo: "Login",
      acao: "login",
    });
  },

  // Processar login
  login: async (req, res) => {
    try {
      const { email, senha } = req.body;

      // Buscar usuário
      const user = await User.findOne({ email });
      if (!user) {
        req.flash("errors", "Email ou senha incorretos");
        return res.redirect("/login");
      }

      // Verificar senha
      const senhaValida = await bcrypt.compare(senha, user.senha);
      if (!senhaValida) {
        req.flash("errors", "Email ou senha incorretos");
        return res.redirect("/login");
      }

      // Criar sessão
      req.session.user = {
        id: user._id,
        nome: user.nome,
        email: user.email,
      };
      req.session.save();

      req.flash("success", `Bem-vindo, ${user.nome}!`);
      res.redirect("/");
    } catch (error) {
      console.error(error);
      req.flash("errors", "Erro ao fazer login");
      res.redirect("/login");
    }
  },

  // Página de registro
  registerPage: (req, res) => {
    if (req.session.user) {
      return res.redirect("/");
    }
    res.render("registro", {
      titulo: "Criar Conta",
      acao: "registro",
    });
  },

  // Processar registro
  register: async (req, res) => {
    try {
      const { nome, email, senha, confirmarSenha } = req.body;

      // Validações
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

      // Verificar se email já existe
      const userExists = await User.findOne({ email });
      if (userExists) {
        req.flash("errors", "Este email já está cadastrado");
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

      req.flash(
        "success",
        "Conta criada com sucesso! Faça login para continuar.",
      );
      res.redirect("/login");
    } catch (error) {
      console.error(error);
      req.flash("errors", "Erro ao criar conta");
      res.redirect("/registro");
    }
  },

  // Logout
  logout: (req, res) => {
    req.session.destroy();
    req.flash("success", "Você foi desconectado com sucesso");
    res.redirect("/login");
  },
};

// Contato Controller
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
app.get("/contato", contatoController.paginaInicial);

// Rotas de autenticação
app.get("/login", authController.loginPage);
app.post("/login", authController.login);
app.get("/registro", authController.registerPage);
app.post("/registro", authController.register);
app.get("/logout", authController.logout);

// Rotas protegidas (exemplo)
app.get("/dashboard", requireAuth, (req, res) => {
  res.render("dashboard", {
    titulo: "Dashboard",
    user: req.session.user,
  });
});

// ========== TRATAMENTO DE ERROS CSRF ==========
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    req.flash("errors", "Token CSRF inválido. Tente novamente.");
    res.redirect("back");
  } else {
    next(err);
  }
});

// ========== INICIANDO SERVIDOR ==========
app.on("pronto", () => {
  app.listen(3001, () => {
    console.log("Acessar http://localhost:3001");
    console.log("Servidor executando na porta 3001");
  });
});
