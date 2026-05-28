function start(){

alert("Bem Vindo(a)! a super calculadora de operadores básicos com três números!")

let numeros = Number(prompt("Digite o primeiro número da operação"))
let numeros2 = Number(prompt("Digite o segundo número da operação"))
let numeros3 = Number(prompt("Digite o terceiro número da operação"))

const adicao = (numeros + numeros2 + numeros3)
const subtracao = (numeros - numeros2 - numeros3)
const divisao = (numeros / numeros2 / numeros3)
const multiplicacao = (numeros * numeros2 * numeros3)

alert(`Resultados em adição, subtração, divisão e multiplicação nessa respectiva ordem: 
    ${adicao}
    ${subtracao}
    ${divisao}
    ${multiplicacao}`)


alert("Obrigado!")







}