let nombre, edad;
nombre = prompt('INGRESE SU NOMBRE');
edad = prompt('INGRESE SU EDAD');
edad = parseInt(edad);
if (edad >= 18) {
    document.write('BIENVENIDO, ', nombre.toUpperCase());
}else{
    if (edad < 18){
        document.write('NO SE PERMITEN MENORES DE EDAD'); 
    }else{
        document.write('NO HAS INGRESADO NINGÚN DATO'); 
    }
   
}



