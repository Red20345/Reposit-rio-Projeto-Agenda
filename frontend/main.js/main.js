import "./styles/main.css";
import { AgendaApp } from "./components/agenda.js";

// Inicializa a aplicação quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  const app = new AgendaApp();
  app.init();
});

console.log("🚀 Aplicação Agenda carregada com sucesso!");
