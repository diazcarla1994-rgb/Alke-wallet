// Nos aseguramos de que todo el HTML esté cargado antes de ejecutar JS
$(document).ready(function() {
    
    // Escuchamos cuando el usuario envíe (submit) el formulario de login
    $('#loginForm').on('submit', function(event) {
        // Evitamos que la página se recargue automáticamente (comportamiento por defecto)
        event.preventDefault();

        // Obtenemos los valores que el usuario escribió en los inputs
        let email = $('#email').val();
        let password = $('#password').val();

        // Simulación de credenciales (Como Senior, luego cambiaremos esto por una API real)
        let correoValido = "usuario@alke.com";
        let contrasenaValida = "123456";

        // Validamos si los datos son correctos
        if (email === correoValido && password === contrasenaValida) {
            alert("¡Inicio de sesión exitoso! Redirigiendo...");
            // Viajamos a la pantalla del Dashboard
            window.location.href = "dashboard.html";
        } else {
            alert("Credenciales incorrectas. Intenta con: usuario@alke.com y 123456");
        }
    });

});