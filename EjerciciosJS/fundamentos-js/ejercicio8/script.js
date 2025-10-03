function azar(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.getElementById('form-azar').addEventListener('submit', function(e) {
    e.preventDefault();
    const min = Number(document.getElementById('min').value);
    const max = Number(document.getElementById('max').value);

    if (isNaN(min) || isNaN(max) || min > max) {
        document.getElementById('resultado').textContent = "Introduce un intervalo válido.";
        return;
    }

    const resultado = azar(min, max);
    console.log(`Número aleatorio entre ${min} y ${max}: ${resultado}`);
    document.getElementById('resultado').innerHTML = 
        `Número aleatorio entre <strong>${min}</strong> y <strong>${max}</strong>: <strong>${resultado}</strong>`;
});