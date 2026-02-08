/* ============================================
   CALIXPRESS - Script Principal
   ============================================ */

// ---- CONTADOR ANIMADO ----
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counters = document.querySelectorAll(".stat-number[data-target]");
      counters.forEach((counter) => {
        const target = parseInt(counter.dataset.target);
        animateCounter(counter, target);
      });
      observer.disconnect();
    }
  });
});

if (document.querySelector(".stats-container")) {
  observer.observe(document.querySelector(".stats-container"));
}

// ---- CARRUSEL DE TESTIMONIOS ----
let currentTestimonial = 0;
const testimonials = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

function showTestimonial(index) {
  testimonials.forEach((testimonial, i) => {
    testimonial.classList.remove("active");
    if (dots[i]) dots[i].classList.remove("active");
  });

  testimonials[index].classList.add("active");
  if (dots[index]) dots[index].classList.add("active");
  currentTestimonial = index;
}

function nextTestimonial() {
  if (testimonials.length > 0) {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }
}

if (testimonials.length > 0) {
  setInterval(nextTestimonial, 5000);
}

// ---- AUTO CARRUSEL PARA SECCION CONFIANZA (MOBILE) ----
function initTrustAutoCarousel() {
  const trustGrid = document.querySelector(".trust-grid");
  if (!trustGrid) return;

  const mq = window.matchMedia("(max-width: 768px)");
  let timerId = null;
  let paused = false;

  const getStep = () => {
    const firstCard = trustGrid.querySelector(".trust-card");
    if (!firstCard) return 0;
    const cardWidth = firstCard.getBoundingClientRect().width;
    const gapValue =
      parseFloat(getComputedStyle(trustGrid).columnGap) ||
      parseFloat(getComputedStyle(trustGrid).gap) ||
      16;
    return cardWidth + gapValue;
  };

  const tick = () => {
    if (paused || !mq.matches) return;
    const step = getStep();
    if (step <= 0) return;
    const maxScroll = trustGrid.scrollWidth - trustGrid.clientWidth;
    const next = trustGrid.scrollLeft + step;
    if (next >= maxScroll - 2) {
      trustGrid.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      trustGrid.scrollTo({ left: next, behavior: "smooth" });
    }
  };

  const start = () => {
    if (timerId || !mq.matches) return;
    timerId = setInterval(tick, 3500);
  };

  const stop = () => {
    if (!timerId) return;
    clearInterval(timerId);
    timerId = null;
  };

  const pause = () => {
    paused = true;
  };

  const resume = () => {
    paused = false;
  };

  trustGrid.addEventListener("mouseenter", pause);
  trustGrid.addEventListener("mouseleave", resume);
  trustGrid.addEventListener("touchstart", pause, { passive: true });
  trustGrid.addEventListener("touchend", resume);
  trustGrid.addEventListener("touchcancel", resume);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  mq.addEventListener("change", () => {
    stop();
    start();
  });

  start();
}

window.addEventListener("DOMContentLoaded", initTrustAutoCarousel);

// ---- MODAL Y FORMULARIO ----
const barriosPorMunicipio = {
  bucaramanga: [
    "El Rosal",
    "Colorados",
    "Café Madrid",
    "Kennedy",
    "Lagos del Cacique",
    "Cabecera del Llano",
    "Centro",
    "San Pío",
    "Alfonso López",
    "Provenza",
    "La Cumbre",
    "Ciudadela Real de Minas",
    "Morrorico",
    "San Alonso",
    "Álvarez",
    "Sotomayor",
  ],
  floridablanca: [
    "Altos de la Florida",
    "Belencito",
    "Escoflor",
    "Los Laureles",
    "Santa Inés",
    "Caracolí",
    "El Carmen",
    "Villabel",
    "Casco Antiguo",
    "San Bernardo",
    "Altamira",
  ],
  giron: [
    "Altos de la Campiña",
    "Bellavista",
    "Carrizal",
    "El Gallineral",
    "La Playa",
    "Rincón de Girón",
    "Meseta",
  ],
  piedecuesta: [
    "San Rafael",
    "Cabecera",
    "La Rioja",
    "San Francisco",
    "Campo Verde",
    "El Refugio",
    "La Castellana",
  ],
};

let currentService = "";
let currentStep = 1;
const totalSteps = 3;

