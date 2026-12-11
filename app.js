// Controle Financeiro PWA
// A URL do Apps Script e a senha ficam no localStorage DESTE aparelho.
// Nunca coloque esses valores neste código: o repositório é público.

const $ = (id) => document.querySelector(id);
const money = new Intl.NumberFormat("sv-SE", {
  style: "currency",
  currency: "SEK",
  maximumFractionDigits: 0,
});

const now = new Date();
const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
$("#month-title").textContent = now.toLocaleDateString("pt-BR", {
  month: "long",
  year: "numeric",
});

function loadSettings() {
  $("#script-url").value = localStorage.getItem("scriptUrl") || "";
  $("#script-secret").value = localStorage.getItem("scriptSecret") || "";
}

function saveSettings() {
  localStorage.setItem("scriptUrl", $("#script-url").value.trim());
  localStorage.setItem("scriptSecret", $("#script-secret").value);
}

async function fetchSummary() {
  const url = localStorage.getItem("scriptUrl");
  const secret = localStorage.getItem("scriptSecret");
  if (!url || !secret) {
    $("#status").textContent = "Configure a conexão para ver seus dados.";
    return;
  }
  $("#status").textContent = "Buscando na planilha…";
  try {
    // text/plain evita a requisição de pré-verificação (CORS) que o
    // Apps Script não responde; o corpo continua sendo JSON.
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ segredo: secret, acao: "resumo", mes: monthKey }),
    });
    const data = await response.json();
    if (!data.ok) throw new Error(data.erro || "resposta inválida");
    $("#income").textContent = money.format(data.receita);
    $("#fixed").textContent = money.format(data.fixos);
    $("#variable").textContent = money.format(data.variaveis);
    $("#savings").textContent = money.format(data.poupanca);
    $("#balance").textContent = money.format(data.saldo);
    $("#status").textContent = `Atualizado às ${new Date().toLocaleTimeString("pt-BR")}`;
  } catch (error) {
    $("#status").textContent = `Não consegui buscar: ${error.message}`;
  }
}

$("#save-button").addEventListener("click", () => {
  saveSettings();
  fetchSummary();
});
$("#refresh-button").addEventListener("click", fetchSummary);

loadSettings();
fetchSummary();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
