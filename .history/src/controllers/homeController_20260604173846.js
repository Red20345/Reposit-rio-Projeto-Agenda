exports.paginaInicial = (req, res) => {
  req.session.usuario = { nome: "Gabriel", logado: true };
  res.render("index");
  return;
};

exports.trataPost = (req, res) => {
  res.send(req.body);
  return;
};
