//EL BUCLE FOR-IN A DIFERENCIA DE FOR, FUNCIONA EXCLUSIVAMENTE VARIABLES QUE ALMACENAN VARIOS ELEMENTOS, NORMALMENTE CARACTERES. MIENTRAS EL BUCLE FOR USAR VALORES ENTEROS.

palabra = prompt('INGRESE UNA PALABRA...');

for (const x in palabra) {
    document.write(palabra[x], ' , ');
    cant = x;
}
cant++;
document.write('<br>');
document.write('<br>');
document.write('LA CANTIDAD DE LETRAS SON = ', cant);


let vocal = 0, consonante = 0;

for (const x in palabra) {
    // detectar los caracteres de la variable en minuscula
    palabra = palabra.toLowerCase();
    if (palabra[x] == 'a' || palabra[x] == 'e' || palabra[x] == 'i' || palabra[x] == 'o' || palabra[x] == 'u') {
        vocal++;
    } else {
        consonante++;
    }
}
document.write('<br>');
document.write('<br>');
document.write('"',palabra.toUpperCase(),'"', ' TIENE ', vocal, ' VOCALES Y ', consonante, ' CONSONANTES');
