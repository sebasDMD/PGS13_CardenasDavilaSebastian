/**
 * Suma dos números.
 * @param {number} a - Primer número.
 * @param {number} b - Segundo número.
 * @returns {number} La suma de los dos números.
 */
function sumar(a, b) {
    return a + b;
}

/**
 * Resta dos números.
 * @param {number} a - Primer número.
 * @param {number} b - Segundo número.
 * @returns {number} La resta de los dos números.
 */
function restar(a, b) {
    return a - b;
}

/**
 * Multiplica dos números.
 * @param {number} a - Primer número.
 * @param {number} b - Segundo número.
 * @returns {number} La multiplicación de los dos números.
 */
function multiplicar(a, b) {
    return a * b;
}

/**
 * Divide dos números.
 * @param {number} a - Primer número.
 * @param {number} b - Segundo número.
 * @returns {number} La división de los dos números.
 */
function dividir(a, b) {
    return a / b;
}

/**
 * Calcula las cuatro operaciones básicas.
 * @param {number} a - Primer número.
 * @param {number} b - Segundo número.
 * @returns {Object} Objeto con los resultados.
 */
function calcularTodo(a, b) {

    // Retorna los resultados de las operaciones
    return {
        suma: sumar(a, b),
        resta: restar(a, b),
        multiplicacion: multiplicar(a, b),
        division: dividir(a, b)
    };
}

// Ejecuta la función con los valores 10 y 5
const resultado = calcularTodo(10, 5);

// Muestra el resultado en la consola
console.log(resultado);