const camposPorServicio = {
  "grua-motos": `
        <h3 style="margin-bottom: 1rem; color: var(--primary);">🏍️ Detalles de la Moto</h3>
        <div class="form-group">
            <label>Cilindraje</label>
            <select id="cilindraje" required>
                <option value="">Seleccionar</option>
                <option value="bajo">Bajo (hasta 150cc)</option>
                <option value="medio">Medio (151-250cc)</option>
                <option value="alto">Alto (más de 250cc)</option>
            </select>
        </div>
        <div class="form-group">
            <label>Modelo de la moto</label>
            <input type="text" id="modelo-moto" placeholder="Ej: Boxer, Discover, YBR" required>
        </div>
        <h3 style="margin: 2rem 0 1rem; color: var(--primary);">🧾 Datos de Contacto</h3>
        <div class="form-group">
          <label>Nombre completo</label>
          <input type="text" id="nombre-cliente" placeholder="Ej: Juan Perez" required>
        </div>
        <div class="form-group">
          <label>Numero de contacto</label>
          <input type="tel" id="telefono-cliente" placeholder="Ej: 311 000 0000" required>
        </div>
    `,
  "transporte-mascotas": `
        <h3 style="margin-bottom: 1rem; color: var(--primary);">🐕 Detalles de la Mascota</h3>
        <div class="form-group">
            <label>Tamaño de la mascota</label>
            <select id="tamaño-mascota" required>
                <option value="">Seleccionar</option>
                <option value="pequeño">Pequeño (hasta 10kg)</option>
                <option value="mediano">Mediano (10-25kg)</option>
                <option value="grande">Grande (más de 25kg)</option>
            </select>
        </div>
        <div class="form-group">
            <label>Tipo de mascota</label>
            <input type="text" id="tipo-mascota" placeholder="Ej: Perro, Gato, etc." required>
        </div>
        <div class="form-group">
            <div class="checkbox-container">
                <input type="checkbox" id="acompañamiento">
                <label for="acompañamiento" style="margin: 0;">¿Viajarás con tu mascota?</label>
            </div>
        </div>
        <h3 style="margin: 2rem 0 1rem; color: var(--primary);">🧾 Datos de Contacto</h3>
        <div class="form-group">
          <label>Nombre completo</label>
          <input type="text" id="nombre-cliente" placeholder="Ej: Juan Perez" required>
        </div>
        <div class="form-group">
          <label>Numero de contacto</label>
          <input type="tel" id="telefono-cliente" placeholder="Ej: 311 000 0000" required>
        </div>
    `,
  acarreos: `
        <h3 style="margin-bottom: 1rem; color: var(--primary);">📦 Detalles del Acarreo</h3>
        <div class="form-group">
            <label>Tipo de acarreo</label>
            <select id="tipo-acarreo" required>
                <option value="">Seleccionar</option>
                <option value="cajas">Cajas/objetos menores</option>
                <option value="electrodomestico">Electrodoméstico</option>
                <option value="mueble">Mueble individual</option>
                <option value="mudanza-parcial">Mudanza parcial (1-2 hab)</option>
                <option value="mudanza-completa">Mudanza completa</option>
                <option value="materiales">Materiales de construcción</option>
                <option value="carga-especial">Carga especial/delicada</option>
            </select>
        </div>
        <div class="form-group">
            <label>Peso aproximado</label>
            <select id="peso" required>
                <option value="">Seleccionar</option>
                <option value="ligero">Ligero (hasta 50kg)</option>
                <option value="medio">Medio (50-150kg)</option>
                <option value="pesado">Pesado (más de 150kg)</option>
            </select>
        </div>
        <div class="form-group">
            <label>Acceso en origen</label>
            <select id="acceso-origen" required>
                <option value="">Seleccionar</option>
                <option value="planta-baja">Planta baja</option>
                <option value="segundo-piso">2do piso</option>
                <option value="tercer-piso">3er piso o más</option>
                <option value="dificil">Acceso difícil</option>
            </select>
        </div>
        <div class="form-group">
            <label>¿Necesitas ayudantes?</label>
            <select id="ayudantes" required>
                <option value="">Seleccionar</option>
                <option value="0">No necesito</option>
                <option value="1">1 ayudante</option>
                <option value="2">2 ayudantes</option>
            </select>
        </div>
        <h3 style="margin: 2rem 0 1rem; color: var(--primary);">🧾 Datos de Contacto</h3>
        <div class="form-group">
          <label>Nombre completo</label>
          <input type="text" id="nombre-cliente" placeholder="Ej: Juan Perez" required>
        </div>
        <div class="form-group">
          <label>Numero de contacto</label>
          <input type="tel" id="telefono-cliente" placeholder="Ej: 311 000 0000" required>
        </div>
    `,
};

