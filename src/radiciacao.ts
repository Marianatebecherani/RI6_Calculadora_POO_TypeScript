import Calculo from "./calculo.js";

export default class Radiciacao extends Calculo {
    // Calculamos a raiz numero2-ésima de numero1 (Ex: se numero2=2, raiz quadrada).
    public calcular(numero1: number, numero2: number = 2): number {
        if (numero1 < 0 && numero2 % 2 === 0) {
            throw new Error("Não é possível calcular a raiz de índice par de um número negativo.");
        }
        return numero1 ** (1 / numero2);
    }
}