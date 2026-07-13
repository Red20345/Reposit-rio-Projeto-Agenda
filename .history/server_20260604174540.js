require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dns = require("dns");
const { MongoClient } = require("mongodb");

dns.setServers(["1.1.1.1"]);

const client = new MongoClient(
  "mongodb://ac-7a5tfjx-shard-00-00.bhgiidw.mongodb.net:27017,ac-7a5tfjx-shard-00-01.bhgiidw.mongodb.net:27017,ac-7a5tfjx-shard-00-02.bhgiidw.mongodb.net/aula15?",
  {
    auth: {
      username: "CR7",
      password: "banban20267N@", // Agora o @ não precisa ser escapado
    },
    authSource: "admin",
    replicaSet: "atlas-lngb7s-shard-0",
    retryWrites: true,
    w: "majority",
    ssl: true,
  },
);

mongoose
  .connect(process.env.CONNECTIONSTRING, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    app.emit("pronto");
  })
  .catch((e) => console.log(e));

const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");

const routes = require("./routes");
const path = require("path");
const { middlewareGlobal } = require("./src/middlewares/middleware");

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.resolve(__dirname, "public")));

const sessionOptions = session({
  secret: "akasdfj0út23453456+54qt23qv  qwf qwer qwer qewr asdasdasda a6()",
  store: MongoStore.create({ mongoUrl: process.env.CONNECTIONSTRING }),
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true,
  },
});
app.use(sessionOptions);
app.use(flash());

app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

// Nossos próprios middlewares
app.use(middlewareGlobal);
app.use(routes);

app.on("pronto", () => {
  app.listen(3001, () => {
    console.log("Acessar http://localhost:3001");
    console.log("Servidor executando na porta 3001");
  });
});
