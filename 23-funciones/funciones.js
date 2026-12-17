document.write('FUNCIONES');
document.write('<br>');
document.write('<br>');
function fun(){
    alert('SOY UNA FUNCIÓN');
    document.write('SOY UNA FUNCIÓN');
}

fun();

document.write('<br>');
document.write('<br>');
function seg(){
    // Se puede invocar una funcion dentro de otra
    fun();
    document.write('<br>');
    document.write('SEGUNDA FUNCIÓN');
}

seg();
document.write('<br>');
document.write('<br>');

function mostrar(){
    // se puede pedir datos dentro de una función
    mens = prompt('INGRESE UN MENSAJE PARA MOSTRAR...');
    document.write('EL MENSAJE ES = ', mens.toUpperCase());
}

mostrar()