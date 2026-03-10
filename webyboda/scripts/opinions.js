    document.addEventListener('DOMContentLoaded', () => {
        const carousel = document.getElementById('testimonialsCarousel');
        const indicatorsContainer = document.getElementById('carouselIndicators');
        const cards = carousel.querySelectorAll('.testimonial-card');
        const indicators = indicatorsContainer.querySelectorAll('.indicator');
        let currentSlide = 0;
        
       
        let autoPlayInterval;
        const intervalTime = 10000;
        const mobileBreakpoint = 992;
        
        let touchStartX = 0;
        let touchEndX = 0;
        const minSwipeDistance = 50;

        function nextSlide() {
            currentSlide = (currentSlide + 1) % cards.length;
            updateCarousel();
        }

        function pauseAutoPlay() {
            clearInterval(autoPlayInterval);
        }
  
        function startAutoPlay() {
            clearInterval(autoPlayInterval);
            if (window.innerWidth <= mobileBreakpoint) { 
                autoPlayInterval = setInterval(nextSlide, intervalTime);
            }
        }
        
      
        function updateCarousel() {
            const isSingleView = window.innerWidth <= mobileBreakpoint; 
            const cardMoveUnit = 100 / cards.length; 

            if (isSingleView) {

                carousel.style.width = `${cards.length * 100}%`; 
                carousel.style.flexWrap = 'nowrap';
                
                cards.forEach(card => {
                   
                    card.style.width = `calc(${cardMoveUnit}% - 20px)`;
                });
                
               
                const translationPercentage = currentSlide * cardMoveUnit;
                carousel.style.transform = `translateX(-${translationPercentage}%)`;
                
                indicatorsContainer.style.display = 'block'; 

            } else {

                carousel.style.width = '100%'; 
                cards.forEach(card => {
                    card.style.width = '';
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

                    currentSlide = (currentSlide + 1) % cards.length;
                } else {

                    currentSlide = (currentSlide - 1 + cards.length) % cards.length; 
                }
                updateCarousel();
            }
            startAutoPlay();
        });

        updateCarousel();
        startAutoPlay(); 
        
        window.addEventListener('resize', () => {
            updateCarousel();
            startAutoPlay(); 
        });
    });
