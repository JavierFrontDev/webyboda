    document.addEventListener('DOMContentLoaded', () => {
        const carousel = document.getElementById('testimonialsCarousel');
        const indicatorsContainer = document.getElementById('carouselIndicators');
        const cards = carousel.querySelectorAll('.testimonial-card');
        const indicators = indicatorsContainer.querySelectorAll('.indicator');
        let currentSlide = 0;
        
        // --- VARIABLES DE AUTO-PLAY Y SWIPE ---
        let autoPlayInterval;
        const intervalTime = 7000; // 10 segundos
        const mobileBreakpoint = 992; // Punto de quiebre para vista simple (1 tarjeta)
        
        let touchStartX = 0;
        let touchEndX = 0;
        const minSwipeDistance = 50; // Mínima distancia para considerar swipe
        // ------------------------------------
        
        // Función para avanzar al siguiente slide (usada por auto-play)
        function nextSlide() {
            currentSlide = (currentSlide + 1) % cards.length;
            updateCarousel();
        }

        // Detiene el auto-play
        function pauseAutoPlay() {
            clearInterval(autoPlayInterval);
        }
        
        // Inicia/Reinicia el auto-play (solo en vista móvil)
        function startAutoPlay() {
            clearInterval(autoPlayInterval);
            if (window.innerWidth <= mobileBreakpoint) { 
                autoPlayInterval = setInterval(nextSlide, intervalTime);
            }
        }
        
        // Función principal para actualizar la posición y los indicadores
        function updateCarousel() {
            const isSingleView = window.innerWidth <= mobileBreakpoint; 
            const cardMoveUnit = 100 / cards.length; // Porcentaje de movimiento (33.333% para 3 tarjetas)

            if (isSingleView) {
                // MODO MÓVIL (VISTA SIMPLE):
                
                // 1. Establece el ancho total del carrusel para que contenga todas las tarjetas (ej: 300% para 3 tarjetas)
                carousel.style.width = `${cards.length * 100}%`; 
                carousel.style.flexWrap = 'nowrap';
                
                // 2. Ajusta el ancho de cada tarjeta para que ocupe 1/N del ancho total (es decir, 100% del viewport)
                cards.forEach(card => {
                    // Si el carrusel es 300% y hay 3 tarjetas, cada tarjeta necesita 33.333% para ocupar el 100% del viewport
                    card.style.width = `calc(${cardMoveUnit}% - 20px)`; // Usamos calc() para respetar los 10px de margen a cada lado (20px total)
                });
                
                // 3. Traslación: Mueve por la unidad de movimiento correcta
                const translationPercentage = currentSlide * cardMoveUnit;
                carousel.style.transform = `translateX(-${translationPercentage}%)`;
                
                indicatorsContainer.style.display = 'block'; 

            } else {
                // MODO ESCRITORIO (VISTA MÚLTIPLE):
                
                // 1. Resetea el ancho del carrusel y las tarjetas para que el CSS de escritorio tome el control
                carousel.style.width = '100%'; 
                cards.forEach(card => {
                    card.style.width = ''; // Deja que el CSS normal defina el ancho (calc(33.333% - 20px))
                });
                
                carousel.style.transform = `translateX(0)`; 
                carousel.style.flexWrap = 'wrap'; 
                indicatorsContainer.style.display = 'none'; 
            }
            
            // Actualiza los indicadores
            indicators.forEach(ind => ind.classList.remove('active'));
            if (indicators[currentSlide]) {
                indicators[currentSlide].classList.add('active');
            }
        }
        
        // Manejar clic en los indicadores
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlide = index;
                pauseAutoPlay(); 
                updateCarousel();
                startAutoPlay();
            });
        });
        
        // --- Lógica de Swipe para Móviles ---
        carousel.addEventListener('touchstart', (e) => {
            if (window.innerWidth > mobileBreakpoint) return; 
            touchStartX = e.touches[0].clientX;
            pauseAutoPlay();
        });

        carousel.addEventListener('touchmove', (e) => {
            if (window.innerWidth > mobileBreakpoint) return; 
            touchEndX = e.touches[0].clientX;
        });

        carousel.addEventListener('touchend', () => {
            if (window.innerWidth > mobileBreakpoint) return; 
            
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) >= minSwipeDistance) {
                if (diff > 0) {
                    // Swipe hacia la izquierda -> Siguiente slide
                    currentSlide = (currentSlide + 1) % cards.length;
                } else {
                    // Swipe hacia la derecha -> Slide anterior
                    currentSlide = (currentSlide - 1 + cards.length) % cards.length; 
                }
                updateCarousel();
            }
            startAutoPlay();
        });
        // --- FIN: Lógica de Swipe para Móviles ---

        // Inicializar al cargar la página
        updateCarousel();
        startAutoPlay(); 
        
        // Ajustar al cambiar el tamaño de la ventana
        window.addEventListener('resize', () => {
            updateCarousel();
            startAutoPlay(); 
        });
    });
