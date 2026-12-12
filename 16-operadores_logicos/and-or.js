//OPERADOR && (Y)
document.write('* OPERADOR && *');
document.write('<br>');
document.write('<br>');
edad = parseInt(prompt('¿QUÉ EDAD TIENES?'));
manejar = prompt('¿TE GUSTA MANEJAR? SI=1/NO=2');

if (manejar == 1 && edad >= 18){
    document.write('¡FELICIDADES!, PUEDES MANEJAR');
}else{
    if (manejar == 1 && edad < 18){
        document.write('LOS MENORES DE EDAD NO PUEDEN MANEJAR');
    }else{
        document.write('ES ENTENDIBLE, NO A TODOS LES GUSTA EL MANEJO');
    }
}
document.write('<br>');
document.write('<br>');


//OPERADOR || (O)
document.write('* OPERADOR || *');
document.write('<br>');
document.write('<br>');

mes = parseInt(prompt('INGRESE UN MES'));

if (mes == 4 || mes == 2 || mes == 5 || mes == 9 || mes == 11){
    document.write('EL MES TIENE ENTRE 30 DÍAS O 29-28 EN CASO DE FEBRERO');
}else{
    document.write('EL MES TIENE 31 DÍAS');
}


