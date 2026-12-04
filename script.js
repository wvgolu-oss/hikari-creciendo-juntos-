const WHATSAPP_NUMBER = "573103679744";

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const message = [
      "Hola, quiero agendar una clase de cortesía en Hikari.",
      `Nombre: ${formData.get("nombre")}`,
      `Edad o categoría: ${formData.get("edad")}`,
      `Teléfono o WhatsApp: ${formData.get("telefono")}`,
      `Horario preferido: ${formData.get("horario")}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = new Date().getFullYear();
