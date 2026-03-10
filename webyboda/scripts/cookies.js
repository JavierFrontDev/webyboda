window.addEventListener("load", function () {
  window.cookieconsent.initialise({
    palette: {
      popup: {
        background: "#e1aa69"
      },
      button: {
        background: "#ffffff",
        text: "#e1aa69"
      }
    },
    theme: "classic",
    position: "bottom",
    content: {
      message:
        "Usamos cookies para mejorar tu experiencia de navegación. Puedes consultar nuestra política de cookies para más información.",
      dismiss: "Aceptar",
      link: "Más información",
      href: "/politica-cookies.html"
    }
  });
});
