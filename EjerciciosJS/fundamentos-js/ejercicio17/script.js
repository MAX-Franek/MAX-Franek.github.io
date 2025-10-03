function parseNumbersFromInput(value) {
    return value
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .map(s => Number(s))
        .filter(n => !Number.isNaN(n));
}

document.getElementById('ordenForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const raw = document.getElementById('numerosInput').value;
    const numbers = parseNumbersFromInput(raw);
    if (numbers.length === 0) {
        document.getElementById('resultado').textContent = 'Introduce al menos un número válido.';
        return;
    }
    const sorted = numbers.slice().sort((a, b) => a - b);
    document.getElementById('resultado').textContent = `Ordenado: ${sorted.join(', ')}`;
});

