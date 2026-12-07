//operadores de asignación, incremento y decremento
let a = 1;

document.write('<h1>PRACTICA DE OPERADORES DE ASIGNACION CON UNA VARIABLE</h1>');

document.write('*EL VALOR DE LA VARIABLE ES: ', a);
document.write('<br>');

//al poner dos veces el operador +, se realiza un incremento a 1
document.write('<br>');
document.write('INCREMENTO A 1 USANDO EL ++ : ');
document.write('<br>');
a++
document.write('*EL VALOR DE LA VARIABLE ES: ', a);
document.write('<br>');

//al poner un += se incrementa a la variable de acuerdo a la cantidad ingresada despues de la igualdad
document.write('<br>');
document.write('INCREMENTO A 2 USANDO EL += :');
document.write('<br>');
a+= 2;
document.write('*EL VALOR DE LA VARIABLE ES: ', a);
document.write('<br>');

//al poner dos veces el operador -, se realiza un decremento a 1
document.write('<br>');
document.write('DECREMENTO A 1 USANDO EL -- :');
document.write('<br>');
a--
document.write('*EL VALOR DE LA VARIABLE ES: ', a);
document.write('<br>');

//al poner un -= se decrementa a la variable de acuerdo a la cantidad ingresada despues de la igualdad
document.write('<br>');
document.write('DECREMENTO A 2 USANDO EL -= :');
document.write('<br>');
a-= 2;
document.write('*EL VALOR DE LA VARIABLE ES: ', a);
document.write('<br>');


document.write('<h2>OTROS OPERANDOS</h2>');

//con *= se multiplica tantas veces se asigne despues de la igualdad
document.write('<br>');
document.write('MULTIPLICANDO POR 10 CON *= :');
document.write('<br>');
a*=10;
document.write('*EL VALOR DE LA VARIABLE ES: ', a);
document.write('<br>');

//con /= se divide tantas veces se asigne despues de la igualdad
document.write('<br>');
document.write('DIVIDIENDO ENTRE 2 CON /= :');
document.write('<br>');
a/=5;
document.write('*EL VALOR DE LA VARIABLE ES: ', a);
document.write('<br>');

//la potencia se realiza con **= asignado la potencia despues de la igualdad
document.write('<br>');
document.write('POTENCIA ELEVANDO A LA 4 CON **= :');
document.write('<br>');
a**=4
document.write('*EL VALOR DE LA VARIABLE ES: ', a);
document.write('<br>');
