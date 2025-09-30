let arrayNumeros = [];

function generarArray() {
    arrayNumeros = Array.from({length: 100}, () => Math.floor(Math.random() * 100));
    console.table(arrayNumeros);
    document.getElementById('resultado').innerHTML = `
        <p>Array generado y mostrado en consola con <code>console.table</code>.</p>
        <p>Filtra el array usando el formulario.</p>
    `;
}

document.getElementById('generar').addEventListener('click', generarArray);

document.getElementById('form-filtrar').addEventListener('submit', function(e) {
    e.preventDefault();
    if (arrayNumeros.length === 0) {
        document.getElementById('resultado').textContent = 'Primero genera el array.';
        return;
    }
    const min = parseInt(document.getElementById('min').value);
    const max = parseInt(document.getElementById('max').value);
    const filtrados = arrayNumeros.filter(num => num >= min && num <= max);
    document.getElementById('resultado').innerHTML = `
        <p>Valores entre ${min} y ${max}:</p>
        <ul>${filtrados.map(num => `<li>${num}</li>`).join('')}</ul>
        <p>Consulta la consola para ver el array completo.</p>
    `;
});