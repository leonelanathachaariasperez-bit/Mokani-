
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formulario");

  if (!formulario) {
    return;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const respuesta = document.getElementById("respuesta");

    respuesta.textContent =
      "¡Gracias por escribir a Mokani! Este formulario es de demostración y todavía no envía correos.";

    formulario.reset();
  });
});
