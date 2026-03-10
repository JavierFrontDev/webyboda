document.addEventListener('DOMContentLoaded', () => {
    // ⚠️ Importante: Esta URL debe ser la de tu Google Apps Script ya configurado para enviar emails.
    const URL_DEL_APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbyQZF1LLlWyvkwdwRie1sdwbiErjsrYvYpLtnUseab17ytehpGGYnTlpPSRnhI9EcK_/exec'; 

    const form = document.getElementById('contactoForm');
    const submitButton = document.getElementById('submit-contacto-btn'); 
    const loadingSpinner = document.getElementById('loading-contacto'); 
    const confirmMessage = document.getElementById('mensaje-confirmacion-contacto');
    const errorMessage = document.getElementById('mensaje-error-contacto');

    if (!form) return; 

    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // Ocultar mensajes previos
        confirmMessage.style.display = 'none';
        errorMessage.style.display = 'none';

        // Mostrar estado de carga
        if (submitButton) submitButton.style.display = 'none';
        if (loadingSpinner) loadingSpinner.style.display = 'block'; 

        const formData = new FormData(form);
        const formBody = new URLSearchParams();
        
        // La validación de campos obligatorios ya la hace el HTML (required),
        // pero podemos añadir una comprobación simple aquí si es necesario.
        if (!formData.get('nombre') || !formData.get('email') || !formData.get('mensaje')) {
             alert('Por favor, rellena los campos obligatorios (Nombre, Email y Mensaje).');
             if (submitButton) submitButton.style.display = 'block';
             if (loadingSpinner) loadingSpinner.style.display = 'none';
             return; 
        }

        // Crear el cuerpo de la petición con los datos del formulario
        for (const [key, value] of formData.entries()) {
            formBody.append(key, value);
        }
        
        // Añadir una etiqueta para diferenciar los envíos de contacto en el script de Google (opcional)
        formBody.append('tipo_formulario', 'contacto'); 
        
      
        fetch(URL_DEL_APPS_SCRIPT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formBody.toString()
        })
        .then(response => {
            
            if (loadingSpinner) loadingSpinner.style.display = 'none';
            
            if (response.status === 200) {
                // Éxito
                form.reset(); // Limpiar el formulario
                if (confirmMessage) confirmMessage.style.display = 'block'; 
                if (submitButton) submitButton.style.display = 'block'; // Mostrar botón de nuevo
            } else {
                throw new Error('El script devolvió un código inesperado: ' + response.status);
            }
        })
        .catch(error => {
            
            console.error('Error en el envío:', error);
            
            if (loadingSpinner) loadingSpinner.style.display = 'none'; 
            if (submitButton) submitButton.style.display = 'block'; 
            
            // Mostrar mensaje de error
            if (errorMessage) errorMessage.style.display = 'block';
            alert('Hubo un error al enviar el mensaje. Por favor, revisa la consola para más detalles.');
        });
    });
});