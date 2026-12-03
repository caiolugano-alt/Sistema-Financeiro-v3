// ===============================
// Sistema Financeiro v3.1.0
// financeiro.js
// ===============================

import { atualizarCards } from "./app.js";

import {
db,
collection,
addDoc,
getDocs,
deleteDoc,
updateDoc,
doc
} from "./firebase.js";

// Lista de lançamentos
let lancamentos = JSON.parse(localStorage.getItem("lancamentos")) || [];
export { lancamentos };

// Carrega lançamentos
export async function carregarLancamentos() {

lancamentos = [];

const snapshot = await getDocs(collection(db, "lancamentos"));

const hoje = new Date();
const mesAtual = hoje.getMonth() + 1;
const anoAtual = hoje.getFullYear();

snapshot.forEach((doc) => {

const item = {
id: doc.id,
...doc.data()
};

const [ano, mes, dia] = item.data.split("-").map(Number);

if (
mes === mesAtual &&
ano === anoAtual
) {
lancamentos.push(item);
}
});

atualizarTabela();

atualizarDashboard();

}


// Atualiza Dashboard
export function atualizarDashboard(){

let entradas = 0;
let saidas = 0;

lancamentos.forEach((item)=>{

if(item.tipo === "Entrada"){

entradas += Number(item.valor);

}else{

saidas += Number(item.valor);

}

});

atualizarCards(entradas, saidas);

}

// Atualiza tabela
function atualizarTabela(){

const tabela = document.getElementById("tabelaLancamentos");

if(!tabela) return;

tabela.innerHTML = "";

lancamentos.forEach((item,index)=>{

tabela.innerHTML += `

<tr>

<td>${item.data}</td>

<td>${item.tipo}</td>

<td>${item.categoria}</td>

<td>${item.descricao}</td>

<td>

${Number(item.valor).toLocaleString("pt-BR",{

style:"currency",

currency:"BRL"

})}

</td>

<td>${item.situacao}</td>

<td>

<button onclick="editarLancamento(${index})">
Editar
</button>

<button onclick="excluirLancamento(${index})">
Excluir
</button>

</td>


</tr>

`;

});

}

// Excluir lançamento
window.excluirLancamento = async function(index){

const id = lancamentos[index].id;

lancamentos.splice(index,1);
await deleteDoc(doc(db, "lancamentos", id));

atualizarTabela();

atualizarDashboard();

}

// ===============================
// Cadastro de Lançamentos
// ===============================

const formulario = document.getElementById("formFinanceiro");

if (formulario) {

formulario.addEventListener("submit", async (e) => {
e.preventDefault();

const novoLancamento = {

data: document.getElementById("data").value,

tipo: document.getElementById("tipo").value,

categoria: document.getElementById("categoria").value,

descricao: document.getElementById("descricao").value,

valor: parseFloat(document.getElementById("valor").value),

situacao: document.getElementById("situacao").value

};

if (window.indexEdicao !== undefined) {

const id = lancamentos[window.indexEdicao].id;

await updateDoc(doc(db, "lancamentos", id), novoLancamento);

lancamentos[window.indexEdicao] = {
id,
...novoLancamento
};

window.indexEdicao = undefined;

} else {

const docRef = await addDoc(collection(db, "lancamentos"), novoLancamento);

lancamentos.push({
id: docRef.id,
...novoLancamento
});

}

atualizarTabela();

atualizarDashboard();

formulario.reset();

});

}

// ===============================
// Editar Lançamento
// ===============================

window.editarLancamento = function(index){

const item = lancamentos[index];

document.getElementById("data").value = item.data;
document.getElementById("tipo").value = item.tipo;
document.getElementById("categoria").value = item.categoria;
document.getElementById("descricao").value = item.descricao;
document.getElementById("valor").value = item.valor;
document.getElementById("situacao").value = item.situacao;

window.indexEdicao = index;

}

// ===============================
// Limpar Formulário
// ===============================

export function limparFormulario(){

document.getElementById("formFinanceiro").reset();

}
