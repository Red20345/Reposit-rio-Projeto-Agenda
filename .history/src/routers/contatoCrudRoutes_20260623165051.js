const express = require("express");
const router = express.Router();
const contatoCrudController = require("../controllers/contatoCrudController");
const { requireAuth } = require("../middlewares/auth");

// Todas as rotas de contato exigem autenticação
router.use(requireAuth);

// Rotas CRUD
router.get("/", contatoCrudController.index); // Listar contatos
router.get("/create", contatoCrudController.createPage); // Página de criar
router.post("/create", contatoCrudController.create); // Criar contato
router.get("/edit/:id", contatoCrudController.editPage); // Página de editar
router.post("/edit/:id", contatoCrudController.update); // Atualizar contato
router.get("/delete/:id", contatoCrudController.delete); // Deletar contato
router.get("/find/:id", contatoCrudController.findById); // Buscar contato (API)

module.exports = router;
