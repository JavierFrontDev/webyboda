const text = "¡Hola, bienvenido/a!";
const container = document.querySelector(".span-flex");

function animateText() {
    container.innerHTML = "";

    text.split("").forEach((char, index) => {
        let span = document.createElement("span");
        span.textContent = char;
        span.classList.add("letter");
        span.style.animationDelay = `${index * 0.1}s`;
        container.appendChild(span);
    });

    setTimeout(() => {
        container.innerHTML = ""; 
        setTimeout(animateText, 1000);
    }, text.length * 100 + 1000); 
}

animateText();