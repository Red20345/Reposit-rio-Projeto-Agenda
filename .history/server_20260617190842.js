require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 3000;

// ============================================
// CONEXÃO COM MONGODB
// ============================================
mongoose
  .connect(process.env.CONNECTIONSTRING || "mongodb://localhost:27017/agenda")
  .then(() => {
    console.log("✅ Conectado ao MongoDB");
  })
  .catch((err) => {
    console.log("❌ Erro ao conectar MongoDB:", err.message);
  });

// ============================================
// MODEL DE USUÁRIO
// ============================================
const UsuarioSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  senha: { type: String, required: true },
  dataCriacao: { type: Date, default: Date.now },
});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

// ============================================
// CONFIGURAÇÕES DO EXPRESS
// ============================================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// ============================================
// SESSÃO
// ============================================
app.use(
  session({
    secret: "meu-secret-muito-seguro",
    store: MongoStore.create({
      mongoUrl:
        process.env.CONNECTIONSTRING || "mongodb://localhost:27017/agenda",
    }),
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 },
  }),
);

app.use(flash());

// ============================================
// MIDDLEWARE GLOBAL
// ============================================
app.use((req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.currentPage = req.path === "/" ? "home" : req.path.substring(1);
  next();
});

// ============================================
// MIDDLEWARE DE AUTENTICAÇÃO
// ============================================
const autenticado = (req, res, next) => {
  if (req.session.user) {
    return next();
  }
  req.flash("errors", "Faça login para acessar esta página");
  res.redirect("/login");
};

// ============================================
// ROTAS
// ============================================

// Página Inicial (protegida)
app.get("/", autenticado, (req, res) => {
  res.render("index", {
    titulo: "Página Inicial",
    currentPage: "home",
  });
});

// ===== LOGIN =====
app.get("/login", (req, res) => {
  if (req.session.user) {
    return res.redirect("/");
  }
  res.render("login", {
    titulo: "Login",
    currentPage: "login",
  });
});

app.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      req.flash("errors", "Preencha todos os campos");
      return res.redirect("/login");
    }

    const usuario = await Usuario.findOne({ email: email.toLowerCase() });

    if (!usuario) {
      req.flash("errors", "E-mail ou senha incorretos");
      return res.redirect("/login");
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);

    if (!senhaValida) {
      req.flash("errors", "E-mail ou senha incorretos");
      return res.redirect("/login");
    }

    req.session.user = {
      id: usuario._id,
      nome: usuario.nome,
      email: usuario.email,
    };

    req.flash("success", `Bem-vindo(a), ${usuario.nome}!`);
    res.redirect("/");
  } catch (error) {
    console.error(error);
    req.flash("errors", "Erro ao fazer login");
    res.redirect("/login");
  }
});

// ===== REGISTRO =====
app.get("/registrar", (req, res) => {
  if (req.session.user) {
    return res.redirect("/");
  }
  res.render("registrar", {
    titulo: "Criar Conta",
    currentPage: "registrar",
  });
});

app.post("/registrar", async (req, res) => {
  try {
    const { nome, email, senha, confirmarSenha } = req.body;

    // Validações
    if (!nome || !email || !senha || !confirmarSenha) {
      req.flash("errors", "Preencha todos os campos");
      return res.redirect("/registrar");
    }

    if (senha !== confirmarSenha) {
      req.flash("errors", "As senhas não coincidem");
      return res.redirect("/registrar");
    }

    if (senha.length < 6) {
      req.flash("errors", "A senha deve ter pelo menos 6 caracteres");
      return res.redirect("/registrar");
    }

    // Verificar se e-mail já existe
    const usuarioExistente = await Usuario.findOne({
      email: email.toLowerCase(),
    });

    if (usuarioExistente) {
      req.flash("errors", "Este e-mail já está cadastrado");
      return res.redirect("/registrar");
    }

    // Criptografar senha
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);

    // Criar usuário
    await Usuario.create({
      nome: nome.trim(),
      email: email.toLowerCase().trim(),
      senha: senhaHash,
    });

    req.flash("success", "Conta criada com sucesso! Faça login.");
    res.redirect("/login");
  } catch (error) {
    console.error(error);
    req.flash("errors", "Erro ao criar conta");
    res.redirect("/registrar");
  }
});

// ===== LOGOUT =====
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

// ===== OUTRAS PÁGINAS (protegidas) =====
app.get("/contatos", autenticado, (req, res) => {
  res.render("contatos", {
    titulo: "Contatos",
    currentPage: "contatos",
  });
});

app.get("/compromissos", autenticado, (req, res) => {
  res.render("compromissos", {
    titulo: "Compromissos",
    currentPage: "compromissos",
  });
});

app.get("/configuracoes", autenticado, (req, res) => {
  res.render("configuracoes", {
    titulo: "Configurações",
    currentPage: "configuracoes",
  });
});

// ============================================
// ERRO 404
// ============================================
app.use((req, res) => {
  res.status(404).render("404", {
    titulo: "Página não encontrada",
    currentPage: "404",
  });
});

// ============================================
// INICIAR SERVIDOR
// ============================================
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em: http://localhost:${PORT}`);
  console.log(`📋 Acesse: http://localhost:${PORT}`);
  console.log(`🔐 Login: http://localhost:${PORT}/login`);
  console.log(`📝 Registrar: http://localhost:${PORT}/registrar`);
  console.log(`\n✅ Servidor iniciado com sucesso!`);
});
