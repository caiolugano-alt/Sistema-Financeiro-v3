import { lancamentos } from "./financeiro.js";
import { db, collection, getDocs } from "./firebase.js";

// Preenche o filtro de anos automaticamente
export function preencherFiltroAnos() {
const filtroAno = document.getElementById("filtroAno");

if (!filtroAno) return;

filtroAno.innerHTML = "";

const anoAtual = new Date().getFullYear();

for (let ano = 2025; ano <= anoAtual + 64; ano++) { 
const option = document.createElement("option");
option.value = ano;
option.textContent = ano;

if (ano === anoAtual) {
option.selected = true;
}

filtroAno.appendChild(option);
}
}

// Gera relatório
export async function gerarRelatorio() {

const resultado = document.getElementById("resultadoRelatorio");
if (!resultado) return;

const filtroMes = Number(document.getElementById("filtroMes").value);
const filtroAno = Number(document.getElementById("filtroAno").value);

const snapshot = await getDocs(collection(db, "lancamentos"));

let totalEntradas = 0;
let totalSaidas = 0;

let html = `
<h3>Relatório</h3>

<table border="1" cellspacing="0" cellpadding="8" width="100%">
<tr>
<th>Data</th>
<th>Tipo</th>
<th>Categoria</th>
<th>Descrição</th>
<th>Valor</th>
</tr>
`;

let encontrou = false;

snapshot.forEach((doc) => {

const item = doc.data();

const [ano, mes, dia] = item.data.split("-").map(Number);

if (mes === filtroMes && ano === filtroAno) {

encontrou = true;

if (item.tipo === "Entrada") {
totalEntradas += Number(item.valor);
} else {
totalSaidas += Number(item.valor);
}

html += `
<tr>
<td>${item.data}</td>
<td>${item.tipo}</td>
<td>${item.categoria}</td>
<td>${item.descricao}</td>
<td>R$ ${Number(item.valor).toFixed(2)}</td>
</tr>
`;
}

});

if (!encontrou) {
resultado.innerHTML = "<p>Nenhum lançamento encontrado.</p>";
return;
}

html += `
</table>

<br>

<h3>Resumo Financeiro</h3>

<p><strong>Total de Entradas:</strong> R$ ${totalEntradas.toFixed(2)}</p>

<p><strong>Total de Saídas:</strong> R$ ${totalSaidas.toFixed(2)}</p>

<p><strong>Saldo Final:</strong> R$ ${(totalEntradas - totalSaidas).toFixed(2)}</p>

<br>

<p>Emitido em ${new Date().toLocaleString("pt-BR")}</p>

<p>Sistema Financeiro v3.1.0</p>
`;

resultado.innerHTML = html;

}


// Gera PDF
export function gerarPDF() {
window.print();
}

export function preencherFiltroMeses() {
const filtroMes = document.getElementById("filtroMes");

if (!filtroMes) return;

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

filtroMes.innerHTML = "";

meses.forEach((mes, indice) => {
const option = document.createElement("option");
option.value = indice + 1;
option.textContent = mes;

if (indice === new Date().getMonth()) {
option.selected = true;
}

filtroMes.appendChild(option);
});
}
