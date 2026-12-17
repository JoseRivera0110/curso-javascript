class f_garcia{
    // PROPIEDADES
    apellido1 = 'RIVERA';
    apellido = 'GARCIA';
    pais = 'VENEZUELA';
    estado = 'TÁCHIRA';

    //METODOS

    trabajar(){
        return 'TRABAJA EN EL LICEO SUCRE';
    }

}

const jose = new f_garcia();
const lucy = new f_garcia();

document.write('DEFINIENDO OBJETOS Y CLASES');
document.write('<br>');
document.write('<br>');
document.write('NOMBRE: JOSE '+ jose.apellido1);
document.write('<br>');
document.write('PAIS: '+ jose.pais);
document.write('<br>');
document.write('ESTADO: '+ jose.estado);
document.write('<br>');
document.write('<br>');
document.write('NOMBRE: LUCY '+ lucy.apellido);
document.write('<br>');
document.write('PAIS: '+ lucy.pais);
document.write('<br>');
document.write('ESTADO: '+ lucy.estado);
document.write('<br>');
document.write('TRABAJO: '+ lucy.trabajar());