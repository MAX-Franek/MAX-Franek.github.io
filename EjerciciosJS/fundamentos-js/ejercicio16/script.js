function convertirCelsiusAFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

document.getElementById('celsiusForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const celsius = parseFloat(document.getElementById('celsiusInput').value);
    if (Number.isNaN(celsius)) {
        document.getElementById('resultado').textContent = 'Introduce un número válido.';
        return;
    }
    const fahrenheit = convertirCelsiusAFahrenheit(celsius);
    document.getElementById('resultado').textContent = `${celsius} °C = ${fahrenheit.toFixed(2)} °F`;
});

