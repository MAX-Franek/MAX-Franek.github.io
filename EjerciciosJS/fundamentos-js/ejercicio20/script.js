document.getElementById('textoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const texto = document.getElementById('textoInput').value;
    if (texto.trim().length === 0) {
        document.getElementById('resultado').textContent = 'Introduce un texto válido.';
        return;
    }
    const mayus = texto.toUpperCase();
    const minus = texto.toLowerCase();
    document.getElementById('resultado').textContent = `Mayúsculas: ${mayus} | Minúsculas: ${minus}`;
});

