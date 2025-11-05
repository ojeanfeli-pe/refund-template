//SELECIONA OS ELEMENTOS DO FORMULÁRIO
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

//Seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expensesTotal = document.querySelector("aside header p h2'")
const expenseQuantity = document.querySelector("aside header p span")

//CAPTURA O EVENTO DE INPUT PARA FORMATAR O VALOR
amount.oninput = () => {
    //Obtem o valor atual do input e remove os caracteres não numéricos
    let value = amount.value.replace(/\D/g, "")

    //Transformar o valor em centavos (exemplo: 150/100 = 1.5 que é equivalente a R$ 1,50)
    value = Number(value) / 100

    //Atualiza o valor do input.
    amount.value = formatCurrencyBRL(value) 
}

function formatCurrencyBRL(value){
    //Formata o valor no padrão BRL (Real)
    value = value.toLocaleString("pr-BR",{
        style: "currency",
        currency: "BRL",
    })

    //Retorna o valor formatado
    return value
}

//CAPTURA O EVENTO DE SUBMIT DO FORMULÁRIO PARA OBTER OS VALORES
form.onsubmit = (event) =>{
    //PREVINE O COMPORTAMENTO PADRÃO DE RECARREGAR A PÁGINA
    event.preventDefault()

    //CRIA UM OBJETO COM OS DETALHES NA NOVA DESPESA
    const newExpense = {
        id: new Date().getTime(),
        expense: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date(),
    }

    //CHAMA A FUNÇÃO QUE IRÁ ADICIONAR O ITEM NA LISTA
    expenseAdd(newExpense)
}

//Adiciona um novo item na lista
function expenseAdd(newExpense){
    try{
       //Cria o elemento de li para adicionar o item (li) na lista que é (ul)
       const expenseItem = document.createElement("li")
       expenseItem.classList.add("expense")

        //Cria o icone da categoria.
        const expenseIcon = document.createElement("img")
        expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
        expenseIcon.setAttribute("alt", newExpense.category_name)

        //Cria a info da despensa
        const expenseInfo = document.createElement("div")
        expenseInfo.classList.add("expense-info")

        //Cria no nome da despensa.
        const expenseName = document.createElement("strong")
        expenseName.textContent = newExpense.expense

        //Cria a categoria da despesa.
        const expenseCategory = document.createElement("span")
        expenseCategory.textContent = newExpense.category_name

        //Adiciona name e category na div das informações da despesa.
        expenseInfo.append(expenseName, expenseCategory)

        //Cria o valor da despesa 
        const expenseAmount = document.createElement("span")
        expenseAmount.classList.add("expense-amount")
        expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

        //Cria o icone de remover
        const removeIcon = document.createElement("img")
        removeIcon.classList.add("remove-icon")
        removeIcon.setAttribute("src", "img/remove.svg")
        removeIcon.setAttribute("alt","remover")
        
        //Adiciona as informações no item
        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

        //Adiciona o item na lista
        expenseList.append(expenseItem)

        //Atualiza os totais
        updateTotals()
    }catch(error){
        alert("Não foi possível atualizar a lista de despesas")
        console.log(error)
    }
}

// Atualiza os totais
function updateTotals() {
    try {
        // Recupera todos os itens (li) da lista (ul)
        const items = expenseList.children

        // Atualiza a quantidade de itens da lista
        expenseQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

        // Variável para incrementar o total
        let total = 0

        // Percorre cada item (li) da lista (ul)
        for (let item = 0; item < items.length; item++) {
            const itemAmount = items[item].querySelector(".expense-amount")

            // Remove caracteres não numéricos e substitui a vírgula pelo ponto
            let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".")

            // Converte o valor para float
            value = parseFloat(value)

            // Verifica se é um número válido
            if (isNaN(value)) {
                return alert("Não foi possível calcular o total. O valor não parece ser um número.")
            }

            // Incrementa o valor total
            total += Number(value)
        }

        // Cria a span pra adicionar o R$ formatado
        const symbolBRL = document.createElement("small")
        symbolBRL.textContent = "R$"

        // Formata o valor e remove o R$ que será exibido pela small com um estilo customizado
        total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")

        // Limpa o conteúdo do elemento
        expensesTotal.innerHTML = ""

        // Adiciona o símbolo da moeda e o valor total formatado
        expensesTotal.append(symbolBRL, total)

    } catch (error) {
        alert("Não foi possível atualizar os totais.")
        console.log(error)
    }
}

