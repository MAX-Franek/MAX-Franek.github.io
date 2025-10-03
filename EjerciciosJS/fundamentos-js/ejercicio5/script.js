document.getElementById('form-par-impar').addEventListener('submit', function(e) {
    e.preventDefault();
    const numero = Number(document.getElementById('numero').value);
    let resultadoTexto = "";

    if (isNaN(numero)) {
        resultadoTexto = "Por favor, introduce un número válido.";
    } else if (numero % 2 === 0) {
        resultadoTexto = `El número ${numero} es <strong>par</strong>.`;
    } else {
        resultadoTexto = `El número ${numero} es <strong>impar</strong>.`;
    }

    console.log(resultadoTexto.replace(/<[^>]+>/g, '')); 
    document.getElementById('resultado').innerHTML = resultadoTexto;
});