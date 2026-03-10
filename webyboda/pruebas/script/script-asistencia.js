document.addEventListener('DOMContentLoaded', () => {
    const URL_DEL_APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbyQZF1LLlWyvkwdwRie1sdwbiErjsrYvYpLtnUseab17ytehpGGYnTlpPSRnhI9EcK_/exec'; 

    
    const form = document.getElementById('bodaForm');
    const submitButton = document.getElementById('submit-btn'); 
    const loadingSpinner = document.getElementById('loading-spinner'); 
    const confirmMessage = document.getElementById('mensajeConfirmacion');
    
    // Función para mostrar/ocultar el resto del formulario
    function toggleFormulario(show) {
        // Seleccionamos todos los elementos del formulario
        const allFormElements = form.querySelectorAll('label, input, select, textarea, .llevoAcompañante, .transporteUtilizaras, #ninosSection, #alergiaSection, #cancionSection, p, #submit-btn, .nombreLabel');
        
        allFormElements.forEach(el => {
            // Usamos dataset para guardar el estilo original si aún no lo tiene.
            if (!el.getAttribute('data-original-display')) {
                el.setAttribute('data-original-display', window.getComputedStyle(el).display);
            }
            
            el.style.display = show ? el.getAttribute('data-original-display') : 'none';
        });
        
        submitButton.style.display = show ? 'block' : 'none';
        const formTitle = form.querySelector('h2');
        if(formTitle) formTitle.style.display = 'block';
    }

    
    const radiosAsistencia = document.querySelectorAll('input[name="asistencia"]');
    const acompananteCheckbox = document.getElementById("acompananteCheckbox");
    const camposAcompanante = document.getElementById("acompananteCampos");
    
    
    const camposExtra = document.querySelectorAll(
        '.llevoAcompañante, #acompananteCampos, .transporteUtilizaras, #alergiaSection, #cancionSection, #ninosSection' 
    );


    function toggleCamposExtras(asistenciaValue) {
        const displayStyle = (asistenciaValue === "si") ? "block" : "none";
        
        camposExtra.forEach(el => {
            if (el) el.style.display = displayStyle;
        });
        
  
        if (asistenciaValue === "si" && camposAcompanante && acompananteCheckbox && !acompananteCheckbox.checked) {
             camposAcompanante.style.display = 'none';
        }
    }


    const radioSiInicial = document.querySelector('input[name="asistencia"][value="si"]');
    const initialAssistance = radioSiInicial && radioSiInicial.checked ? "si" : "no";

    
    if (form) {
        // Mostrar el formulario al cargar
        toggleFormulario(true);
        toggleCamposExtras(initialAssistance);
    }
    
    
    radiosAsistencia.forEach(radio => {
        radio.addEventListener("change", function() {
            // Activamos la lógica de campos extra directamente
            toggleCamposExtras(this.value);
        });
    });

    if (acompananteCheckbox && camposAcompanante) {
        acompananteCheckbox.addEventListener("change", function() {
            camposAcompanante.style.display = this.checked ? "block" : "none";
        });
    }

    
    if (!form || !submitButton) return; 

    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        const formData = new FormData(form);
        const formBody = new URLSearchParams();
        
        const asistencia = formData.get('asistencia');
        const nombre = formData.get('nombre');
        const email = formData.get('email');
        const transporte = formData.get('transporte');
        const isAcompananteChecked = acompananteCheckbox && acompananteCheckbox.checked;

        if (!nombre || !email || !asistencia || (asistencia === 'si' && !transporte)) {
            alert('Por favor, revisa que los campos obligatorios (Nombre, Email y Transporte) estén rellenos.');
            return; 
        }
        if (isAcompananteChecked && (!formData.get('nombre_acompanante') || !formData.get('apellido_acompanante'))) {
            alert('Por favor, rellena el Nombre y Apellido de tu acompañante.');
            return;
        }

        if (submitButton) submitButton.classList.add('hidden');
        if (loadingSpinner) loadingSpinner.classList.add('visible'); 
        if (confirmMessage) confirmMessage.classList.remove('visible'); 

       
        for (const [key, value] of formData.entries()) {
            formBody.append(key, value);
        }
        
        if (asistencia === 'no') {
            formBody.set('nombre_acompanante', '');
            formBody.set('apellido_acompanante', '');
            formBody.set('transporte', '');
            formBody.set('alergia', '');
            formBody.set('cancion', '');
            formBody.set('ninos', '0'); 
            formBody.delete('acompananteCheckbox');
        } else if (!isAcompananteChecked) {
            formBody.set('nombre_acompanante', '');
            formBody.set('apellido_acompanante', '');
        }

      
        fetch(URL_DEL_APPS_SCRIPT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formBody.toString()
        })
        .then(response => {
            
            if (loadingSpinner) loadingSpinner.classList.remove('visible');
            
            if (response.status === 200) {
                
                form.style.display = 'none'; 
                if (confirmMessage) confirmMessage.classList.add('visible'); 
            } else {
                throw new Error('El script devolvió un código inesperado: ' + response.status);
            }
        })
        .catch(error => {
            
            console.error('Error en el envío:', error);
            
            if (loadingSpinner) loadingSpinner.classList.remove('visible'); 
            
            form.style.display = 'block';
            if (submitButton) submitButton.classList.remove('hidden'); 
            
            alert('Hubo un error al confirmar la asistencia. Por favor, inténtalo de nuevo, si el error persiste contáctanos: 691015229 - 666935459');
        });
    });
});