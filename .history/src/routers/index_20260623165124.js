const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middlewares/auth");

// Importando as rotas
const homeRoutes = require("./homeRoutes");
const authRoutes = require("./authRoutes");
const contatoRoutes = require("./contatoRoutes");
const contatoCrudRoutes = require("./contatoCrudRoutes");

// Usando as rotas
router.use("/", homeRoutes);
router.use("/", authRoutes);
router.use("/contato", contatoRoutes);
router.use("/contatos", contatoCrudRoutes); // Rotas de CRUD de contatos

// Rota protegida (dashboard)
router.get("/dashboard", requireAuth, (req, res) => {
  res.render("dashboard", {
    titulo: "📊 Dashboard",
    user: req.session.user,
  });
});

// Rota 404
router.use((req, res) => {
  res.status(404).render("404", {
    titulo: "404 - Página Não Encontrada",
  });
});

module.exports = router;
