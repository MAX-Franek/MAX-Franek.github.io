function parseNumbersFromInput(value) {
    return value
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .map(s => Number(s))
        .filter(n => !Number.isNaN(n));
}

document.getElementById('filtrarForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const raw = document.getElementById('numerosInput').value;
    const valor = parseFloat(document.getElementById('valorInput').value);
    const numbers = parseNumbersFromInput(raw);
    if (numbers.length === 0 || Number.isNaN(valor)) {
        document.getElementById('resultado').textContent = 'Introduce números válidos y un valor numérico.';
        return;
    }
    const filtrados = numbers.filter(n => n > valor);
    document.getElementById('resultado').textContent = `Mayores que ${valor}: ${filtrados.join(', ')}`;
});

