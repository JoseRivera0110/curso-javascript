// Los parametros son los valores que se envian a una funcion desde otro punto en el algoritmo
let num, div = 0;

function primo(num) {
    for (let x = 1; x <= num; x++) {
        if (num % x == 0) {
            div++;
        }     
    }

    if (div == 2) {
        document.write('"', num, '" ES UN NÚMERO PRIMO');
        document.write('<br>');
    } else {
        document.write('"', num, '" NO ES UN NÚMERO PRIMO');
        document.write('<br>');        
    }
    
}
do {
    num = parseInt(prompt('- IDENTIFICAR SI UN NÚMERO ES PRIMO -\n'+ 'INGRESE UN NÚMERO...'));
    if (num <= 0) {
        alert('ERROR: INGRESA UN NÚMERO MAYOR A CERO');
    }
} while (num <= 0);

document.write('----------------------------------------------------------');
document.write('<br>'); 
document.write('INDENTIFICAR SI UN NÚMERO ES PRIMO');
document.write('<br>'); 
document.write('----------------------------------------------------------');
document.write('<br>'); 
document.write('<br>'); 
primo(num);





