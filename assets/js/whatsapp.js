/* ============================================
   CALIXPRESS - Integración WhatsApp
   ============================================ */

const WHATSAPP_NUMBER = "573118859900";
const PHONE_NUMBER = "+573118859900";

// Crear mensaje genérico general
function createWhatsAppMessage(serviceType = "", details = "") {
  let msg = `¡Hola Calixpress! Me interesa conocer más sobre sus servicios.`;

  if (serviceType) {
    const serviceNames = {
      "grua-motos": "Grúa para Motos",
      "transporte-mascotas": "Transporte de Mascotas",
      acarreos: "Acarreos y Mudanzas",
    };
    msg = `Necesito ${serviceNames[serviceType] || "un servicio"}.`;
  }

  if (details) {
    msg += ` ${details}`;
  }

  return encodeURIComponent(msg);
}

// Link directo a WhatsApp
function getWhatsAppLink(message = "") {
  const text = message || "Hola, quiero solicitar un servicio";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// Link directo de llamada
function getPhoneLink() {
  return `tel:${PHONE_NUMBER}`;
}

// Inicializar botones flotantes
document.addEventListener("DOMContentLoaded", function () {
  const whatsappButton = document.querySelector(".whatsapp-float");
  const callButton = document.querySelector(".call-float");

  if (whatsappButton) {
    whatsappButton.setAttribute("href", getWhatsAppLink());
    whatsappButton.setAttribute("target", "_blank");
  }

  if (callButton) {
    callButton.setAttribute("href", getPhoneLink());
  }
});
