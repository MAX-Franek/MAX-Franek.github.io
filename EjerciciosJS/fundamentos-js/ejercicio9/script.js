function revertirCadena(cadena) {
    return cadena.split('').reverse().join('');
}

document.getElementById('form-revertir').addEventListener('submit', function(e) {
    e.preventDefault();
    const cadena = document.getElementById('cadena').value;
    const invertida = revertirCadena(cadena);

    console.log(`Cadena original: "${cadena}" | Cadena invertida: "${invertida}"`);
    document.getElementById('resultado').innerHTML = 
        `Cadena invertida: <strong>${invertida}</strong>`;
});