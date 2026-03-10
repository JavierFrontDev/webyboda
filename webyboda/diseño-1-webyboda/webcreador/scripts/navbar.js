document.addEventListener('DOMContentLoaded', () => {
    // ... Tu script de carrusel existente aquí ...

    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebarMenu');
    const sidebarLinks = sidebar.querySelectorAll('a');

    // Función para abrir y cerrar el menú
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        sidebar.classList.toggle('open');
    });

    // Función para cerrar el menú al hacer clic en un enlace
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            sidebar.classList.remove('open');
        });
    });

    // También cierras la funcionalidad del carrusel si está al final del body:
    // Cierra la llave del 'document.addEventListener' si has copiado el nuevo código arriba.
});