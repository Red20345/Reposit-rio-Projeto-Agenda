require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const helmet = require("helmet");
const csrf = require("csurf");
const dns = require("dns");

// Configuração de DNS
dns.setServers(["1.1.1.1"]);

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// 1. CONEXÃO COM MONGODB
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
// 2. CONFIGURAÇÃO DO EJS
// ============================================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

// ============================================
// 3. MIDDLEWARES DE SEGURANÇA
// ============================================
// Helmet para segurança dos headers HTTP
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://stackpath.bootstrapcdn.com",
          "https://cdnjs.cloudflare.com",
        ],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'",
          "https://code.jquery.com",
          "https://cdn.jsdelivr.net",
        ],
        imgSrc: ["'self'", "data:", "https:"],
        fontSrc: ["'self'", "https://cdnjs.cloudflare.com"],
      },
    },
  }),
);

// ============================================
// 4. MIDDLEWARES DO EXPRESS
// ============================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve(__dirname, "public")));

// ============================================
// 5. CONFIGURAÇÃO DA SESSÃO
// ============================================
const sessionOptions = session({
  secret:
    process.env.SECRET ||
    "akasdfj0út23453456+54qt23qvqwfqwerqwerqewrasdasdasdaa6()",
  store: MongoStore.create({
    mongoUrl: process.env.CONNECTIONSTRING,
  }),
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

// ============================================
// 6. CSRF PROTECTION
// ============================================
const csrfProtection = csrf({ cookie: false });
app.use(csrfProtection);

// ============================================
// 7. MIDDLEWARE GLOBAL
// ============================================
app.use((req, res, next) => {
  // Disponibiliza variáveis para todas as views
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.csrfToken = req.csrfToken();
  res.locals.currentPage = req.path === "/" ? "home" : req.path.substring(1);

  console.log(`🔄 Middleware executado: ${req.method} ${req.path}`);
  next();
});

// ============================================
// 8. CONTROLLERS
// ============================================
const homeController = {
  paginaInicial: (req, res) => {
    res.render("index", {
      titulo: "Página Inicial",
      currentPage: "home",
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
    res.render("contatos", {
      titulo: "Contatos",
      currentPage: "contatos",
    });
  },
};

const compromissoController = {
  paginaInicial: (req, res) => {
    res.render("compromissos", {
      titulo: "Compromissos",
      currentPage: "compromissos",
    });
  },
};

const configuracaoController = {
  paginaInicial: (req, res) => {
    res.render("configuracoes", {
      titulo: "Configurações",
      currentPage: "configuracoes",
    });
  },
};

const loginController = {
  paginaLogin: (req, res) => {
    res.render("login", {
      titulo: "Login",
      currentPage: "login",
    });
  },
  processarLogin: (req, res) => {
    const { email, senha } = req.body;
    // Aqui você implementaria a lógica de autenticação
    req.flash("success", "Login realizado com sucesso!");
    res.redirect("/");
  },
};

// ============================================
// 9. ROTAS
// ============================================

// ===== ROTAS DA HOME =====
app.get("/", homeController.paginaInicial);
app.post("/", homeController.trataPost);

// ===== ROTAS DE CONTATO =====
app.get("/contatos", contatoController.paginaInicial);

// ===== ROTAS DE COMPROMISSOS =====
app.get("/compromissos", compromissoController.paginaInicial);

// ===== ROTAS DE CONFIGURAÇÕES =====
app.get("/configuracoes", configuracaoController.paginaInicial);

// ===== ROTAS DE LOGIN =====
app.get("/login", loginController.paginaLogin);
app.post("/login", loginController.processarLogin);

// ===== ROTA DE LOGOUT =====
app.get("/logout", (req, res) => {
  req.session.destroy();
  req.flash("success", "Logout realizado com sucesso!");
  res.redirect("/login");
});

// ============================================
// 10. TRATAMENTO DE ERROS
// ============================================

// Erro CSRF
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    req.flash("errors", "Token CSRF inválido. Tente novamente.");
    return res.redirect("back");
  }
  next(err);
});

// Erro 404 - Página não encontrada
app.use((req, res) => {
  res.status(404).render("404", {
    titulo: "Página não encontrada",
    currentPage: "404",
  });
});

// Erro 500 - Erro interno do servidor
app.use((err, req, res, next) => {
  console.error("❌ Erro interno:", err);
  req.flash("errors", "Ocorreu um erro interno no servidor.");
  res.status(500).redirect("/");
});

// ============================================
// 11. INICIAR SERVIDOR
// ============================================
app.on("pronto", () => {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
    console.log(`📋 Acesse: http://localhost:${PORT}`);
    console.log(`🔐 Login: http://localhost:${PORT}/login`);
    console.log(`📇 Contatos: http://localhost:${PORT}/contatos`);
    console.log(`📅 Compromissos: http://localhost:${PORT}/compromissos`);
    console.log(`⚙️ Configurações: http://localhost:${PORT}/configuracoes`);
  });
});

// Fallback caso o MongoDB não conecte
setTimeout(() => {
  if (!app._ready) {
    console.log("⚠️ Servidor iniciado sem MongoDB (modo offline)");
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
    });
  }
}, 5000);