const iconosPorServicio = {
  "grua-motos": "🏍️",
  "transporte-mascotas": "🐕",
  acarreos: "📦",
};

const titulosPorServicio = {
  "grua-motos": "Grúa para Motos",
  "transporte-mascotas": "Transporte de Mascotas",
  acarreos: "Acarreos y Mudanzas",
};

function openModal(service) {
  currentService = service;
  currentStep = 1;
  document.getElementById("service-type").value = service;
  document.getElementById("modal-icon").textContent =
    iconosPorServicio[service];
  document.getElementById("modal-title").textContent =
    titulosPorServicio[service];
  document.getElementById("campos-especificos").innerHTML =
    camposPorServicio[service];
  document.getElementById("serviceModal").classList.add("active");
  document.body.style.overflow = "hidden";
  updateStepUI();
}

function closeModal() {
  document.getElementById("serviceModal").classList.remove("active");
  document.body.style.overflow = "auto";
  document.getElementById("serviceForm").reset();
  currentStep = 1;
  updateStepUI();
}

document.getElementById("serviceModal").addEventListener("click", function (e) {
  if (e.target === this) closeModal();
});

function updateStepUI() {
  for (let i = 1; i <= totalSteps; i++) {
    const step = document.getElementById(`step-${i}`);
    const formStep = document.getElementById(`form-step-${i}`);

    step.classList.remove("active", "completed");
    formStep.classList.remove("active");

    if (i < currentStep) {
      step.classList.add("completed");
    } else if (i === currentStep) {
      step.classList.add("active");
      formStep.classList.add("active");
    }
  }

  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
  document.getElementById("progress-line").style.width =
    progressPercentage + "%";

  const btnPrev = document.querySelector(".btn-prev");
  const btnNext = document.querySelector(".btn-next");
  const formNav = document.getElementById("form-navigation");

  if (currentStep === 1) {
    btnPrev.style.display = "none";
    btnNext.style.display = "block";
    formNav.style.display = "flex";
  } else if (currentStep === totalSteps) {
    btnPrev.style.display = "block";
    btnNext.style.display = "none";
    formNav.style.display = "none";
    generateSummary();
  } else {
    btnPrev.style.display = "block";
    btnNext.style.display = "block";
    formNav.style.display = "flex";
  }
}

function nextStep() {
  if (validateCurrentStep()) {
    if (currentStep < totalSteps) {
      currentStep++;
      updateStepUI();
    }
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    updateStepUI();
  }
}

function validateCurrentStep() {
  const currentFormStep = document.getElementById(`form-step-${currentStep}`);
  const inputs = currentFormStep.querySelectorAll(
    "input[required], select[required]",
  );

  for (let input of inputs) {
    if (!input.value.trim()) {
      input.focus();
      alert("Por favor completa todos los campos obligatorios");
      return false;
    }
  }
  return true;
}

function generateSummary() {
  const municipioOrigen = document.getElementById("municipio-origen");
  const barrioOrigen = document.getElementById("barrio-origen");
  const direccionOrigen = document.getElementById("direccion-origen");
  const municipioDestino = document.getElementById("municipio-destino");
  const barrioDestino = document.getElementById("barrio-destino");
  const direccionDestino = document.getElementById("direccion-destino");

  let summary = `
        <div style="margin-bottom: 1rem;">
            <strong style="color: var(--primary);">📍 Recogida:</strong><br>
            ${municipioOrigen.options[municipioOrigen.selectedIndex].text} - ${barrioOrigen.value}<br>
            ${direccionOrigen.value}
        </div>
        <div style="margin-bottom: 1rem;">
            <strong style="color: var(--primary);">📍 Entrega:</strong><br>
            ${municipioDestino.options[municipioDestino.selectedIndex].text} - ${barrioDestino.value}<br>
            ${direccionDestino.value}
        </div>
        <div>
            <strong style="color: var(--primary);">📋 Servicio:</strong><br>
            ${titulosPorServicio[currentService]}
        </div>
    `;

  if (currentService === "grua-motos") {
    const cilindraje = document.getElementById("cilindraje");
    const modelo = document.getElementById("modelo-moto").value;
    summary += `
            <div style="margin-top: 1rem;">
                <strong>Cilindraje:</strong> ${cilindraje.options[cilindraje.selectedIndex].text}<br>
                <strong>Modelo:</strong> ${modelo}
            </div>
        `;
  } else if (currentService === "transporte-mascotas") {
    const tamaño = document.getElementById("tamaño-mascota");
    const tipo = document.getElementById("tipo-mascota").value;
    const acompañamiento = document.getElementById("acompañamiento").checked;
    summary += `
            <div style="margin-top: 1rem;">
                <strong>Tipo:</strong> ${tipo}<br>
                <strong>Tamaño:</strong> ${tamaño.options[tamaño.selectedIndex].text}<br>
                <strong>Acompañamiento:</strong> ${acompañamiento ? "Sí" : "No"}
            </div>
        `;
  } else if (currentService === "acarreos") {
    const tipoAcarreo = document.getElementById("tipo-acarreo");
    const peso = document.getElementById("peso");
    const acceso = document.getElementById("acceso-origen");
    const ayudantes = document.getElementById("ayudantes");
    summary += `
            <div style="margin-top: 1rem;">
                <strong>Tipo:</strong> ${tipoAcarreo.options[tipoAcarreo.selectedIndex].text}<br>
                <strong>Peso:</strong> ${peso.options[peso.selectedIndex].text}<br>
                <strong>Acceso:</strong> ${acceso.options[acceso.selectedIndex].text}<br>
                <strong>Ayudantes:</strong> ${ayudantes.options[ayudantes.selectedIndex].text}
            </div>
        `;
  }

  document.getElementById("resumen-contenido").innerHTML = summary;
}

