// src/middlewares/middleware.js
module.exports.middlewareGlobal = (req, res, next) => {
  console.log("Middleware Global executado");
  next();
};

module.exports.outroMiddleware = (req, res, next) => {
  console.log("Outro middleware executado");
  next();
};
