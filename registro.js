document.getElementById('registroForm').addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const email = document.getElementById('email').value.trim();
    const fechaNac = document.getElementById('fechaNacimiento').value;
    const pass1 = document.getElementById('pass1').value;
    const pass2 = document.getElementById('pass2').value;
    const errorDiv = document.getElementById('mensajeError');
    
    errorDiv.innerHTML = ""; 


    if (!nombre || !apellido || !email || !fechaNac || !pass1 || !pass2) {
        errorDiv.innerHTML = "Todos los campos son obligatorios.";
        return;
    }

    
    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!regexLetras.test(nombre) || nombre.length <= 3 || !regexLetras.test(apellido) || apellido.length <= 3) {
        errorDiv.innerHTML = "Nombre y Apellido deben tener solo letras y más de 3 caracteres.";
        return;
    }

    
    if (!email.endsWith('@ucasal.edu.ar')) {
        errorDiv.innerHTML = "Debe usar un correo institucional (@ucasal.edu.ar).";
        return;
    }

    
    const hoy = new Date();
    const fechaNacDate = new Date(fechaNac);
    let edad = hoy.getFullYear() - fechaNacDate.getFullYear();
    const mes = hoy.getMonth() - fechaNacDate.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacDate.getDate())) {
        edad--;
    }

    if (edad < 18 || edad > 40) {
        errorDiv.innerHTML = "Debes tener entre 18 y 40 años.";
        return;
    }

    
    if (pass1 !== pass2) {
        errorDiv.innerHTML = "Las contraseñas deben coincidir.";
        return;
    }

    
    alert("¡Registro exitoso!");
    this.reset();
});