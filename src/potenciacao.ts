import Calculo from "./calculo.js";

export default class Potenciacao extends Calculo {
    // Calcula numero1 elevado a numero2 (n1^n2)
    public calcular(numero1: number, numero2: number): number {
        return numero1 ** numero2;
    }
}