function esPalindromo(palabra) {
    const original = palabra.toLowerCase();
    const invertida = original.split('').reverse().join('');
    return original === invertida;
}

document.getElementById('palindromoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const palabra = document.getElementById('palabraInput').value;
    const resultadoDiv = document.getElementById('resultado');
    if (esPalindromo(palabra)) {
        resultadoDiv.textContent = `"${palabra}" es un palíndromo.`;
    } else {
        resultadoDiv.textContent = `"${palabra}" no es un palíndromo.`;
    }
});