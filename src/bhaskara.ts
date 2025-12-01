/**
 * RI 6 - Operação Bhaskara (Fórmula de 2º Grau)
 * Não estende 'Calculo' devido ao número de argumentos (a, b, c).
 */
export default class Bhaskara {
    
    public calcularRaizes (a: number, b: number, c: number): { x1: number | null, x2: number | null, delta: number } {
        if (a === 0) {
            throw new Error("O coeficiente 'a' não pode ser zero para uma equação de segundo grau.");
        }

        // Calcula o Delta (b^2 - 4ac)
        const delta = b * b - 4 * a * c;
        
        if (delta < 0) {
            return { x1: null, x2: null, delta: delta }; // Retorna null para raízes não reais
        }

        // Calcula as raízes
        const x1 = (-b + Math.sqrt(delta)) / (2 * a);
        const x2 = (-b - Math.sqrt(delta)) / (2 * a);

        return { x1, x2, delta };
    }
}