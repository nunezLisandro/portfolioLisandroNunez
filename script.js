// Animación al hacer scroll
const secciones = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  secciones.forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });
});

// Botón de Mis Proyectos
const btnProyectos = document.getElementById("btnProyectos");
btnProyectos.addEventListener("click", () => {
  alert("Todavía no tengo proyectos subidos, pero pronto los vas a ver acá :)");
});

// Formulario de contacto
const formulario = document.getElementById("formContacto");
formulario.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(formulario);
  const response = await fetch("https://formsubmit.co/ajax/lisandronunez2017@gmail.com", {
    method: "POST",
    body: formData,
  });

  const result = await response.json();
  if (result.success) {
    alert("¡Mensaje enviado con éxito!");
    formulario.reset(); // Limpia el formulario
    window.scrollTo({ top: 0, behavior: "smooth" }); // Redirige al inicio
  } else {
    alert("Hubo un error al enviar el mensaje. Intenta nuevamente.");
  }
});

