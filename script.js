
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formulario");
  const campoMensaje = document.getElementById("mensaje");

  // Detectar si viene un producto seleccionado desde promociones.html
  const parametros = new URLSearchParams(window.location.search);
  const productoElegido = parametros.get("producto");

  if (productoElegido && campoMensaje) {
    campoMensaje.value = `¡Hola Mokani! Me gustaría pedir: ${productoElegido}.`;
  }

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
