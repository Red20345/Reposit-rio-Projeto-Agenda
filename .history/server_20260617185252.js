require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");

const app = express();
const PORT = 3000;

// ============================================
// 1. CONEXÃO COM MONGODB
// ============================================
mongoose
  .connect(process.env.CONNECTIONSTRING || "mongodb://localhost:27017/agenda")
  .then(() => {
    console.log("✅ Conectado ao MongoDB");
    iniciarServidor();
  })
  .catch((err) => {
    console.log("❌ Erro ao conectar MongoDB:", err.message);
    console.log("⚠️ Servidor iniciando sem MongoDB...");
    iniciarServidor();
  });

// ============================================
// 2. CONFIGURAÇÕES DO EXPRESS
// ============================================

// Configurar EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

// Middlewares básicos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Sessão
app.use(
  session({
    secret: "meu-secret-muito-seguro",
    store: MongoStore.create({
      mongoUrl:
        process.env.CONNECTIONSTRING || "mongodb://localhost:27017/agenda",
    }),
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 }, // 7 dias
  }),
);

// Flash messages
app.use(flash());

// ============================================
// 3. MIDDLEWARE GLOBAL (simples)
// ============================================
app.use((req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.currentPage = req.path === "/" ? "home" : req.path.substring(1);
  next();
});

// ============================================
// 4. ROTAS
// ============================================

// Página Inicial
app.get("/", (req, res) => {
  res.render("index", {
    titulo: "Página Inicial",
    currentPage: "home",
  });
});

// Página de Login
app.get("/login", (req, res) => {
  res.render("login", {
    titulo: "Login",
    currentPage: "login",
  });
});

app.post("/login", (req, res) => {
  req.flash("success", "Login realizado com sucesso!");
  res.redirect("/");
});

// Página de Contatos
app.get("/contatos", (req, res) => {
  res.render("contatos", {
    titulo: "Contatos",
    currentPage: "contatos",
  });
});

// Página de Compromissos
app.get("/compromissos", (req, res) => {
  res.render("compromissos", {
    titulo: "Compromissos",
    currentPage: "compromissos",
  });
});

// Página de Configurações
app.get("/configuracoes", (req, res) => {
  res.render("configuracoes", {
    titulo: "Configurações",
    currentPage: "configuracoes",
  });
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  req.flash("success", "Logout realizado com sucesso!");
  res.redirect("/login");
});

// ============================================
// 5. TRATAMENTO DE ERROS (simples)
// ============================================

// Página 404
app.use((req, res) => {
  res.status(404).render("404", {
    titulo: "Página não encontrada",
    currentPage: "404",
  });
});

// ============================================
// 6. INICIAR SERVIDOR
// ============================================
function iniciarServidor() {
  app.listen(PORT, () => {
    console.log(`\n🚀 Servidor rodando em: http://localhost:${PORT}`);
    console.log(`📋 Acesse: http://localhost:${PORT}`);
    console.log(`🔐 Login: http://localhost:${PORT}/login`);
    console.log(`📇 Contatos: http://localhost:${PORT}/contatos`);
    console.log(`📅 Compromissos: http://localhost:${PORT}/compromissos`);
    console.log(`⚙️ Configurações: http://localhost:${PORT}/configuracoes`);
    console.log(`\n✅ Servidor iniciado com sucesso!`);
  });
}
