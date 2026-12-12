//declarando arreglo, NOTA: Es opcional
let numeros = [];

//agregando valores a cada indice
numeros = [30, 50, 47, 90, 16, -37];

document.write('El arreglo es = ', numeros);

document.write('<br>');
document.write('<br>');
//mostrando valor dentro del indice especificado
document.write('El valor del indice 1 es = ', numeros[1]); 
document.write('<br>');
document.write('<br>');
//modificando valor de un indice
numeros[0] = 20
document.write('El valor del indice 0 es = ', numeros[0]); 
document.write('<br>');

document.write('El arreglo ahora es = ', numeros);

document.write('<br>');
document.write('<br>');
//caracteres como datos

let frutas = [];

frutas = ['manzanas', 'peras', 'naranjas', 'mangos', 'durazno'];
document.write('Las frutas son = ', frutas); 
document.write('<br>');
document.write('<br>');
//METODOS DE LOS ARRAYS

//ver cantidad de elementos
document.write('La cantidad de indices de arreglo "numeros" son = ', numeros.length); 
document.write('<br>');
document.write('La cantidad de indices de arreglo "frutas" son = ', frutas.length); 
document.write('<br>');
document.write('<br>');
//saber último indice del arreglo
document.write('Último valor del del arreglo "numeros" = ', numeros[numeros.length-1]); 
document.write('<br>');
document.write('<br>');
//Convertir arreglos de entero a texto

document.write('Arreglo en String = ', numeros.toString()); 
document.write('<br>');
document.write('<br>');
//unir arreglos

document.write('Los arreglos son = ', numeros.concat(frutas)); 
document.write('<br>');
document.write('<br>');
//eliminar último arreglo

numeros.pop();
document.write('El arreglo es = ', numeros); 
document.write('<br>');
document.write('<br>');
//agregar último arreglo

numeros.push(-37);
document.write('El arreglo es = ', numeros); 
document.write('<br>');
document.write('<br>');
//eliminar el primer elemento

numeros.shift()
document.write('El arreglo es = ', numeros); 
document.write('<br>');
document.write('<br>');
//eliminar el primer elemento

numeros.unshift(20)
document.write('El arreglo es = ', numeros); 
document.write('<br>');
document.write('<br>');
//eliminar elementos a partir de un punto

numeros.splice(2,3);
document.write('El arreglo es = ', numeros); 
document.write('<br>');
document.write('<br>');
//como copiar un array

let cantidades = [100,200,500,600,800];
let copia = cantidades.slice(1,4);
document.write('Array original: ', cantidades); 
document.write('<br>');
document.write('Array copia: ', copia); 
document.write('<br>');
document.write('<br>');
//ordenar alfabeticamente un array

document.write('Array original: ', frutas); 
document.write('<br>');
document.write('Array ordenado: ', frutas.sort()); 
document.write('<br>');
document.write('<br>');
//revertir un array
document.write('Array alrevez: ', frutas.reverse()); 
document.write('<br>');