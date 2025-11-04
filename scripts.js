//SELECIONA OS ELEMENTOS DO FORMULÁRIO
const amount = document.getElementById("amount")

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