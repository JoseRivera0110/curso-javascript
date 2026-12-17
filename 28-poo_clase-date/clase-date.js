const fechaactual = new Date();

document.write('LA FECHA ACTUAL ES: ', fechaactual);
document.write('<br>');
document.write('<br>');
document.write('EL DIA DE HOY ES: ', fechaactual.getDate());
document.write('<br>');
document.write('EL MES ES: ', fechaactual.getMonth()+1);
document.write('<br>');
document.write('EL AÑO ES: ', fechaactual.getFullYear());
document.write('<br>');

document.write('<br>');
document.write('<br>');
document.write('LA HORA ACTUAL ES: ', fechaactual.getHours(), ':', fechaactual.getMinutes(), ':', fechaactual.getSeconds());



