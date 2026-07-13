exports.paginaInicial = (req, res) => {
  req.flash("info", "Olá, seja bem-vindo!");
  res.render("index");
  return;
};

exports.trataPost = (req, res) => {
  res.send(req.body);
  return;
};
