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

// ============================================
// 1. CONFIGURAÇÃO DE PORTA COM FALLBACK
// ============================================
const PORT = process.env.PORT || 3000; // Mudado para 3001 como padrão

// ============================================
// 2. CONEXÃO COM MONGODB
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
    console.log("❌ Erro ao conectar MongoDB:", e.message);
    console.log("⚠️ Servidor iniciando sem MongoDB...");
    app.emit("pronto");
  });

// ============================================
// 3. CONFIGURAÇÃO DO EJS
// ============================================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

// ============================================
// 4. MIDDLEWARES DE SEGURANÇA
// ============================================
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
// 5. MIDDLEWARES DO EXPRESS
// ============================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve(__dirname, "public")));

// ============================================
// 6. CONFIGURAÇÃO DA SESSÃO
// ============================================
const sessionOptions = session({
  secret:
    process.env.SECRET ||
    "akasdfj0út23453456+54qt23qvqwfqwerqwerqewrasdasdasdaa6()",
  store: MongoStore.create({
    mongoUrl:
      process.env.CONNECTIONSTRING || "mongodb://localhost:27017/agenda",
  }),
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

// ============================================
// 7. CSRF PROTECTION
// ============================================
const csrfProtection = csrf({ cookie: false });
app.use(csrfProtection);

// ============================================
// 8. MIDDLEWARE GLOBAL
// ============================================
app.use((req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.csrfToken = req.csrfToken();
  res.locals.currentPage = req.path === "/" ? "home" : req.path.substring(1);

  console.log(`🔄 ${req.method} ${req.path}`);
  next();
});

// ============================================
// 9. CONTROLLERS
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
    req.flash("success", "Login realizado com sucesso!");
    res.redirect("/");
  },
};

// ============================================
// 10. ROTAS
// ============================================
app.get("/", homeController.paginaInicial);
app.post("/", homeController.trataPost);
app.get("/contatos", contatoController.paginaInicial);
app.get("/compromissos", compromissoController.paginaInicial);
app.get("/configuracoes", configuracaoController.paginaInicial);
app.get("/login", loginController.paginaLogin);
app.post("/login", loginController.processarLogin);

app.get("/logout", (req, res) => {
  req.session.destroy();
  req.flash("success", "Logout realizado com sucesso!");
  res.redirect("/login");
});

// ============================================
// 11. TRATAMENTO DE ERROS
// ============================================
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    req.flash("errors", "Token CSRF inválido. Tente novamente.");
    return res.redirect("back");
  }
  next(err);
});

app.use((req, res) => {
  res.status(404).render("404", {
    titulo: "Página não encontrada",
    currentPage: "404",
  });
});

app.use((err, req, res, next) => {
  console.error("❌ Erro interno:", err);
  req.flash("errors", "Ocorreu um erro interno no servidor.");
  res.status(500).redirect("/");
});

// ============================================
// 12. FUNÇÃO PARA INICIAR SERVIDOR
// ============================================
function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`\n🚀 Servidor rodando em: http://localhost:${port}`);
    console.log(`📋 Acesse: http://localhost:${port}`);
    console.log(`🔐 Login: http://localhost:${port}/login`);
    console.log(`📇 Contatos: http://localhost:${port}/contatos`);
    console.log(`📅 Compromissos: http://localhost:${port}/compromissos`);
    console.log(`⚙️ Configurações: http://localhost:${port}/configuracoes`);
    console.log(`\n✅ Servidor iniciado com sucesso!`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.log(
        `❌ Porta ${port} está em uso. Tentando porta ${port + 1}...`,
      );
      startServer(port + 1);
    } else {
      console.error("❌ Erro ao iniciar servidor:", err);
    }
  });
}

// ============================================
// 13. INICIAR SERVIDOR
// ============================================
app.on("pronto", () => {
  startServer(PORT);
});

// Fallback caso o evento "pronto" não seja emitido
setTimeout(() => {
  if (!app._ready) {
    console.log("⚠️ Iniciando servidor (modo offline)");
    startServer(PORT);
  }
}, 3000);

// Marcar como pronto para evitar múltiplas inicializações
let serverStarted = false;
const originalStartServer = startServer;
startServer = function (port) {
  if (serverStarted) return;
  serverStarted = true;
  originalStartServer(port);
};
