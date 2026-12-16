// break-continue funcionan como un tipo de pausa y continuacion de una condicion o funcion. Se puede utilizar en while, do-while o los bucles for y for-in.

let num = 0, mult = 0;
num = parseInt(prompt('DIVISIÓN HASTA QUE EL RESULTADO SEA IMPAR\n'+ 'INGRESE UN NÚMERO...'));
document.write('DIVISIÓN HASTA QUE EL RESULTADO SEA IMPAR');
document.write('<br>');
document.write('<br>');
for (let x = 1; x < 11; x++) {
    if ((num % x) == 0) {
        document.write(num, ' / ', x, ' = ', num/x);
        document.write('<br>');
    } else {
        document.write('- EL RESIDUO NO ES CERO -');
        document.write('<br>');
        document.write('<br>');
        break
    }
}
document.write('---------------------------------------------------------------------');
document.write('<br>');

let palabra, vocales = ' ';
palabra = prompt('MOSTRAR VOCALES EN UNA PALABRA\n'+ 'INGRESE UNA PALABRA...');

for (const i in palabra) {
    palabra = palabra.toLowerCase();
    if (palabra[i] == 'a' || palabra[i] == 'e' || palabra[i] == 'i' || palabra[i] == 'o' || palabra[i] == 'u') {
        vocales += palabra[i];
    } else {
        continue
    }
    
}
document.write('LA PALABRA ES = ', palabra.toUpperCase());
document.write('<br>');
document.write('<br>');
document.write('VOCALES PRESENTES EN LA PALABRA = ', vocales.toUpperCase());
document.write('<br>');
// document.write('CONSONANTES PRESENTES EN LA PALABRA = ', consonantes);

