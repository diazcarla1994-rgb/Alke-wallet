$(document).ready(function() {

    // 1. BASE DE DATOS LOCAL (Si no existe un saldo guardado, lo creamos en $500.000)
    if (!localStorage.getItem('wallet_balance')) {
        localStorage.setItem('wallet_balance', '500000'); 
    }

    // 2. FUNCIÓN PARA MOSTRAR EL SALDO EN PANTALLA
    // Esta función va a buscar el ID '#userBalance' en el HTML y le meterá el valor de la memoria
    function actualizarSaldoPantalla() {
        if ($('#userBalance').length > 0) { // ¿Existe la tarjeta de saldo en esta página?
            let saldoGuardado = parseFloat(localStorage.getItem('wallet_balance'));
            
            // Lo transformamos a formato de dinero chileno (ej: $500.000)
            $('#userBalance').text('$' + saldoGuardado.toLocaleString('es-CL'));
        }
    }

    // Ejecutamos la función de inmediato al cargar la página
    actualizarSaldoPantalla();


    // 3. LÓGICA DEL LOGIN (login.html)
    $('#loginForm').on('submit', function(event) {
        event.preventDefault();
        let correoUsuario = $('#email').val();
        let contrasenaUsuario = $('#password').val();

        if (correoUsuario === "usuario@alke.com" && contrasenaUsuario === "123456") {
            window.location.href = "menu.html"; 
        } else {
            alert("Datos incorrectos. Prueba con: usuario@alke.com y 123456");
        }
    });

});
$(document).ready(function() {

    // 1. BASE DE DATOS LOCAL (Saldo inicial de la Wallet)
    if (!localStorage.getItem('wallet_balance')) {
        localStorage.setItem('wallet_balance', '500000'); 
    }

    // 2. FUNCIÓN PARA MOSTRAR EL SALDO ACTUALIZADO EN EL MENÚ
    function actualizarSaldoPantalla() {
        if ($('#userBalance').length > 0) {
            let saldoGuardado = parseFloat(localStorage.getItem('wallet_balance'));
            $('#userBalance').text('$' + saldoGuardado.toLocaleString('es-CL'));
        }
    }
    actualizarSaldoPantalla(); // Se ejecuta apenas carga la página


    // 3. LÓGICA DEL INICIO DE SESIÓN (login.html)
    $('#loginForm').on('submit', function(event) {
        event.preventDefault();
        let correoUsuario = $('#email').val();
        let contrasenaUsuario = $('#password').val();

        if (correoUsuario === "usuario@alke.com" && contrasenaUsuario === "123456") {
            window.location.href = "menu.html"; 
        } else {
            alert("Datos incorrectos. Prueba con: usuario@alke.com y 123456");
        }
    });


    // 4. LÓGICA DE DEPÓSITO (deposit.html) - ¡Aquí quedó acomodado abajo!
    $('#depositForm').on('submit', function(event) {
        event.preventDefault(); 

        let montoADepositar = parseFloat($('#depositAmount').val());

        if (isNaN(montoADepositar) || montoADepositar <= 0) {
            alert("Por favor, ingresa un monto válido mayor a 0.");
            return;
        }

        let saldoActual = parseFloat(localStorage.getItem('wallet_balance'));
        let nuevoSaldo = saldoActual + montoADepositar;

        localStorage.setItem('wallet_balance', nuevoSaldo);

        alert("¡Depósito realizado con éxito! Se han sumado $" + montoADepositar.toLocaleString('es-CL'));
        window.location.href = "menu.html"; // Nos devuelve al menú para ver el cambio
    });

}); // <-- ESTE ES EL CIERRE FINAL DEL ARCHIVO. ¡Todo debe ir antes de esto!
// 5. LÓGICA DE TRANSFERENCIA (sendmoney.html)
    $('#transferForm').on('submit', function(event) {
        event.preventDefault(); // Evitamos que la página se recargue

        let contacto = $('#contactSearch').val();
        let montoAEnviar = parseFloat($('#transferAmount').val());
        let saldoActual = parseFloat(localStorage.getItem('wallet_balance'));

        // Validación A: Que el monto sea válido
        if (isNaN(montoAEnviar) || montoAEnviar <= 0) {
            alert("Por favor, ingresa un monto válido mayor a 0.");
            return;
        }

        // Validación B: ¡Seguridad bancaria! No podemos enviar dinero que no tenemos
        if (montoAEnviar > saldoActual) {
            alert("❌ Saldo insuficiente. Tu saldo actual es de: $" + saldoActual.toLocaleString('es-CL'));
            return; // Detiene el código aquí para que no transfiera
        }

        // Paso C: Restar el dinero del saldo
        let nuevoSaldo = saldoActual - montoAEnviar;

        // Paso D: Guardar el nuevo saldo en la memoria
        localStorage.setItem('wallet_balance', nuevoSaldo);

        // Paso E: Avisar al usuario y mandarlo al menú
        alert("💸 ¡Transferencia Exitosa! Has enviado $" + montoAEnviar.toLocaleString('es-CL') + " a " + contacto);
        window.location.href = "menu.html";
    });
    // 6. EXTRA DE UX: Seleccionar contacto de la lista
    $('.list-group-item .badge').on('click', function() {
        // Obtenemos el texto del contacto limpiando el texto del botón
        let nombreContacto = $(this).parent().text().replace('Seleccionar', '').trim();
        
        // Lo pegamos en la caja de búsqueda
        $('#contactSearch').val(nombreContacto);
    });
