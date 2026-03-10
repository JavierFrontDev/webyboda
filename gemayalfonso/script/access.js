document.addEventListener("DOMContentLoaded", () => {

  const correctPassword = "040726";
  const maxAttempts = 3;

  const gate = document.getElementById("accessGate");
  const box = document.querySelector(".access-box");
  const input = document.getElementById("accessInput");
  const button = document.getElementById("accessBtn");
  const error = document.getElementById("accessError");

  let attempts = 0;

  document.body.classList.add("locked");

  function unlock() {
    gate.style.opacity = "0";
    gate.style.transition = "opacity 0.4s ease";

    setTimeout(() => {
      gate.style.display = "none";
      document.body.classList.remove("locked");
    }, 400);
  }

  function shakeBox() {
    box.classList.add("shake");
    setTimeout(() => box.classList.remove("shake"), 400);
  }

  function checkPassword() {

    if (input.value === correctPassword) {
      unlock();
      return;
    }

    attempts++;
    shakeBox();

    if (attempts < maxAttempts) {
      error.textContent = `${attempts} de 3 fallos`;
      input.value = "";
    } else {

      error.innerHTML = `
        3 de 3 fallos <br><br>
        ⚠️ Se ha enviado aviso automático al desarrollador web.
      `;

      input.disabled = true;
      button.disabled = true;

      setTimeout(() => {
        attempts = 0;
        input.disabled = false;
        button.disabled = false;
        error.textContent = "";
      }, 120000);
    }
  }

  button.addEventListener("click", checkPassword);

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      checkPassword();
    }
  });

});