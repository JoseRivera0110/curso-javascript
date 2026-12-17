// RETORNAR EL VALOR DE UNA FUNCION
let num, num1, res = 0, opc = 0;

function suma(num, num1){
    res = num + num1;
    return alert('EL RESULTADO DE LA SUMA ES = '+ res);
}
function resta(num, num1){
    res = num - num1;
    return alert('EL RESULTADO DE LA RESTA ES = '+ res);
}
function multiplicacion(num, num1){
    res = num * num1;
    return alert('EL RESULTADO DE LA MULTIPLICACIÓN ES = '+ res);
}
function division(num, num1){
    res = num / num1;
    return alert('EL RESULTADO DE LA DIVISIÓN ES = '+ res);
}

opc = parseInt(prompt('                                      -CALCULADORA-\n'+ 'INGRESE UN DIGITO PARA PROCEDER CON LA OPERACION: \n'+'1.-SUMA\n'+ '2.-RESTA\n'+ '3.-MULTIPLICACIÓN\n'+ '4.-DIVISIÓN'));

num = parseInt(prompt('INGRESE EL PRIMER NÚMERO PARA REALIZAR LA OPERACIÓN'));
num1 = parseInt(prompt('INGRESE EL SEGUNDO NÚMERO PARA REALIZAR LA OPERACIÓN'));

switch (opc) {
    case 1:
        suma(num,num1);
        break;
    case 2:
        resta(num,num1);
        break;
    case 3:
        multiplicacion(num,num1);
        break;
    case 4:
        division(num,num1);
        break;
    default:
        alert('EL NÚMERO INGRESADO NO ES VÁLIDO');
        break;
}
