const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'fundamentos-js');
const assetsDir = path.join(baseDir, 'assets');
const numEjercicios = 21;

// Crear carpeta assets y subcarpetas
fs.mkdirSync(path.join(assetsDir, 'images'), { recursive: true });
fs.mkdirSync(path.join(assetsDir, 'fonts'), { recursive: true });
fs.mkdirSync(path.join(assetsDir, 'icons'), { recursive: true });

// Crear carpetas de ejercicios y archivos
for (let i = 1; i <= numEjercicios; i++) {
    const ejercicioDir = path.join(baseDir, `ejercicio${i}`);
    fs.mkdirSync(ejercicioDir, { recursive: true });

    fs.writeFileSync(path.join(ejercicioDir, 'index.html'), '');
    fs.writeFileSync(path.join(ejercicioDir, 'style.css'), '');
    fs.writeFileSync(path.join(ejercicioDir, 'script.js'), '');
}

console.log('Estructura creada correctamente.');