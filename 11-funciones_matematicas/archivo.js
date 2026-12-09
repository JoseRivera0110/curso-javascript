//REDONDEAR UN NUMERO: 
document.write('FUNCIONES MATEMÁTICAS');
document.write('<br>');
document.write('<br>');
document.write('<br>');
//Con la funcion 'Math.round' se redondea al siguiente número entero, de acuerdo al decimal .5 en adelante.
var num = Math.round(20.45);
document.write('*AL REDONDEAR 20.45 CON "ROUND" EL RESULTADO ES = ', num);
document.write('<br>');
document.write('<br>');
//Con la funcion 'Math.ceil' se redondea al siguiente número entero, sin importar el decimal.
var num = Math.ceil(20.45);
document.write('*AL REDONDEAR 20.45 CON "CEIL" EL RESULTADO ES = ', num);
document.write('<br>');
document.write('<br>');
//Con la funcion 'Math.floor' se redondea al número entero anterior, sin importar el decimal.
var num = Math.floor(20.65);
document.write('*AL REDONDEAR 20.65 CON "FLOOR" EL RESULTADO ES = ', num);
document.write('<br>');
document.write('<br>');
//Se pueden aplicar otras funciones matematicas como seno.
var num = Math.sin(65);
document.write('*EL SENO DE 65 ES = ', num);
document.write('<br>');
document.write('<br>');
//Calculo del Exponencial.
var num = Math.exp(3);
document.write('*EL EXPONENCIAL DE 3 ES = ', num);
document.write('<br>');
document.write('<br>');
//Calculo del Logaritmo.
var num = Math.log(45);
document.write('*EL LOGARITMO DE 45 ES = ', num);
document.write('<br>');
document.write('<br>');
//Calculo del valor absoluto.
var num = Math.abs(-20);
document.write('*EL VALOR ABSOLUTO DE -20 ES = ', num);
document.write('<br>');
document.write('<br>');
//Calculo del maximo.
var num = Math.max(45,80,27);
document.write('*EL MÁXIMO ENTRE 45,80,27 ES = ', num);
document.write('<br>');
document.write('<br>');
//Calculo del minimo.
var num = Math.min(45,80,27);
document.write('*EL MINIMO ENTRE 45,80,27 ES = ', num);
document.write('<br>');
document.write('<br>');
//Número aleatorio. Al agregar a un lado un * y un número se delimitara a un número, en este caso hasta el 10
var num = Math.random()*10;
document.write('*IMPRIMIR UN NÚMERO ALEATORIO = ', num);
document.write('<br>');
//Tambien se puede combinar con ceil por ejemplo, para quitar los decimales.
var num = Math.ceil(Math.random()*10);
document.write('IMPRIMIR UN NÚMERO ALEATORIO SIN DECIMALES= ', num);
document.write('<br>');
document.write('<br>');
//Calculo de la raiz cuadrada
var num = Math.sqrt(64);
document.write('*LA RAIZ CUADRADA DE 64 ES = ', num);
document.write('<br>');
document.write('<br>');
//Calculo de un exponente de un número
var num = Math.pow(7,3);
document.write('*EL VALOR DE 7 ELEVADO A LA 3 ES = ', num);
