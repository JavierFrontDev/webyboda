const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const navbar = document.querySelector('.navbar');

// 1. Seleccionamos TODOS los enlaces (escritorio y móvil)
const navLinks = document.querySelectorAll('.ul_link a, .mobile-links a, .logo a');

// Función para abrir/cerrar el menú móvil
if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
}

// Control del scroll para el fondo del navbar (Efecto transparente/sólido)
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// LOGICA DE ENLACES INTELIGENTE
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');

        // CASO A: Es un enlace de anclaje interno (ej: #historia)
        if (href.startsWith('#')) {
            const targetSection = document.querySelector(href);
            
            if (targetSection) {
                e.preventDefault(); // Solo prevenimos si la sección existe aquí
                
                // Cerramos menú móvil si estuviera abierto
                menuToggle?.classList.remove('active');
                mobileMenu?.classList.remove('active');

                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        } 
        // CASO B: Es un enlace a otra página (ej: ./confirmacion.html o ./index.html)
        else {
            // No hacemos e.preventDefault(). Dejamos que el navegador navegue.
            // Solo nos aseguramos de cerrar el menú en móviles antes de irnos
            menuToggle?.classList.remove('active');
            mobileMenu?.classList.remove('active');
        }
    });
});