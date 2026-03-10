const checkbox = document.getElementById('acompananteCheckbox');
const campos = document.getElementById('acompananteCampos');

checkbox.addEventListener('change', () => {
  campos.style.display = checkbox.checked ? 'block' : 'none';
});

//Implementación Google Sheet para tablas de confirmaciones

const formulario = document.querySelector('form');
const mensaje = document.getElementById('mensajeConfirmacion');
const camposAcompanante = document.getElementById('acompananteCampos');
const checkboxAcompanante = document.getElementById('acompananteCheckbox');

checkboxAcompanante.addEventListener('change', () => {
  camposAcompanante.style.display = checkboxAcompanante.checked ? 'block' : 'none';
});

formulario.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(formulario);

  const datos = {
    nombre: formData.get('nombre'),
    apellidos: formData.get('apellido'),
    email: formData.get('email'),
    asistencia: formData.get('asistencia'),
    transporte: formData.getAll('transporte'),
    alergias: formData.get('alergias'),
    acompananteNombre: formData.get('nombre_acompanante') || '',
    acompananteApellidos: formData.get('apellido_acompanante') || ''
  };

  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycbyGKV1yG7s-oT0Wy1nYdMScSf9c-_rWODJUHlF4vK2d_X7HKAtk8VZIKc7ZhdrqOAao3Q/exec', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });

    if (response.ok) {
      formulario.style.display = 'none';
      mensaje.classList.add('visible'); // <-- aquí usamos la clase visible para el efecto fade-in
    } else {
      alert('Hubo un error al enviar el formulario. Inténtalo de nuevo.');
    }
  } catch (error) {
    console.error('Error en el envío:', error);
    alert('Error de conexión. Intenta más tarde.');
  }
});