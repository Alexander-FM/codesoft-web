$(document).ready(function () {

    // 1. Lógica del menú móvil (Hamburguesa)
    $('#mobile-menu').on('click', function () {
        $('.nav-menu').toggleClass('active');

        // Efecto visual opcional en las barras del botón hamburguesa
        $(this).find('span').toggleClass('active');
    });

    // 2. Cerrar el menú desplegable automáticamente al hacer clic en un enlace de navegación
    $('.nav-item a').on('click', function () {
        $('.nav-menu').removeClass('active');
        $('#mobile-menu find span').removeClass('active');
    });

    // --- LÓGICA DEL MODO OSCURO ---
    const themeBtn = $('#theme-toggle');
    
    // Revisar si el usuario ya tenía guardado el modo oscuro al cargar la página
    if (localStorage.getItem('theme') === 'dark') {
        $('body').addClass('dark-mode');
        themeBtn.text('☀️');
    }

    // Alternar el tema al hacer clic en el botón
    themeBtn.on('click', function() {
        $('body').toggleClass('dark-mode');
        
        // Comprobar si la clase dark-mode está activa
        if ($('body').hasClass('dark-mode')) {
            $(this).text('☀️'); // Cambiar a ícono de sol
            localStorage.setItem('theme', 'dark'); // Guardar preferencia
        } else {
            $(this).text('🌙'); // Cambiar a ícono de luna
            localStorage.setItem('theme', 'light'); // Guardar preferencia
        }
    });

    // 3. Manejo del envío del formulario de contacto mediante AJAX con Formspree
    $('#project-form').on('submit', function (event) {
        event.preventDefault(); // Previene la recarga de la página

        const form = $(this);
        const url = form.attr('action');
        const submitBtn = form.find('.submit-btn');
        const originalBtnText = submitBtn.text();

        // Cambiamos el texto del botón mientras se envía
        submitBtn.text('Enviando...').prop('disabled', true);

        // Envío asíncrono con jQuery AJAX
        $.ajax({
            type: "POST",
            url: url,
            data: form.serialize(),
            dataType: "json",
            success: function () {
                // Mensaje de éxito
                alert('¡Gracias por escribirnos! Hemos recibido tu mensaje y te contactaremos pronto.');
                form[0].reset(); // Limpia el formulario
            },
            error: function () {
                // Mensaje de error
                alert('Hubo un problema al enviar el mensaje. Por favor, intenta nuevamente.');
            },
            complete: function () {
                // Restauramos el botón a su estado original
                submitBtn.text(originalBtnText).prop('disabled', false);
            }
        });
    });
});