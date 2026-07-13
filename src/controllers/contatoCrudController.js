const Contato = require("../models/Contato");

const contatoCrudController = {
  // Listar todos os contatos do usuário
  index: async (req, res) => {
    try {
      const contatos = await Contato.find({ userId: req.session.user.id }).sort(
        { createdAt: -1 },
      ); // Ordenar por data de criação (mais recente primeiro)

      res.render("contatos/index", {
        titulo: "📇 Meus Contatos",
        contatos,
        user: req.session.user,
      });
    } catch (error) {
      console.error("❌ Erro ao listar contatos:", error);
      req.flash("errors", "❌ Erro ao carregar contatos");
      res.redirect("/dashboard");
    }
  },

  // Página para criar novo contato
  createPage: (req, res) => {
    res.render("contatos/create", {
      titulo: "📝 Novo Contato",
      contato: {}, // Para o formulário
      user: req.session.user,
    });
  },

  // Criar novo contato
  create: async (req, res) => {
    try {
      const { nome, sobrenome, email, telefone, endereco } = req.body;

      // Validação básica
      if (!nome) {
        req.flash("errors", "⚠️ O nome é obrigatório");
        return res.redirect("/contatos/create");
      }

      // Verificar se já existe contato com este email para o usuário
      if (email) {
        const contatoExistente = await Contato.findOne({
          email,
          userId: req.session.user.id,
        });

        if (contatoExistente) {
          req.flash("errors", "⚠️ Já existe um contato com este email");
          return res.redirect("/contatos/create");
        }
      }

      const contato = new Contato({
        nome,
        sobrenome: sobrenome || "",
        email: email || "",
        telefone: telefone || "",
        endereco: endereco || "",
        userId: req.session.user.id,
      });

      await contato.save();
      console.log(
        `✅ Contato criado: ${contato.nome} - Usuário: ${req.session.user.email}`,
      );

      req.flash("success", "✅ Contato criado com sucesso!");
      res.redirect("/contatos");
    } catch (error) {
      console.error("❌ Erro ao criar contato:", error);
      req.flash("errors", "❌ Erro ao criar contato");
      res.redirect("/contatos/create");
    }
  },

  // Página para editar contato
  editPage: async (req, res) => {
    try {
      const { id } = req.params;

      // Buscar contato e verificar se pertence ao usuário
      const contato = await Contato.findOne({
        _id: id,
        userId: req.session.user.id,
      });

      if (!contato) {
        req.flash("errors", "❌ Contato não encontrado");
        return res.redirect("/contatos");
      }

      res.render("contatos/edit", {
        titulo: "✏️ Editar Contato",
        contato,
        user: req.session.user,
      });
    } catch (error) {
      console.error("❌ Erro ao carregar contato para edição:", error);
      req.flash("errors", "❌ Erro ao carregar contato");
      res.redirect("/contatos");
    }
  },

  // Atualizar contato (UPDATE)
  update: async (req, res) => {
    try {
      const { id } = req.params;
      const { nome, sobrenome, email, telefone, endereco } = req.body;

      // Validação básica
      if (!nome) {
        req.flash("errors", "⚠️ O nome é obrigatório");
        return res.redirect(`/contatos/edit/${id}`);
      }

      // Buscar contato e verificar se pertence ao usuário
      const contato = await Contato.findOne({
        _id: id,
        userId: req.session.user.id,
      });

      if (!contato) {
        req.flash("errors", "❌ Contato não encontrado");
        return res.redirect("/contatos");
      }

      // Verificar se o email já está em uso por outro contato
      if (email) {
        const contatoExistente = await Contato.findOne({
          email,
          userId: req.session.user.id,
          _id: { $ne: id }, // Excluir o contato atual da verificação
        });

        if (contatoExistente) {
          req.flash("errors", "⚠️ Já existe outro contato com este email");
          return res.redirect(`/contatos/edit/${id}`);
        }
      }

      // Atualizar contato
      contato.nome = nome;
      contato.sobrenome = sobrenome || "";
      contato.email = email || "";
      contato.telefone = telefone || "";
      contato.endereco = endereco || "";
      contato.updatedAt = Date.now();

      await contato.save();
      console.log(
        `✅ Contato atualizado: ${contato.nome} - Usuário: ${req.session.user.email}`,
      );

      req.flash("success", "✅ Contato atualizado com sucesso!");
      res.redirect("/contatos");
    } catch (error) {
      console.error("❌ Erro ao atualizar contato:", error);
      req.flash("errors", "❌ Erro ao atualizar contato");
      res.redirect(`/contatos/edit/${req.params.id}`);
    }
  },

  // Deletar contato (DELETE)
  delete: async (req, res) => {
    try {
      const { id } = req.params;

      // Buscar e deletar contato verificando se pertence ao usuário
      const contato = await Contato.findOneAndDelete({
        _id: id,
        userId: req.session.user.id,
      });

      if (!contato) {
        req.flash("errors", "❌ Contato não encontrado");
        return res.redirect("/contatos");
      }

      console.log(
        `🗑️ Contato deletado: ${contato.nome} - Usuário: ${req.session.user.email}`,
      );
      req.flash("success", "🗑️ Contato deletado com sucesso!");
      res.redirect("/contatos");
    } catch (error) {
      console.error("❌ Erro ao deletar contato:", error);
      req.flash("errors", "❌ Erro ao deletar contato");
      res.redirect("/contatos");
    }
  },

  // Buscar contato por ID (API para AJAX)
  findById: async (req, res) => {
    try {
      const { id } = req.params;

      const contato = await Contato.findOne({
        _id: id,
        userId: req.session.user.id,
      });

      if (!contato) {
        return res.status(404).json({ error: "Contato não encontrado" });
      }

      res.json(contato);
    } catch (error) {
      console.error("❌ Erro ao buscar contato:", error);
      res.status(500).json({ error: "Erro ao buscar contato" });
    }
  },
};

module.exports = contatoCrudController;
