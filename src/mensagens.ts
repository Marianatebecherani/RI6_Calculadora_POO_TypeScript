export default class Mensagens {

    public listarOpcoes = () => {
        console.log(`Aqui você pode:`)
        console.log(`Somar, Subtrair, Multiplicar, Dividir, Potenciar ou Tirar a Raiz de números.`)
        console.log(`Você também pode calcular as Raízes de Bhaskara.`)
    }

    public comoUsar = () => {
        console.log(`Para usar digite os números e a opção de cálculo separados por espaço, como: "1.5 2.5 Somar"`)
        console.log(`Para Bhaskara (Ax² + Bx + C), use 3 números: "1 -5 6 Bhaskara"`)
        console.log(`Para encerrar digite "Sair"\n`)
    }

    public boasVindas = () => {
        console.log('\nBem-vindo à calculadora polimórfica\n')
    }

}