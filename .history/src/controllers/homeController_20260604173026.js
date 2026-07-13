exports.paginaInicial = (req, res) => {
  req.flash("info", "CR7 X MESSI");
  res.render("index");
  return;
};

exports.trataPost = (req, res) => {
  res.send(req.body);
  return;
};
