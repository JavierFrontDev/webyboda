const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); 
        }
    });
}, {
    // Dispara la animación cuando el elemento está 100px FUERA de la parte inferior del viewport.
    rootMargin: '0px 0px -100px 0px', 
    threshold: 0 // Si usas rootMargin negativo, puedes usar un threshold de 0.
});

const targets = document.querySelectorAll('.nuestra-historia, .text-ceremonia, .text-ceremonia-2, .ceremonia-flex');
targets.forEach(target => observer.observe(target));