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

// ========== MIDDLEWARES DE SEGURANÇA ==========
// Helmet para segurança dos headers HTTP
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
  }),
);

// Configurações do Express
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve(__dirname, "public")));

// Configuração da sessão
const sessionOptions = session({
  secret: "akasdfj0út23453456+54qt23qv  qwf qwer qwer qewr asdasdasda a6()",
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

// CSRF Protection - Deve vir depois da sessão
const csrfProtection = csrf({ cookie: false });
app.use(csrfProtection);

// ========== MIDDLEWARE GLOBAL ==========
const middlewareGlobal = (req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.csrfToken = req.csrfToken(); // DISPONIBILIZA O CSRF PARA TODAS AS VIEWS
  console.log("Middleware Global executado");
  next();
};

// Aplica o middleware global em TODAS as rotas
app.use(middlewareGlobal);

const outroMiddleware = (req, res, next) => {
  console.log("Outro middleware executado");
  next();
};

// Configuração das views
app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

// ========== CONTROLLERS ==========
const homeController = {
  paginaInicial: (req, res) => {
    res.render("index", {
      umaVariavelLocal: "NIKE",
      titulo: "Página Inicial",
      mensagem: "CR7",
    });
  },
  trataPost: (req, res) => {
    const { nome, email } = req.body;
    req.flash("success", "Formulário enviado com sucesso!");
    res.redirect("/");
  },
};

const contatoController = {
  paginaInicial: (req, res) => {
    res.render("contato", {
      umaVariavelLocal: "Página de Contato",
      titulo: "Contato",
      mensagem: "Entre em contato conosco",
    });
  },
};

// ========== ROTAS ==========
// Rotas da home
app.get("/", homeController.paginaInicial);
app.post("/", homeController.trataPost);

// Rotas de contato
app.get("/contato", contatoController.paginaInicial);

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
