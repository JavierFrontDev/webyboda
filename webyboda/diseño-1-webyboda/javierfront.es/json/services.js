// Crear una instancia de IntersectionObserver
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible'); // Añadir la clase cuando el div entra en la vista
            observer.unobserve(entry.target); // Deja de observar el elemento una vez se ha activado
        }
    });
}, { threshold: 0.5 }); // Activar cuando el 50% del elemento esté visible en la pantalla

// Observar todos los elementos con la clase .service
const services = document.querySelectorAll('.service');
services.forEach(service => {
    observer.observe(service);
});
