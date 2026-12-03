export function carregarMesAtual() {
const hoje = new Date();

return {
mes: hoje.getMonth() + 1,
ano: hoje.getFullYear()
};
}

export function verificarTrocaDeMes() {
return carregarMesAtual();
}