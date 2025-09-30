document.getElementById('mostrar').addEventListener('click', function() {
    const persona = {
        nombre: "Ana",
        edad: 28,
        casado: false,
        hijos: null,
        direccion: {
            calle: "Calle Mayor",
            numero: 15,
            ciudad: "Madrid"
        },
        aficiones: ["leer", "viajar", "música"],
        telefono: undefined
    };

    console.log("Objeto persona:", persona);
    console.table(persona);

    document.getElementById('resultado').innerHTML = `
        <h3>Propiedades del objeto persona:</h3>
        <ul>
            <li><strong>Nombre:</strong> ${persona.nombre} (<em>${typeof persona.nombre}</em>)</li>
            <li><strong>Edad:</strong> ${persona.edad} (<em>${typeof persona.edad}</em>)</li>
            <li><strong>Casado:</strong> ${persona.casado} (<em>${typeof persona.casado}</em>)</li>
            <li><strong>Hijos:</strong> ${persona.hijos} (<em>${typeof persona.hijos}</em>)</li>
            <li><strong>Dirección:</strong> ${JSON.stringify(persona.direccion)} (<em>${typeof persona.direccion}</em>)</li>
            <li><strong>Aficiones:</strong> ${persona.aficiones.join(", ")} (<em>${typeof persona.aficiones}</em>)</li>
            <li><strong>Teléfono:</strong> ${persona.telefono} (<em>${typeof persona.telefono}</em>)</li>
        </ul>
    `;
});