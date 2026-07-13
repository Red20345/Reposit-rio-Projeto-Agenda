exports.paginaInicial = (req, res) => {
  req.flash("info", "EU TO AQUI");
  res.render("index");
  return;
};

exports.trataPost = (req, res) => {
  res.send(req.body);
  return;
};
