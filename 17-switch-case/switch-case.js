let numero

numero = parseInt(prompt('INGRESE UN NÚMERO DEL 1 AL 3...'));

switch (numero) {
    case 1:
        document.write('NÚMERO 1'); 
        document.write('<br>');
        document.write('<br>');       
        document.write('*Ni primo ni compuesto: Es el único número natural que no entra en ninguna de estas dos categorías.');
        document.write('<br>');
        document.write('*Identidad en la multiplicación: Cualquier número multiplicado por 1 se queda igual.');
        document.write('<br>');
        document.write('*Inicio de la cuenta: Es el primer número natural tradicional usado para contar objetos.');
        document.write('<br>');
        break;
    case 2:
        document.write('NÚMERO 2'); 
        document.write('<br>');
        document.write('<br>');       
        document.write('*El único primo par: Es el número primo más pequeño y el único que es par.');
        document.write('<br>');
        document.write('*Base del sistema binario: Las computadoras funcionan con ceros y unos (dos estados).');
        document.write('<br>');
        document.write('*Simetría y pares: Representa lo dual (ojos, manos, lados de una moneda).');
        document.write('<br>');        
        break;
    case 3:
        document.write('NÚMERO 3'); 
        document.write('<br>');
        document.write('<br>');       
        document.write('*El primer primo impar: Es número primo y también el primer número triangular (forma un triángulo con sus puntos).');
        document.write('<br>');
        document.write('*El único primo antes de un cuadrado: El número que le sigue es el 4 (2²), y no hay otro primo con esa propiedad.');
        document.write('<br>');
        document.write('*Figura geométrica mínima: Tres puntos no alineados definen un plano y tres lados forman un triángulo.');
        document.write('<br>');          
        break;
    default:
        document.write('El digito/caracter ingresado no es valido');        
        break;
}
