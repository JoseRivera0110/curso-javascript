let salir

document.write('PRACTICA DONDE SE MUESTRE LA CANTIDAD DE VECES QUE SE DIGITA NO Y TAMBIEN CUANDO SE DIGITA UN CARACTER DIFERENTE A NO/SI')
document.write('<br>');
do {
    salir = prompt('INDIQUE SI DESEA SALIR DEL ALGORITMO\n'+                       'CON UN "SI" O "NO"');
    salir = salir.toLowerCase();
    if (salir == 'no') {
       document.write('- SE DIGITO UN NO');
       document.write('<br>');
    } else {
       document.write('- CARACTER NO VALIDO');
       document.write('<br>');
    }
} while (salir != 'si');
    document.write('<br>');
    document.write('INGRESO SI Y SALIO DEL ALGORITMO CORRECTAMENTE');

   
document.write('<br>');
document.write('<br>');
document.write('PRACTICA DONDE SE VALIDA UN USUARIO Y UNA CONTRASEÑA CON DO-WHILE');
document.write('<br>');
document.write('<br>');

user = prompt('INGRESE UN USUARIO..');
pass = prompt('INGRESE UNA CONTRASEÑA..');

do {
   user1 = prompt('INGRESE OTRA VEZ EL USUARIO..');
   pass1 = prompt('INGRESE OTRA VEZ LA CONTRASEÑA..');
   if (user == user1 && pass == pass1) {
      valid = 1;
   } else {
      valid = 0;
   }
} while (valid == 0);

document.write('BIENVENIDO');

