function encontrarMayor(array) {
    return Math.max(...array);
}

document.getElementById('form-array').addEventListener('submit', function(e) {
    e.preventDefault();
    const numerosStr = document.getElementById('numeros').value;
    const numerosArr = numerosStr.split(',').map(n => Number(n.trim())).filter(n => !isNaN(n));

    if (numerosArr.length === 0) {
        document.getElementById('resultado').textContent = "Introduce al menos un número válido.";
        return;
    }

    const mayor = encontrarMayor(numerosArr);
    console.log(`Array: [${numerosArr.join(', ')}] | Mayor: ${mayor}`);
    document.getElementById('resultado').innerHTML = 
        `El número más grande es: <strong>${mayor}</strong>`;
});