function setupAutocomplete(inputId, suggestionsId, municipioId) {
  const input = document.getElementById(inputId);
  const suggestions = document.getElementById(suggestionsId);
  const municipioSelect = document.getElementById(municipioId);

  let barrios = [];
  let selectedIndex = -1;

  municipioSelect.addEventListener("change", function () {
    if (this.value && this.value !== "otra-ciudad") {
      barrios = barriosPorMunicipio[this.value] || [];
      input.placeholder = "Escribe para buscar...";
    } else if (this.value === "otra-ciudad") {
      barrios = [];
      input.placeholder = "Escribe el nombre del barrio";
    } else {
      barrios = [];
      input.placeholder = "Selecciona municipio primero";
    }
    input.value = "";
    suggestions.classList.remove("active");
  });

  input.addEventListener("input", function () {
    const value = this.value.toLowerCase().trim();
    suggestions.innerHTML = "";
    selectedIndex = -1;

    if (municipioSelect.value === "otra-ciudad" || !barrios.length) {
      suggestions.classList.remove("active");
      return;
    }

    const filtered = barrios.filter((b) =>
      b
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .includes(value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")),
    );

    if (filtered.length > 0 && value) {
      filtered.forEach((barrio) => {
        const div = document.createElement("div");
        div.className = "suggestion-item";
        div.textContent = barrio;
        div.addEventListener("click", () => selectBarrio(barrio));
        suggestions.appendChild(div);
      });
      suggestions.classList.add("active");
    } else {
      suggestions.classList.remove("active");
    }
  });

  input.addEventListener("keydown", function (e) {
    const items = suggestions.querySelectorAll(".suggestion-item");

    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
      updateSelection(items);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, -1);
      updateSelection(items);
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault();
      selectBarrio(items[selectedIndex].textContent);
    } else if (e.key === "Escape") {
      suggestions.classList.remove("active");
    }
  });

  function updateSelection(items) {
    items.forEach((item, idx) => {
      item.classList.toggle("selected", idx === selectedIndex);
    });
  }

  function selectBarrio(barrio) {
    input.value = barrio;
    suggestions.classList.remove("active");
    selectedIndex = -1;
  }

  document.addEventListener("click", function (e) {
    if (!input.contains(e.target) && !suggestions.contains(e.target)) {
      suggestions.classList.remove("active");
    }
  });
}

if (document.getElementById("barrio-origen")) {
  setupAutocomplete("barrio-origen", "suggestions-origen", "municipio-origen");
}

if (document.getElementById("barrio-destino")) {
  setupAutocomplete(
    "barrio-destino",
    "suggestions-destino",
    "municipio-destino",
  );
}

