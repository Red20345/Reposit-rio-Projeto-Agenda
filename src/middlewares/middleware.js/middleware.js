// src/middlewares/middleware.js
module.exports.middlewareGlobal = (req, res, next) => {
  console.log("Middleware Global executado");
  next();
};

module.exports.outroMiddleware = (req, res, next) => {
  console.log("Outro middleware executado");
  next();
};

exports.checkCsrfError = (err, req, res, next) => {
  if (err && "EBADCSRFTOKEN" === err.code) {
    return res.render("404");
  }
};

exports.csrfMiddleware = (req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  next();
};
