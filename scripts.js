//SELECIONA OS ELEMENTOS DO FORMULÁRIO
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');

// SELECIONA OS ELEMENTOS DA LISTA
const expenseList = document.querySelector('ul')
const expensesQuantity = document.querySelector('aside header p span')
const expensesTotal = document.querySelector('aside header h2');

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

// Adiciona um novo item na lista
function expenseAdd(newExpense) {
    try {
        //Cria o elemento para adicionar na lista
        const expenseItem = document.createElement('li')
        expenseItem.classList.add('expense');

        // Cria o ícone da categoria.
        const expenseIcon = document.createElement('img');
        expenseIcon.setAttribute('src', `img/${newExpense.category_id}.svg`)
        expenseIcon.setAttribute('alt', newExpense.category_name);

        // Cria a info da despesa
        const expenseInfo = document.createElement('div');
        expenseInfo.classList.add('expense-info');

        // Cria o nome da despesa
        const expenseName = document.createElement('strong');
        expenseName.textContent = newExpense.expense;

        // Cria a categoria da despesa
        const expenseCategory = document.createElement('span');
        expenseCategory.textContent = newExpense.category_name;

        // Adiciona o nome e a categori nas informações
        expenseInfo.append(expenseName, expenseCategory)

        const expenseAmount = document.createElement('span')
        expenseAmount.classList.add('expense-amount');
        expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

        // Cria o ícone de remover = 
        const removeIcon = document.createElement('img');
        removeIcon.classList.add('remove-icon')
        removeIcon.setAttribute('src', 'img/remove.svg')
        removeIcon.setAttribute('alt', 'remover')

        // Adiciona as informações no item.
        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

        // Adiciona as informações na lista;
        expenseList.append(expenseItem)
        
        // Limpa os campos
        formClear()

        // Atualiza os totais
        updateTotals()
    } catch (error) {
        alert('Não foi possível atualizar a lista de despesas.')
        console.log(error);
    }
}

// Atualiza os totais
function updateTotals() {
    try {
        const items = expenseList.children;
        expensesQuantity.textContent = `${items.length} ${items.length > 1 ? 'despesas' : 'despesa'}`

        let total = 0;
        for(let item = 0; item < items.length; item++) {
            const itemAmount = items[item].querySelector('.expense-amount');
            
            //Remover caracteres não numéricos e substitui a vírgula pelo ponto.
            let value = itemAmount.textContent.replace(/[^\d,]/g, '').replace(',', '.');

            value = parseFloat(value);

            //Verificar se é um numero válido
            if(isNaN(value)) {
                return alert("Não foi possível calcular o total. O valor não parece ser um número");
            }

            // Incrementar o valor total
            total += Number(value);
        }

        //Criando a span para adicionar o R$ formatado.
        const symbolBRL = document.createElement('small')
        symbolBRL.textContent = "R$"

        // formata o valor e remove o R$ que será exibido pela small com um estilo customizado.
        total = formatCurrencyBRL(total).toUpperCase().replace("R$", '')

        expensesTotal.innerHTML = "";
            
        expensesTotal.append(symbolBRL, total)
    } catch (error) {
        console.log(error)
        alert('Não foi possível atualizar os totais')
    }
}

//Evento que caputra o clique nos intes da lista.
expenseList.addEventListener('click', function(event) {
    //Verifica se o elemento clicado é o ícone de remover
    if(event.target.classList.contains('remove-icon')) {
        // Obtém a li pai do elemento clciado
        const item = event.target.closest('.expense');

        item.remove()
    }

    updateTotals();
})

function formClear() {
    // Limpa os inputs
    expense.value = "";
    category.value = "";
    amount.value = "";

    // Foca no campo de despesa
    expense.focus()
}