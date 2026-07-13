exports.paginaInicial = (req, res) => {
  req.session.usuario = { nome: "CR78", logado: true };
  res.render("index");
  return;
};

exports.trataPost = (req, res) => {
  res.send(req.body);
  return;
};
