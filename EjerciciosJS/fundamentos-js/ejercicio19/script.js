function parseNumbersFromInput(value) {
    return value
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .map(s => Number(s))
        .filter(n => !Number.isNaN(n));
}

document.getElementById('promedioForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const raw = document.getElementById('numerosInput').value;
    const numbers = parseNumbersFromInput(raw);
    if (numbers.length === 0) {
        document.getElementById('resultado').textContent = 'Introduce al menos un número válido.';
        return;
    }
    const suma = numbers.reduce((acc, n) => acc + n, 0);
    const promedio = suma / numbers.length;
    document.getElementById('resultado').textContent = `Promedio: ${promedio.toFixed(2)}`;
});

