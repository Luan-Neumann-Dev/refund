//SELECIONA OS ELEMENTOS DO FORMULÁRIO
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');

// SELECIONA OS ELEMENTOS DA LISTA
const expenseList = document.querySelector('ul')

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

form.onsubmit = (event) => {
    //Previne o comportamento padrão de recarregar a página.
    event.preventDefault();

    //Cria um objeto com os detalhes da nova despesa.
    const newExpense = {
        id: new Date().getTime(),
        expense: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date(),
    }

    expenseAdd(newExpense)
}

function expenseAdd(newExpense) {
    try {
        //Cria o elemento para adicionar na lista
        const expenseItem = document.createElement('li')
        expenseItem.classList.add('expense');

        // Cria o ícone da categoria.
        const expenseIcon = document.createElement('img');
        expenseIcon.setAttribute('src', `img/${newExpense.category_id}.svg`)
        expenseIcon.setAttribute('alt', newExpense.category_name);

        // Adiciona as informações no item.
        expenseItem.append(expenseIcon)
        expenseList.append(expenseItem)

    } catch (error) {
        alert('Não foi possível atualizar a lista de despesas.')
        console.log(error);
    }
}

