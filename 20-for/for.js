document.write('EJEMPLO DE BUCLE DE 1 EN 1');
document.write('<br>');
document.write('<br>');
for (let x = 1; x <= 10; x++) {
    document.write('VUELTA N° ', x);
    document.write('<br>');
}
document.write('<br>');
document.write('EJEMPLO DE BUCLE DE 2 EN 2');
document.write('<br>');
document.write('<br>');
for (let x = 1; x <= 10; x+=2) {
    document.write('VUELTA N° ', x);
    document.write('<br>');
}

document.write('<br>');
document.write('EJEMPLO DE BUCLE CON ARRAYS');
document.write('<br>');
document.write('<br>');
num = ['PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO'];

for (let x = 0; x < num.length; x++) {
    document.write('- EL ARREGLO N°', x+1 ,' ES EL ', num[x]);
    document.write('<br>');
}

