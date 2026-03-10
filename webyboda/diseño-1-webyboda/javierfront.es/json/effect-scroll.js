document.addEventListener("DOMContentLoaded", () => {
    const projects = document.querySelectorAll(".flex-img-text");
    const aboutMe = document.querySelector(".flex-aboutMe");

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1
    });

    projects.forEach((project) => observer.observe(project));
    observer.observe(aboutMe);
});
