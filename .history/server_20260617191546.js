require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const path = require("path");
const bcrypt = require("bcrypt");
const dns = require("dns");
// ============================================
// MODEL DE USUÁRIO
// ============================================
const UsuarioSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  senha: {
    type: String,
    required: true,
  },
  dataCriacao: {
    type: Date,
    default: Date.now,
  },
});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

//dns

dns.setServers(["1.1.1.1"]);

// ============================================
// CONEXÃO COM MONGODB
// ============================================
mongoose
  .connect(process.env.CONNECTIONSTRING || "mongodb://localhost:27017/agenda")
  .then(() => {
    console.log("✅ Conectado ao MongoDB");
  })
  .catch((e) => {
    console.log("❌ Erro ao conectar MongoDB:", e.message);
  });

// ============================================
// CONFIGURAÇÕES DO EXPRESS
// ============================================
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve(__dirname, "public")));

// ============================================
// CONFIGURAÇÃO DA SESSÃO
// ============================================
const sessionOptions = session({
  secret: process.env.SECRET || "meu-secret-muito-seguro",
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
// MIDDLEWARE GLOBAL
// ============================================
app.use((req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session.user || null;
  res.locals.currentPage = req.path === "/" ? "home" : req.path.substring(1);
  console.log(`🔄 ${req.method} ${req.path}`);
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
// CONFIGURAÇÃO DAS VIEWS
// ============================================
app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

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
    req.flash("errors", "Erro ao fazer login. Tente novamente.");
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
    req.flash("errors", "Erro ao criar conta. Tente novamente.");
    res.redirect("/registrar");
  }
});

// ===== LOGOUT =====
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
    }
    res.redirect("/login");
  });
});

// ===== CONTATO (protegida) =====
app.get("/contato", autenticado, (req, res) => {
  res.render("contato", {
    titulo: "Contato",
    currentPage: "contato",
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
// INICIANDO SERVIDOR
// ============================================
app.listen(3001, () => {
  console.log("\n🚀 Servidor rodando em: http://localhost:3001");
  console.log("📋 Acesse: http://localhost:3001");
  console.log("🔐 Login: http://localhost:3001/login");
  console.log("📝 Registrar: http://localhost:3001/registrar");
  console.log("📇 Contato: http://localhost:3001/contato");
  console.log("\n✅ Servidor iniciado com sucesso!");
});
