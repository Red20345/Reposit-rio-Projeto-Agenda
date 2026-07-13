const mongoose = require("mongoose");

const loginSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: String,
});

const loginModel = mongoose.model("Login", loginSchema);

class Login {}

module.exports = Login;
