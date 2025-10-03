const totalNumbers = 100;
const min = 1;
const max = 20;

// Array para contar apariciones de cada número
const counts = Array(max + 1).fill(0);
const apeared = [];
numeroMax = 0;
vecesNumeroMax = 0;
// Generar 100 números aleatorios entre 1 y 20
for (let i = 0; i < totalNumbers; i++) {
    const num = Math.floor(Math.random() * (max - min + 1)) + min;
    counts[num]++;
}

// Contar cuántos números han aparecido al menos una vez
let appearedCount = 0;
for (let i = min; i <= max; i++) {
    if (counts[i] > 0) {
        
        apeared.push(i);
        appearedCount++;
        if (counts[i] > numeroMax) {
            numeroMax = counts[i];
            vecesNumeroMax = i;
        }
    }
}

// Mostrar resultado en el HTML
const resultDiv = document.getElementById('resultado');
if (resultDiv) {
    resultDiv.textContent = `Han aparecido al menos una vez ${appearedCount} números distintos entre 1 y 20, y esos números son: ${apeared.join(', ')}.
El número que más ha salido es el ${vecesNumeroMax}, que ha salido ${numeroMax} veces.`;
}