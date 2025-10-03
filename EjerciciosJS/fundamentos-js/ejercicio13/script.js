function contarPalabras() {
    const fraseInput = document.getElementById('frase').value;
    const palabrasArray = fraseInput.trim().split(/\s+/);
    const cantidadPalabras = palabrasArray.length;
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.textContent = `La frase tiene ${cantidadPalabras} palabras.`;
}
