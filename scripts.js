//SELECIONA OS ELEMENTOS DO FORMULÁRIO
const amount = document.getElementById('amount');

// Captura evento de input para formatar o valor.
amount.oninput = () => {
    // Obtém o valor atual e remove caracteres não numéricos
    let value = amount.value.replace(/\D/g, "");

    // Transforma o valor em centavos (Exemplo: 150/100 = 1.50).
    value = Number(value) / 100;

    // Atualiza o valor do input
    amount.value = formatCurrencyBRL(value);
}

function formatCurrencyBRL(value) {
    //Formata o valor para Moeda Brasileira
    value = value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })

    // Retorna o valor formatado
    return value;
}

console.log(amount);
