let vueltas = 1;

document.write('CANTIDAD DE VUELTAS USANDO WHILE');
document.write('<br>');
document.write('<br>');
while (vueltas <= 10) {
    document.write('VUELTA N° ', vueltas);
    document.write('<br>');
    vueltas++;
}

document.write('<br>');
document.write('<br>');

let cont = 1, num, suma = 0;

while (cont <= 3) {
    num = parseInt(prompt('INGRESA UN VALOR ENTERO '+cont+' DE 3'));
    suma = suma + num;
    cont++;
}
document.write('SUMA CON DATOS DEL USUARIO USANDO WHILE');
document.write('<br>');
document.write('<br>');
document.write('LA SUMA ES = ', suma);
document.write('<br>');

