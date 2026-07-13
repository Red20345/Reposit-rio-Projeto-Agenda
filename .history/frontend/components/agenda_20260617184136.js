export class AgendaApp {
  constructor() {
    this.contatos = [];
    this.compromissos = [];
  }

  init() {
    this.carregarDados();
    this.configurarEventos();
    this.mostrarToast("Bem-vindo à sua Agenda!", "success");
  }

  carregarDados() {
    // Carrega dados do localStorage
    const contatosSalvos = localStorage.getItem("agenda_contatos");
    const compromissosSalvos = localStorage.getItem("agenda_compromissos");

    if (contatosSalvos) {
      this.contatos = JSON.parse(contatosSalvos);
    }

    if (compromissosSalvos) {
      this.compromissos = JSON.parse(compromissosSalvos);
    }

    console.log(`📇 ${this.contatos.length} contatos carregados`);
    console.log(`📅 ${this.compromissos.length} compromissos carregados`);
  }

  configurarEventos() {
    // Botão flutuante
    const btnFloating = document.querySelector(".btn-floating");
    if (btnFloating) {
      btnFloating.addEventListener("click", () => {
        this.mostrarToast("Nova funcionalidade em breve!", "warning");
      });
    }

    // Clique nos cards
    document.querySelectorAll(".card-item").forEach((card) => {
      card.addEventListener("click", () => {
        const titulo = card.querySelector("h3")?.textContent || "Item";
        this.mostrarToast(`Abrindo: ${titulo}`, "success");
      });
    });
  }

  mostrarToast(mensagem, tipo = "info") {
    // Remove toasts antigos
    const container =
      document.querySelector(".toast-container") || this.criarContainer();

    const toast = document.createElement("div");
    toast.className = `toast toast-${tipo}`;
    toast.innerHTML = `
      <i class="fas ${this.getIcone(tipo)}"></i>
      <span>${mensagem}</span>
    `;

    container.appendChild(toast);

    // Remove após 3 segundos
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      toast.style.transition = "0.3s";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  criarContainer() {
    const container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
    return container;
  }

  getIcone(tipo) {
    const icones = {
      success: "fa-check-circle",
      error: "fa-exclamation-circle",
      warning: "fa-exclamation-triangle",
      info: "fa-info-circle",
    };
    return icones[tipo] || icones.info;
  }
}
