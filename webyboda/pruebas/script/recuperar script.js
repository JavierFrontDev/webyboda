  document.getElementById("acompananteCheckbox").addEventListener("change", function() {
    const campos = document.getElementById("acompananteCampos");
    if (this.checked) {
      campos.style.display = "block";
    } else {
      campos.style.display = "none";
    }
  });

  const radiosAsistencia = document.querySelectorAll('input[name="asistencia"]');
  const camposExtra = document.querySelectorAll(
    '.nombreLabel, .llevoAcompañante, #acompananteCampos, .transporteUtilizaras'
  );

  radiosAsistencia.forEach(radio => {
    radio.addEventListener("change", function() {
      if (this.value === "no") {
        // Ocultar todos los campos extra si NO va a la boda
        camposExtra.forEach(el => el.style.display = "none");
      } else {
        // Mostrar todo otra vez si SÍ va a la boda
        camposExtra.forEach(el => el.style.display = "");
      }
    });
  });

// Mostrar / ocultar opciones según Sí o No
document.querySelectorAll('input[name="tieneAlergia"]').forEach(radio => {
  radio.addEventListener('change', function() {
    const opciones = document.getElementById('opcionesAlergia');
    if (this.value === "si") {
      opciones.style.display = "block";
    } else {
      opciones.style.display = "none";
      // Desmarcar cualquier intolerancia si eligen No
      document.querySelectorAll('input[name="alergias"]').forEach(opt => opt.checked = false);
    }
  });
});



// Script para enviar formulario y vaya a GOOGLE SHEETS

// [ ... Código de manejo de visibilidad (acompañante, asistencia) ... ]

// --- COMIENZA EL ENVÍO A GOOGLE SHEETS VIA APPS SCRIPT ---

// ⚠️ REEMPLAZA ESTE URL con el URL de tu Apps Script (Paso 1, punto 5)
const URL_DEL_APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbwmmDLAe1I16Mn2FBqUSoMJBmrkm_QDYO019oVif2lMtmrCtfovYbOk1rGLkRnr2sIZuA/exec'; 

document.getElementById('bodaForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Detiene el envío normal del formulario

    const form = this;
    const formData = new FormData(form);
    const formBody = new URLSearchParams();

    // Convertir FormData a URLSearchParams para el cuerpo de la solicitud (Fetch)
    for (const [key, value] of formData.entries()) {
        formBody.append(key, value);
    }
    
    // NOTA IMPORTANTE: Si un campo (como 'nombre_acompanante') no se ve en el HTML
    // porque se ocultó, su valor será una cadena vacía (''), lo cual es correcto.
    // El checkbox 'acompananteCheckbox' solo se enviará si está marcado ('on').
    
    // Si la asistencia es 'no', limpiamos campos opcionales que podrían haber quedado
    if (formBody.get('asistencia') === 'no') {
        formBody.set('nombre_acompanante', '');
        formBody.set('apellido_acompanante', '');
        formBody.set('transporte', '');
        formBody.set('alergia', '');
        formBody.set('cancion', '');
        formBody.delete('acompananteCheckbox'); // Lo borramos si dice NO va.
    }
    
    // Usar la API Fetch para enviar los datos en segundo plano (AJAX)
    fetch(URL_DEL_APPS_SCRIPT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formBody.toString() // Convierte URLSearchParams a string
    })
    .then(response => {
        // Asume que el script responde "OK" si todo fue bien
        if (response.status === 200) {
            // Mostrar el mensaje de confirmación
            form.style.display = 'none';
            document.getElementById('mensajeConfirmacion').style.display = 'block';
        } else {
            throw new Error('El script de Google devolvió un error: ' + response.status);
        }
    })
    .catch(error => {
        // En caso de error de red o de script
        console.error('Error al enviar la confirmación:', error);
        alert('Hubo un error al confirmar la asistencia. Por favor, asegúrate de que el Apps Script esté desplegado correctamente.');
        form.style.display = 'block';
        document.getElementById('mensajeConfirmacion').style.display = 'none';
    });
});
