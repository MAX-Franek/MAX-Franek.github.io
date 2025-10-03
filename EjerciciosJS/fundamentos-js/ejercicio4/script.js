document.getElementById('sumar').addEventListener('click', function() {
    let num1 = prompt("Introduce el primer número:");
    let num2 = prompt("Introduce el segundo número:");
    num1 = Number(num1);
    num2 = Number(num2);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('resultado').textContent = "Por favor, introduce valores numéricos válidos.";
        return;
    }

    const suma = num1 + num2;
    console.log(`La suma de ${num1} y ${num2} es ${suma}`);
    document.getElementById('resultado').textContent = `La suma de ${num1} y ${num2} es ${suma}`;
});