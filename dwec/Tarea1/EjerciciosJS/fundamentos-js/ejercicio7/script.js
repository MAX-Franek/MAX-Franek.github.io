document.getElementById('form-vocales').addEventListener('submit', function(e) {
    e.preventDefault();
    const palabra = document.getElementById('palabra').value.trim().toLowerCase();
    const vocales = "aeiouáéíóú";
    let contador = 0;

    for (let i = 0; i < palabra.length; i++) {
        if (vocales.includes(palabra[i])) {
            contador++;
        }
    }

    console.log(`La palabra "${palabra}" tiene ${contador} vocal${contador === 1 ? '' : 'es'}.`);
    document.getElementById('resultado').innerHTML = 
        `La palabra <strong>${palabra}</strong> tiene <strong>${contador}</strong> vocal${contador === 1 ? '' : 'es'}.`;
});