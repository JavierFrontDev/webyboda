document.addEventListener('DOMContentLoaded', () => {
    const URL_DEL_APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbwsm0ul327cf3IViJ_cbIQ_gJJBOM8pSDFV1FnWtLQyRsW9iZLx-I-DmcBgVMjpAHdT/exec'; // <--- ASEGÚRATE DE ACTUALIZARLA

    const form = document.getElementById('bodaForm');
    const submitButton = document.getElementById('submit-btn'); 
    const loadingSpinner = document.getElementById('loading-spinner'); 
    const confirmMessage = document.getElementById('mensajeConfirmacion');

    if (!form) return;

    // Lógica de visibilidad (Checkbox y Radios)
    const toggleFields = () => {
        const asistira = form.querySelector('input[name="asistencia"]:checked')?.value === 'si';
        const conAcompanante = document.getElementById('acompananteCheckbox').checked;

        // Mostrar/Ocultar secciones generales
        document.querySelectorAll('.llevoAcompañante, .transporteUtilizaras, #ninosSection, #alergiaSection, #cancionSection')
                .forEach(el => el.style.display = asistira ? 'block' : 'none');

        // Mostrar/Ocultar nombres de acompañante
        const camposAcompa = document.getElementById('acompananteCampos');
        if (camposAcompa) camposAcompa.style.display = (asistira && conAcompanante) ? 'block' : 'none';
    };

    form.addEventListener('change', toggleFields);
    toggleFields(); // Ejecución inicial

    // ENVÍO
    form.onsubmit = function(e) {
        e.preventDefault();

        if(submitButton) submitButton.style.display = 'none';
        if(loadingSpinner) {
            loadingSpinner.style.display = 'block';
            loadingSpinner.classList.remove('hidden');
        }

        // Convertir FormData a parámetros de URL (Clave para que Google Sheet no salga vacío)
        const data = new URLSearchParams(new FormData(form));

        fetch(URL_DEL_APPS_SCRIPT, {
            method: 'POST',
            mode: 'no-cors',
            body: data.toString(),
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
        })
        .then(() => {
            setTimeout(() => {
                if(loadingSpinner) loadingSpinner.style.display = 'none';
                form.style.display = 'none';
                if(confirmMessage) {
                    confirmMessage.style.display = 'block';
                    confirmMessage.classList.add('visible');
                    confirmMessage.scrollIntoView({ behavior: 'smooth' });
                }
            }, 1200);
        })
        .catch(err => {
            console.error(err);
            alert("Error de conexión.");
            if(submitButton) submitButton.style.display = 'block';
            if(loadingSpinner) loadingSpinner.style.display = 'none';
        });
    };
});