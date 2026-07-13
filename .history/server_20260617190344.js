// ========== INICIANDO SERVIDOR ==========
app.on("pronto", () => {
  app.listen(3001, () => {
    console.log("Acessar http://localhost:3001");
    console.log("Servidor executando na porta 3001");
  });
});
