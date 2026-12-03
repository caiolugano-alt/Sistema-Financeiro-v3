// ===============================
// Sistema Financeiro v3.0.0
// app.js
// ===============================

import {
carregarMesAtual,
verificarTrocaDeMes
} from "./mesAutomatico.js";

import {
atualizarDashboard,
carregarLancamentos
} from "./financeiro.js";

import {
preencherFiltroMeses,
preencherFiltroAnos,
gerarRelatorio,
gerarPDF
} from "./relatorio.js";

// Inicialização do sistema
document.addEventListener("DOMContentLoaded", async () => {

console.log("Sistema Financeiro v3.1.0 iniciado.");

// Carrega o mês atual
carregarMesAtual();

// Verifica se mudou o mês
verificarTrocaDeMes();

// Carrega lançamentos
await carregarLancamentos();

// Atualiza dashboard
atualizarDashboard();

// Preenche filtros do relatório
preencherFiltroMeses();
preencherFiltroAnos();

});

// ===============================
// Atualização dos Cards
// ===============================

export function atualizarCards(entradas, saidas){

const saldo = entradas - saidas;

document.getElementById("totalEntradas").innerText =
entradas.toLocaleString("pt-BR", {
style: "currency",
currency: "BRL"
});

document.getElementById("totalSaidas").innerText =
saidas.toLocaleString("pt-BR", {
style: "currency",
currency: "BRL"
});

document.getElementById("saldoAtual").innerText =
saldo.toLocaleString("pt-BR", {
style: "currency",
currency: "BRL"
});

}

// ===============================
// Atualiza Data Atual
// ===============================

export function atualizarMesAtual(){

const hoje = new Date();

const meses = [

"Janeiro",
"Fevereiro",
"Março",
"Abril",
"Maio",
"Junho",
"Julho",
"Agosto",
"Setembro",
"Outubro",
"Novembro",
"Dezembro"

];

const texto = `${meses[hoje.getMonth()]} / ${hoje.getFullYear()}`;

const elemento = document.getElementById("mesAtual");

if(elemento){

elemento.innerText = texto;

}

}

// Botão Gerar Relatório
const btnRelatorio = document.getElementById("btnRelatorio");

if (btnRelatorio) {
btnRelatorio.addEventListener("click", () => {
gerarRelatorio();
});
}

// Botão Gerar PDF
const btnPDF = document.getElementById("btnPDF");

if (btnPDF) {
btnPDF.addEventListener("click", () => {
gerarPDF();
});
}