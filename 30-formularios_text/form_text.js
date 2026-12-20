function inicio(){
    let user = document.getElementById('user').value;
    let pass = document.getElementById('pass').value;
    if (user == '' || pass == '') {
        alert('ERROR: COMPLETE TODOS LOS CAMPOS');
    } else {
        alert('DATOS INGRESADOS CORRECTAMENTE, AHORA INICIE SESSIÓN');       
    }

}

function validar(){
    let user = document.getElementById('user').value;
    let pass = document.getElementById('pass').value;

    let user1 = document.getElementById('user1').value;
    let pass1 = document.getElementById('pass1').value; 
    if (user1 == '' || pass1 == '') {
        alert('ERROR: COMPLETE TODOS LOS CAMPOS');
    } else { 
    if (pass == pass1 && user == user1){
        alert('BIENVENIDO AL SISTEMA');
    } else{
        alert('ACCESO DENEGADO: INTENTE DE NUEVO');
    }   
    }  

}