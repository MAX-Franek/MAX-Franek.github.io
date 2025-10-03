function filtrarPares(arr) {
    return arr.filter(num => num % 2 === 0);
}

// Ejemplo de uso:
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pares = filtrarPares(numeros);
const resultDiv = document.getElementById('resultado');
resultDiv.textContent = `Números pares: ${pares.join(', ')}`;
console.log(pares); // [2, 4, 6, 8, 10]

