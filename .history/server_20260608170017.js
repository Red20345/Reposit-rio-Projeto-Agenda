require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const path = require("path");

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
  },
});
app.use(sessionOptions);
app.use(flash());

// Configuração das views
app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

// ========== MIDDLEWARES ==========
const middlewareGlobal = (req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  console.log("Middleware Global executado");
  next();
};

const outroMiddleware = (req, res, next) => {
  console.log("Outro middleware executado");
  next();
};

// ========== CONTROLLERS ==========
const homeController = {
  paginaInicial: (req, res) => {
    // SOLUÇÃO: Passando a variável que o EJS espera
    res.render("index", {
      umaVariavelLocal: "Bem-vindo ao sistema!", // ← ADICIONADO
      titulo: "Página Inicial",
      mensagem: "Bem-vindo ao sistema!",
    });
  },
  trataPost: (req, res) => {
    const { nome, email } = req.body;
    req.flash("success", "Formulário enviado com sucesso!");
    // SOLUÇÃO: Também precisa passar a variável se for redirecionar
    res.redirect("/");
  },
};

const contatoController = {
  paginaInicial: (req, res) => {
    res.render("contato", {
      umaVariavelLocal: "Página de Contato", // ← ADICIONADO também no contato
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

// ========== APLICANDO MIDDLEWARES ==========
app.use(middlewareGlobal);
// app.use(outroMiddleware); // Descomente se quiser usar

// ========== INICIANDO SERVIDOR ==========
app.on("pronto", () => {
  app.listen(3001, () => {
    console.log("Acessar http://localhost:3001");
    console.log("Servidor executando na porta 3001");
  });
});
