function encontrarPalabraMasLarga(frase) {
    const palabras = frase.split(/\s+/).filter(p => p.length > 0);
    let palabraMasLarga = '';
    for (const palabra of palabras) {
        if (palabra.length > palabraMasLarga.length) {
            palabraMasLarga = palabra;
        }
    }
    return palabraMasLarga;
}

document.getElementById('fraseForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const frase = document.getElementById('fraseInput').value.trim();
    if (frase.length === 0) {
        document.getElementById('resultado').textContent = 'Introduce una frase válida.';
        return;
    }
    const palabra = encontrarPalabraMasLarga(frase);
    document.getElementById('resultado').textContent = `Palabra más larga: ${palabra}`;
});

