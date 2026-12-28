"use strict";

const STORAGE_KEY = "gerenciador-de-tarefas:v1";

const form = document.getElementById("form-tarefa");
const input = document.getElementById("nova-tarefa");
const lista = document.getElementById("lista-tarefas");
const contador = document.getElementById("contador");
const estadoVazio = document.getElementById("estado-vazio");
const botoesFiltro = document.querySelectorAll(".filtro");
const botaoLimpar = document.getElementById("limpar-concluidas");

let filtroAtual = "todas";
let tarefas = carregarTarefas();

function carregarTarefas() {
  try {
    const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(salvo) ? salvo : [];
  } catch {
    return [];
  }
}

function salvarTarefas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

function tarefasVisiveis() {
  if (filtroAtual === "ativas") return tarefas.filter((t) => !t.concluida);
  if (filtroAtual === "concluidas") return tarefas.filter((t) => t.concluida);
  return tarefas;
}

function renderizar() {
  const visiveis = tarefasVisiveis();
  lista.replaceChildren();

  for (const tarefa of visiveis) {
    const item = document.createElement("li");
    item.className = tarefa.concluida ? "tarefa concluida" : "tarefa";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;
    checkbox.setAttribute(
      "aria-label",
      tarefa.concluida
        ? `Marcar "${tarefa.texto}" como não concluída`
        : `Marcar "${tarefa.texto}" como concluída`
    );
    checkbox.addEventListener("change", () => {
      tarefa.concluida = checkbox.checked;
      salvarTarefas();
      renderizar();
    });

    const texto = document.createElement("span");
    texto.className = "texto";
    texto.textContent = tarefa.texto;

    const excluir = document.createElement("button");
    excluir.type = "button";
    excluir.className = "excluir";
    excluir.textContent = "🗑";
    excluir.setAttribute("aria-label", `Excluir tarefa "${tarefa.texto}"`);
    excluir.addEventListener("click", () => {
      tarefas = tarefas.filter((t) => t.id !== tarefa.id);
      salvarTarefas();
      renderizar();
    });

    item.append(checkbox, texto, excluir);
    lista.appendChild(item);
  }

  const ativas = tarefas.filter((t) => !t.concluida).length;
  const concluidas = tarefas.length - ativas;
  contador.textContent =
    tarefas.length === 0
      ? "Nenhuma tarefa cadastrada."
      : `${ativas} ${ativas === 1 ? "tarefa ativa" : "tarefas ativas"} · ` +
        `${concluidas} ${concluidas === 1 ? "concluída" : "concluídas"}`;

  estadoVazio.hidden = visiveis.length > 0;
  botaoLimpar.disabled = concluidas === 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const texto = input.value.trim();
  if (!texto) return;

  tarefas.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    texto,
    concluida: false,
  });
  input.value = "";
  input.focus();
  salvarTarefas();
  renderizar();
});

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtroAtual = botao.dataset.filtro;
    botoesFiltro.forEach((b) => {
      const ativo = b === botao;
      b.classList.toggle("ativo", ativo);
      b.setAttribute("aria-pressed", String(ativo));
    });
    renderizar();
  });
});

botaoLimpar.addEventListener("click", () => {
  tarefas = tarefas.filter((t) => !t.concluida);
  salvarTarefas();
  renderizar();
});

renderizar();
