// Controle Financeiro PWA
// Etapa 1: estrutura do app e instalação na tela inicial.
// Etapa 2: buscar os dados do mês no Apps Script (URL + senha ficam
// salvas apenas no aparelho, em localStorage — nunca neste código).

const monthTitle = document.querySelector("#month-title");
const statusEl = document.querySelector("#status");

const now = new Date();
monthTitle.textContent = now.toLocaleDateString("pt-BR", {
  month: "long",
  year: "numeric",
});

document.querySelector("#settings-button").addEventListener("click", () => {
  statusEl.textContent = "Conexão com a planilha entra na próxima etapa.";
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {
    // Sem service worker o app ainda funciona; só perde o cache offline.
  });
}
