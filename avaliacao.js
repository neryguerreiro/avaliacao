// Cálculo de Desconto Progressivo
const valorCompra = 2000;

let desconto = 0;

if (valorCompra >= 1000) {
  desconto = 20;
} else if (valorCompra >= 500) {
  desconto = 10;
}

const valorDesconto = valorCompra * (desconto / 100);
const valorFinal = valorCompra - valorDesconto;

console.log(`Valor da compra: R$ ${valorCompra.toFixed(2)}`);
console.log(`Desconto aplicado: ${desconto}%`);
console.log(`Valor final: R$ ${valorFinal.toFixed(2)}`);

////////////////////////////////////////////////////////////////////////

//  Sistema de Pontos de Fidelidade
const categoria = "Prata"; // Pode ser "Ouro", "Prata" ou "Bronze"

let pontos;

switch (categoria) {
  case "Ouro":
  case "ouro":
    pontos = 20;
    break;
  case "Prata":
  case "prata":
    pontos = 15;
    break;
  case "Bronze":
  case "bronze":
    pontos = 10;
    break;
  default:
    console.log("Categoria inválida");
    pontos = 0;
}

if (pontos > 0) {
  console.log(`Categoria: ${categoria}`);
  console.log(`Pontos ganhos: ${pontos}`);
}

////////////////////////////////////////////////////////////////////////

// Sequência de Fibonacci
let a = 0;
let b = 1;

console.log("Os 10 primeiros números da sequência de Fibonacci:");
console.log(a);
console.log(b);

for (let i = 0; i < 8; i++) {
  let proximoNumero = a + b;
  console.log(proximoNumero);
  a = b;
  b = proximoNumero;
}

///////////////////////////////////////////////////////////////////////////
// Simulador de Bateria
let nivelBateria = 100;

while (nivelBateria > 0) {
 
  console.log(`Nível da bateria: ${nivelBateria}%`);
  nivelBateria -= 10;
}

console.log("Bateria descarregada!");
////////////////////////////////////////////////////////////////////////////////

// Função para Calcular Dias de Vida

function calcularDiasVida(idadeEmAnos) {
  const diasPorAno = 365;
  return idadeEmAnos * diasPorAno;
}

// Exemplo: 25 anos
const diasDeVida = calcularDiasVida(38);

console.log(`Dias de vida: ${diasDeVida}`);
///////////////////////////////////////////////////////////////////////////////
// Verificador de Aprovação Escolar

let nota1 = 7.5;
let nota2 = 6.0;
let nota3 = 5.5;
let nota4 = 0;

let frequencia = 80; // em porcentagem

const media = (nota1 + nota2 + nota3 + nota4) / 4;

const aprovado = media >= 6 && frequencia >= 75;

console.log(`Média final: ${media.toFixed(2)}`);
console.log(`Frequência: ${frequencia}%`);

console.log(`Resultado: ${aprovado ? 'Aprovado' : 'Reprovado'}`);
////////////////////////////////////////////////////////////////////////////

// Menor Número da Lista

const listaDeNumeros = [12, 5, 23, 1, 34, 90];

let menorNumero = listaDeNumeros[0];
let maiorNumero = listaDeNumeros[0];

for (const numero of listaDeNumeros) {
  if (numero < menorNumero) {
    menorNumero = numero;
  }
  if (numero > maiorNumero) {
    maiorNumero = numero;
  }
}

console.log(`Menor número encontrado: ${menorNumero}`);
console.log(`Maior número encontrado: ${maiorNumero}`);

