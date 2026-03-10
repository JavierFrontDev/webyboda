document.addEventListener("DOMContentLoaded", function () {
    const menuIcon = document.getElementById("menu-icon");
    const navbar = document.querySelector(".navbar");
    const menuLinks = document.querySelectorAll(".ul_link a");

    if (menuIcon) {
        menuIcon.addEventListener("click", function () {
            navbar.classList.toggle("active");
            menuIcon.classList.toggle("active");
        });

        menuLinks.forEach(link => {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
                menuIcon.classList.remove("active");
            });
        });
    }

    // Función para actualizar el color de fondo del menú desplegable
    function updateMenuBackground() {
        const ulLinks = document.querySelector('.ul_link');
        if (navbar.classList.contains("navbar-scrolled")) {
            ulLinks.style.backgroundColor = "rgba(180, 166, 153, 0.8)";
        } else {
            ulLinks.style.backgroundColor = "#ffffff";
        }
    }

    // Detectar scroll y aplicar clase al navbar
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }
        updateMenuBackground();
    });

    // Hamburguesa
    const hamburger = document.querySelector('.hamburger');
    const ulLinks = document.querySelector('.ul_link');
    const links = document.querySelectorAll('.ul_link a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            ulLinks.classList.toggle('active');
            updateMenuBackground(); 
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                ulLinks.classList.remove('active');
            });
        });
    }
});
