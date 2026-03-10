    document.addEventListener('DOMContentLoaded', () => {
        // Tu script de carrusel existente aquí...
        // Tu script de menú hamburguesa existente aquí...

        // --- INICIO: Script de Scroll Suave Universal ---
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                // Previene el comportamiento de salto instantáneo del enlace
                e.preventDefault();

                // Obtiene el ID del destino (ej: #designs, #prices)
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                // Verifica si el elemento existe
                if (targetElement) {
                    // Cierra el menú lateral si está abierto (solo si aplica al enlace)
                    const sidebar = document.getElementById('sidebarMenu');
                    const menuToggle = document.getElementById('menuToggle');
                    if (sidebar && sidebar.classList.contains('open')) {
                        sidebar.classList.remove('open');
                        menuToggle.classList.remove('active');
                    }
                    
                    // Utiliza la función nativa de JavaScript para el scroll suave
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
        // --- FIN: Script de Scroll Suave Universal ---

        // El resto de tus scripts existentes (carrusel, menú toggle) deben cerrarse aquí
    });