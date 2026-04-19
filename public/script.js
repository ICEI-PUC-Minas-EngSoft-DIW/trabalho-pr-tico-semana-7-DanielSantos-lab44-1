// nome do usuario == nome
// renda mensal do usuario == renda
// quantidade de depesas == quantidade de despesas
i=1
let Nome = (prompt("Digite seu nome: "));
let Renda = Number(prompt("Digite a sua renda"));

while(!Nome || !isNaN(Nome)){
    let Nome = isNaN(prompt("Digite seu nome: "));
}
while (isNaN(Renda) || Renda <= 0){
    let Renda = Number(prompt("Digite a sua renda"));
}

let quantidade_de_despesas = Number(prompt("Digite o numero de despesas(máximo 5): "));
while (isNaN(quantidade_de_despesas || quantidade_de_despesas < 1 || quantidade_de_despesas >= 5)){
    let quantidade_de_despesas = Number(prompt("Digite o numero de despesas(máximo 5): "));
}
let somatorio = 0
let despesas = 0
for (leti = 1; i<= quantidade_de_despesas; i++) {
    let despesas = Number(prompt("digite o valor da despesa:  "));
    somatorio += despesas;
}

let sub = Renda - despesas;

alert(Nome)
alert(Renda.toFixed(2))
alert(somatorio.toFixed(2))
alert(sub.toFixed(2))
if (despesas>Renda){
    alert("⚠️ Atenção: você gastou mais do que ganhou.");
} else{
 
    if (despesas <= Renda*7/10){
        alert("✅ Ótimo: boa margem de sobra.")
    } else{
        alert("🙂 Ok: dá para melhorar a sobra")
    }
}
console.log(Nome)
console.log(Renda.toFixed(2))
console.log(somatorio.toFixed(2))
console.log(sub.toFixed(2))
if (despesas>Renda){
    console.log("⚠️ Atenção: você gastou mais do que ganhou.");
} else{
 
    if (despesas <= Renda*7/10){
        console.log("✅ Ótimo: boa margem de sobra.")
    } else{
        console.log("🙂 Ok: dá para melhorar a sobra")
    }
}


