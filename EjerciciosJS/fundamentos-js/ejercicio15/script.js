function esPrimo(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

document.getElementById('primosForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const rango = parseInt(document.getElementById('rangoInput').value, 10);
    const primos = [];
    for (let i = 2; i <= rango; i++) {
        if (esPrimo(i)) primos.push(i);
    }
    document.getElementById('resultado').textContent = 
        `Números primos entre 1 y ${rango}: ${primos.join(', ')}`;
});