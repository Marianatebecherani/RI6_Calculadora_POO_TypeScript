import * as readline from 'node:readline';
import Mensagens from './mensagens.js';
import Multiplicacao from './multiplicacao.js';
import Soma from './soma.js';
import Subtracao from './subtracao.js';
// Importação dos novos módulos
import Divisao from './divisao.js';
import Potenciacao from './potenciacao.js';
import Radiciacao from './radiciacao.js';
import Bhaskara from './bhaskara.js';

let mensagens = new Mensagens()

let iniciar = () => {
  let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
    let instrucoes = valor.split(' ')
    let operacao = instrucoes.at(-1) // A operação é sempre o último elemento
    
    // Números para operações básicas (n1 e n2)
    let numero1 = Number(instrucoes[0])
    let numero2 = Number(instrucoes[1])

    console.log(`Estas foram suas instruções: ${instrucoes.join(' ')}\n`)

    switch (operacao) {
      case 'Somar':
        { let calculo = new Soma()
        console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
        break; }
      case 'Subtrair':
        { let calculoSub = new Subtracao()
        console.log(`O resultado da operação é: ${calculoSub.calcular(numero1, numero2)}\n`)
        break; }
      case 'Multiplicar':
        { let calculoMult = new Multiplicacao()
        console.log(`O resultado da operação é: ${calculoMult.calcular(numero1, numero2)}\n`)
        break; }
      case 'Dividir':
        try {
            let calculoDiv = new Divisao()
            console.log(`O resultado da operação é: ${calculoDiv.calcular(numero1, numero2)}\n`)
        } catch (e: any) {
            console.log(`Erro: ${e.message}\n`)
        }
        break;
      case 'Potenciar':
        { let calculoPot = new Potenciacao()
        console.log(`O resultado da operação é: ${calculoPot.calcular(numero1, numero2)}\n`)
        break; }
      case 'Raiz':
        try {
            let calculoRad = new Radiciacao()
            // Assume raiz quadrada se o segundo número não for um índice (Raiz de N1)
            let n2 = instrucoes.length === 3 ? numero2 : 2; 
            console.log(`O resultado da operação (Raiz ${n2} de ${numero1}) é: ${calculoRad.calcular(numero1, n2)}\n`)
        } catch (e: any) {
            console.log(`Erro: ${e.message}\n`)
        }
        break;
      case 'Bhaskara':
        // Lógica de Bhaskara que precisa de A, B e C
        if (instrucoes.length < 4) {
            console.log(`Instruções inválidas para Bhaskara. Digite A B C Bhaskara.\n`)
            break;
        }
        try {
            const a = Number(instrucoes[0])
            const b = Number(instrucoes[1])
            const c = Number(instrucoes[2])

            const calculoBhas = new Bhaskara()
            const resultado = calculoBhas.calcularRaizes(a, b, c)

            console.log(`Equação: ${a}x² + ${b}x + ${c} = 0`)
            console.log(`Delta (Discriminante): ${resultado.delta}`)
            if (resultado.x1 === null) {
                console.log(`Não há raízes reais (Delta negativo).\n`)
            } else {
                console.log(`Raiz X1: ${resultado.x1}`)
                console.log(`Raiz X2: ${resultado.x2}\n`)
            }
          } catch (e: any) {
            console.log(`Erro no cálculo de Bhaskara: ${e.message}\n`)
        }
        break;
      case 'Sair':
        console.log(`Até uma próxima, falou...`)
        break;
      default:
        console.log(`Operação "${operacao}" não entendida :(`)
    }
    leitor.close()
    if (operacao != 'Sair') {
      mensagens.comoUsar()
      iniciar()
    }
  });
}
mensagens.boasVindas()
mensagens.listarOpcoes()
mensagens.comoUsar()
iniciar()