document.getElementById("serviceForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombreInput = document.getElementById("nombre-cliente");
  const telefonoInput = document.getElementById("telefono-cliente");
  const nombre = nombreInput ? nombreInput.value.trim() : "";
  const telefono = telefonoInput ? telefonoInput.value.trim() : "";

  if (!nombre || !telefono) {
    alert("Por favor completa tu nombre y numero de contacto.");
    return;
  }

  const municipioOrigen = document.getElementById("municipio-origen");
  const barrioOrigen = document.getElementById("barrio-origen").value;
  const direccionOrigen = document.getElementById("direccion-origen").value;
  const municipioDestino = document.getElementById("municipio-destino");
  const barrioDestino = document.getElementById("barrio-destino").value;
  const direccionDestino = document.getElementById("direccion-destino").value;

  const origen = [
    `${municipioOrigen.options[municipioOrigen.selectedIndex].text} - ${barrioOrigen}`,
    direccionOrigen,
  ]
    .filter(Boolean)
    .join("\n");

  const destino = [
    `${municipioDestino.options[municipioDestino.selectedIndex].text} - ${barrioDestino}`,
    direccionDestino,
  ]
    .filter(Boolean)
    .join("\n");

  const detalles = [];

  if (currentService === "grua-motos") {
    const cilindraje = document.getElementById("cilindraje");
    const modelo = document.getElementById("modelo-moto").value;
    const cilindrajeText =
      cilindraje && cilindraje.selectedIndex >= 0
        ? cilindraje.options[cilindraje.selectedIndex].text
        : "";
    if (cilindrajeText) detalles.push(`Cilindraje: ${cilindrajeText}`);
    if (modelo) detalles.push(`Modelo de la moto: ${modelo}`);
  } else if (currentService === "transporte-mascotas") {
    const tamaño = document.getElementById("tamaño-mascota");
    const tipo = document.getElementById("tipo-mascota").value;
    const acompañamiento = document.getElementById("acompañamiento").checked;
    const tamañoText =
      tamaño && tamaño.selectedIndex >= 0
        ? tamaño.options[tamaño.selectedIndex].text
        : "";
    if (tipo) detalles.push(`Tipo de mascota: ${tipo}`);
    if (tamañoText) detalles.push(`Tamano de mascota: ${tamañoText}`);
    if (acompañamiento) detalles.push("Acompanamiento: Si");
  } else if (currentService === "acarreos") {
    const tipoAcarreo = document.getElementById("tipo-acarreo");
    const peso = document.getElementById("peso");
    const acceso = document.getElementById("acceso-origen");
    const ayudantes = document.getElementById("ayudantes");
    const tipoAcarreoText =
      tipoAcarreo && tipoAcarreo.selectedIndex >= 0
        ? tipoAcarreo.options[tipoAcarreo.selectedIndex].text
        : "";
    const pesoText =
      peso && peso.selectedIndex >= 0
        ? peso.options[peso.selectedIndex].text
        : "";
    const accesoText =
      acceso && acceso.selectedIndex >= 0
        ? acceso.options[acceso.selectedIndex].text
        : "";
    const ayudantesText =
      ayudantes && ayudantes.selectedIndex >= 0
        ? ayudantes.options[ayudantes.selectedIndex].text
        : "";
    if (tipoAcarreoText) detalles.push(`Tipo de acarreo: ${tipoAcarreoText}`);
    if (pesoText) detalles.push(`Peso aproximado: ${pesoText}`);
    if (accesoText) detalles.push(`Acceso en origen: ${accesoText}`);
    if (ayudantesText) detalles.push(`Ayudantes: ${ayudantesText}`);
  }

  const servicio = titulosPorServicio[currentService] || "un servicio";
  const lineas = [
    "Hola, buen dia. 👋",
    "",
    `Mi nombre es *${nombre}* y me comunico con *CALIXPRESS* para solicitar el servicio de *${servicio}*. A continuacion, comparto los detalles:`,
    "",
  ];

  if (origen) {
    lineas.push("📍 *Lugar de recogida:*");
    lineas.push(origen);
    lineas.push("");
  }

  if (destino) {
    lineas.push("📍 *Lugar de entrega:*");
    lineas.push(destino);
    lineas.push("");
  }

  if (detalles.length) {
    lineas.push("📝 *Detalles del servicio:*");
    lineas.push(detalles.join("\n"));
    lineas.push("");
  }

  lineas.push(`📞 *Numero de contacto:* ${telefono}`);
  lineas.push("");
  lineas.push("Quedo atento(a) a su confirmacion.");
  lineas.push("¡Muchas gracias!");

  const mensaje = encodeURIComponent(lineas.join("\n"));
  const whatsappURL = `https://wa.me/573118859900?text=${mensaje}`;
  window.open(whatsappURL, "_blank");

  setTimeout(() => {
    closeModal();
  }, 500);
});
