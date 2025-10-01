document.getElementById('ejecutar').addEventListener('click', function() {
    let numero = 42;
    let texto = "Hola mundo";
    let booleano = true;
    let indefinido;
    let nulo = null;
    let objeto = { nombre: "Juan", edad: 30 };
    let arreglo = [1, 2, 3];

    console.log(`numero: ${numero} (${typeof numero})`);
    console.info(`texto: ${texto} (${typeof texto})`);
    console.error(`booleano: ${booleano} (${typeof booleano})`);
    console.debug(`indefinido: ${indefinido} (${typeof indefinido})`);
    console.log(`nulo: ${nulo} (${typeof nulo})`);
    console.info(`objeto: ${JSON.stringify(objeto)} (${typeof objeto})`);
    console.debug(`arreglo: ${arreglo} (${typeof arreglo})`);

    document.getElementById('resultado').innerHTML = `
        <ul>
            <li><strong>numero:</strong> ${numero} (<em>${typeof numero}</em>)</li>
            <li><strong>texto:</strong> ${texto} (<em>${typeof texto}</em>)</li>
            <li><strong>booleano:</strong> ${booleano} (<em>${typeof booleano}</em>)</li>
            <li><strong>indefinido:</strong> ${indefinido} (<em>${typeof indefinido}</em>)</li>
            <li><strong>nulo:</strong> ${nulo} (<em>${typeof nulo}</em>)</li>
            <li><strong>objeto:</strong> ${JSON.stringify(objeto)} (<em>${typeof objeto}</em>)</li>
            <li><strong>arreglo:</strong> ${arreglo} (<em>${typeof arreglo}</em>)</li>
        </ul>

    `;
});