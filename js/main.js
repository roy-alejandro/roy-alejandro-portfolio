document.querySelectorAll(".toggle").forEach(b=>b.addEventListener("click",()=>{let c=b.closest(".card"),o=c.classList.toggle("open");b.setAttribute("aria-expanded",String(o))}));


// Bilingual interface: Spanish is the default; English is available from the header switch.
const translations = {"Perfil": "Profile", "Experiencia": "Experience", "Formación": "Education", "Competencias": "Skills", "Contacto": "Contact", "Portafolio profesional · Cusco, Perú": "Professional portfolio · Cusco, Peru", "ASESORÍA DE VIAJES · VENTAS · OPERACIONES TURÍSTICAS": "TRAVEL CONSULTING · SALES · TOURISM OPERATIONS", "Conecto personas, destinos y experiencias a través de la asesoría personalizada, la gestión comercial y la coordinación de servicios turísticos.": "I connect people, destinations, and experiences through personalized travel advice, sales support, and the coordination of tourism services.", "Explorar experiencia": "Explore experience", "Contactar": "Get in touch", "AÑADE TU RETRATO": "ADD YOUR PORTRAIT", "assets/images/retrato-roy.jpg": "assets/images/retrato-roy.jpg", "Ingeniería + Turismo": "Engineering + Tourism", "Dos campos, una trayectoria": "Two fields, one professional journey", "Ventas": "Sales", "Asesoría y gestión de reservas": "Travel consulting and booking management", "Operaciones": "Operations", "Coordinación de servicios turísticos": "Tourism service coordination", "Atención": "Customer care", "Viajeros nacionales e internacionales": "Domestic and international travelers", "Idiomas": "Languages", "Español nativo · Inglés B2": "Native Spanish · English B2", "01 · Perfil profesional": "01 · Professional profile", "Una trayectoria entre la ingeniería y el turismo.": "A career connecting engineering and tourism.", "Profesional del sector turístico con experiencia en asesoría de viajes, ventas y coordinación de servicios turísticos en Cusco. He participado en el proceso comercial, desde la captación y asesoría de clientes hasta la presentación de propuestas y confirmación de reservas.": "Tourism professional with experience in travel consulting, sales, and tourism service coordination in Cusco. I have taken part in the sales process, from lead generation and customer advising to presenting travel proposals and confirming bookings.", "Cuento con experiencia en atención multicanal, seguimiento de clientes, gestión de reservas y coordinación de transporte y alojamiento. Complemento mi perfil con formación en Ingeniería Civil y estudios de Guía Oficial de Turismo.": "My experience includes multichannel customer service, client follow-up, booking management, and coordinating transportation and accommodation. I complement this background with a degree in Civil Engineering and studies in Official Tour Guiding.", "Asesoría de viajes": "Travel consulting", "Dos disciplinas que se complementan": "Two complementary disciplines", "La formación técnica aporta organización, planificación y seguimiento. La experiencia turística suma orientación al cliente, comunicación y conocimiento de los servicios de viaje.": "My technical background brings organization, planning, and follow-through. My tourism experience adds customer focus, communication, and knowledge of travel services.", "Ingeniería Civil": "Civil Engineering", "Planificación · Control · Coordinación": "Planning · Monitoring · Coordination", "Industria turística": "Tourism industry", "Asesoría · Ventas · Experiencias": "Consulting · Sales · Experiences", "02 · Experiencia profesional": "02 · Professional experience", "Experiencias que construyen mi trayectoria.": "Experiences that have shaped my career.", "Selecciona cada experiencia para explorar funciones, fotografías provisionales y espacios reservados para documentación verificable.": "Select each experience to explore responsibilities, sample photos, and spaces reserved for supporting documentation.", "Turismo · Ventas y operaciones": "Tourism · Sales and operations", "Machu Picchu Sacred E.I.R.L.": "Machu Picchu Sacred E.I.R.L.", "Febrero – octubre 2026 · Cusco": "February – October 2026 · Cusco", "Experiencia en tres áreas de la agencia: operaciones turísticas, asesoría de viajes y asistencia de vuelos.": "Experience across three areas of the agency: tourism operations, travel consulting, and flight assistance.", "Asesor de viajes · Mayo – junio 2026": "Travel Consultant · May – June 2026", "Asesoría a viajeros e identificación de necesidades y preferencias.": "Advised travelers and identified their needs and preferences.", "Venta de tours, paquetes y experiencias, desde la captación hasta la confirmación de reservas.": "Sold tours, packages, and experiences, from lead generation through booking confirmation.", "Atención y seguimiento por WhatsApp, correo, llamadas, redes sociales, atención presencial y plataformas de reservas.": "Served and followed up with clients via WhatsApp, email, phone calls, social media, in-person service, and booking platforms.", "Asesoría y coordinación de transporte y alojamiento.": "Advised on and coordinated transportation and accommodation.", "Asistente de vuelos · Julio – octubre 2026": "Flight Assistant · July – October 2026", "Asistencia a pasajeros, seguimiento de itinerarios y actualizaciones de vuelos.": "Assisted passengers, monitored itineraries, and communicated flight updates.", "Coordinación de traslados, puntos de encuentro y atención de imprevistos.": "Coordinated transfers, meeting points, and responses to unexpected situations.", "Área de operaciones · Febrero – abril 2026": "Operations Department · February – April 2026", "Apoyo en coordinación, programación y ejecución logística de servicios turísticos.": "Supported the coordination, scheduling, and logistical delivery of tourism services.", "Certificados laborales": "Employment certificates", "Espacio reservado para incorporar certificados originales por cargo. Las imágenes son ilustrativas, no evidencia documental.": "Reserved space for original certificates for each role. Images are illustrative and are not documentary evidence.", "Ingeniería civil · Sector público": "Civil Engineering · Public sector", "Municipalidad Distrital de San Sebastián": "San Sebastián District Municipality", "2023 – 2025 · Cusco": "2023 – 2025 · Cusco", "Participación como asistente técnico en proyectos de protección ribereña, mejoramiento vial y creación de infraestructura deportiva, según los certificados laborales emitidos por la Municipalidad Distrital de San Sebastián.": "Worked as a technical assistant on riverbank protection, road improvement, and sports facility development projects, as stated in employment certificates issued by the San Sebastián District Municipality.", "Obras y proyectos en los que participé": "Projects I contributed to", "Servicio de protección ante inundaciones en riberas del río Cachimayo: tramo APV Kari Grande – encuentro con el río Huatanay:": "Flood protection works along the Cachimayo River: APV Kari Grande section to the confluence with the Huatanay River:", "Mejoramiento de la carretera: tramo APV Miguel Grau – comunidad Puma Marca.": "Road improvement: APV Miguel Grau section – Puma Marca community.", "Creación de un espacio deportivo: entre las APV Tierras del Inca, Praderas del Inca, María Auxiliadora y Marcachayoc.": "Development of a sports area between the Tierras del Inca, Praderas del Inca, María Auxiliadora, and Marcachayoc residential associations.", "Respaldo documental": "Supporting documents", "Dos certificados de trabajo de la Municipalidad Distrital de San Sebastián (2024 y 2025). Para publicación abierta, conviene ocultar el número de DNI y otros datos personales.": "Two employment certificates from the San Sebastián District Municipality (2024 and 2025). For public display, hide your national ID number and other personal information.", "Ingeniería civil · Empresa privada": "Civil Engineering · Private company", "CuscoBras E.I.R.L.": "CuscoBras E.I.R.L.", "Experiencia como asistente técnico de obra en actividades de soporte y documentación de proyectos de construcción.": "Experience as a construction site technical assistant, supporting construction projects and their documentation.", "Apoyo en el control de costos y presupuestos.": "Supported cost and budget control.", "Organización y seguimiento de documentación técnica.": "Organized and tracked technical documentation.", "Documentación laboral": "Employment documentation", "Espacio reservado para constancias y fotografías propias.": "Reserved space for employment records and personal photographs.", "Las fotografías de esta versión son provisionales. No representan necesariamente lugares, empresas o proyectos en los que hayas trabajado.": "Photos in this version are placeholders. They do not necessarily depict places, companies, or projects where you have worked.", "03 · Formación y evolución": "03 · Education and development", "Aprendizaje continuo, experiencia aplicada.": "Continuous learning, practical experience.", "Mi formación combina conocimientos técnicos de ingeniería con estudios especializados en turismo.": "My education combines technical engineering knowledge with specialized tourism studies.", "2026 · EN CURSO": "2026 · IN PROGRESS", "Guía Oficial de Turismo": "Official Tour Guide", "Instituto Superior Privado Khipu · Cusco.": "Khipu Private Higher Education Institute · Cusco.", "Bachiller en Ingeniería Civil": "Bachelor's degree in Civil Engineering", "Universidad Nacional de San Antonio Abad del Cusco (UNSAAC).": "National University of San Antonio Abad of Cusco (UNSAAC).", "Comunicación con personas de diferentes culturas y contextos.": "Communicating with people from different cultures and backgrounds.", "Español": "Spanish", "Nativo": "Native", "Inglés": "English", "B2 · Intermedio alto": "B2 · Upper-intermediate", "Mandarín": "Mandarin", "Básico IV*": "Basic IV*", "*Confirmar que el nivel de mandarín Básico IV siga vigente antes de publicar.": "*Please confirm that Mandarin Basic IV is still current before publishing.", "04 · Competencias": "04 · Skills", "Herramientas para conectar y gestionar.": "Skills to connect and manage.", "Competencias desarrolladas en los ámbitos comercial, turístico y técnico.": "Skills developed across commercial, tourism, and technical fields.", "Ventas y asesoría": "Sales and consulting", "Asesoría personalizada, captación y seguimiento de clientes, presentación de productos turísticos y gestión de reservas.": "Personalized advice, lead generation and follow-up, presentation of tourism products, and booking management.", "Operaciones turísticas": "Tourism operations", "Coordinación de servicios, organización de itinerarios, transporte, alojamiento y atención de imprevistos.": "Service coordination, itinerary planning, transportation, accommodation, and handling unexpected situations.", "Comunicación intercultural": "Intercultural communication", "Atención a viajeros nacionales e internacionales, comunicación clara y orientación al cliente.": "Service for domestic and international travelers, clear communication, and customer orientation.", "Entorno Microsoft Office": "Microsoft Office suite", "Excel, Word, PowerPoint y Microsoft Project.": "Excel, Word, PowerPoint, and Microsoft Project.", "Mención honrosa: AutoCAD y Civil 3D.": "Additional tools: AutoCAD and Civil 3D.", "Planificación y control": "Planning and monitoring", "Organización, seguimiento de actividades, documentación y control de costos.": "Organization, activity tracking, documentation, and cost control.", "Adaptabilidad": "Adaptability", "Coordinación con equipos, seguimiento de procedimientos y resolución de problemas.": "Team coordination, following procedures, and problem-solving.", "Contacto profesional": "Professional contact", "Construyamos nuevas conexiones.": "Let's build new connections.", "Abierto a oportunidades en asesoría de viajes, ventas y operaciones turísticas.": "Open to opportunities in travel consulting, sales, and tourism operations.", "Correo": "Email", "Llamar": "Call", "WhatsApp": "WhatsApp", "LinkedIn": "LinkedIn", "© 2026 Roy Alejandro Cuentas Quiñones": "© 2026 Roy Alejandro Cuentas Quiñones", "“Se hace camino al andar...”": "“You make the road by walking...”", "Herramientas digitales": "Digital tools", "Microsoft Excel, Word, PowerPoint y Project.": "Microsoft Excel, Word, PowerPoint, and Project.", "Complementarios: AutoCAD y Civil 3D.": "Additional tools: AutoCAD and Civil 3D.", "Copiar correo": "Copy email", "¡Copiado!": "Copied!"};
let currentLanguage = "es";
const languageSwitch = document.getElementById("languageSwitch");

function setLanguage(language) {
  currentLanguage = language;
  const toEnglish = language === "en";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    const original = node.nodeValue;
    const trimmed = original.trim();
    if (!trimmed) return;
    if (toEnglish) {
      if (Object.prototype.hasOwnProperty.call(translations, trimmed)) {
        node.__spanishOriginal = trimmed;
        node.nodeValue = original.replace(trimmed, translations[trimmed]);
      }
    } else if (node.__spanishOriginal) {
      node.nodeValue = original.replace(node.nodeValue.trim(), node.__spanishOriginal);
      delete node.__spanishOriginal;
    }
  });

  document.documentElement.lang = language;
  languageSwitch.textContent = toEnglish ? "ES" : "EN";
  languageSwitch.setAttribute("aria-label", toEnglish ? "Cambiar idioma a español" : "Switch language to English");
  languageSwitch.setAttribute("aria-pressed", String(toEnglish));
}
if (languageSwitch) {
  languageSwitch.addEventListener("click", () => setLanguage(currentLanguage === "es" ? "en" : "es"));
}


// PERSONALIZE THIS LINK: paste your public LinkedIn profile URL between the quotes.
// Example format: https://www.linkedin.com/in/your-name/
const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/roy-alejandro-cuentas-qui%C3%B1ones-30572223a";
const linkedinContact = document.getElementById("linkedinContact");
if (linkedinContact) {
  if (LINKEDIN_PROFILE_URL.trim()) {
    linkedinContact.href = LINKEDIN_PROFILE_URL.trim();
  } else {
    linkedinContact.addEventListener("click", event => {
      event.preventDefault();
      alert("Añade tu enlace personal de LinkedIn en js/main.js, en la variable LINKEDIN_PROFILE_URL.");
    });
  }
}


// Email address popover: show the address and let visitors copy it without opening an email app.
const emailCopyToggle = document.getElementById("emailCopyToggle");
const emailCopyPanel = document.getElementById("emailCopyPanel");
const copyEmailButton = document.getElementById("copyEmailButton");
const emailAddress = "r.alejandro.cuentas@gmail.com";

if (emailCopyToggle && emailCopyPanel) {
  emailCopyToggle.addEventListener("click", () => {
    const isOpening = emailCopyPanel.hidden;
    emailCopyPanel.hidden = !isOpening;
    emailCopyToggle.setAttribute("aria-expanded", String(isOpening));
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".email-contact-wrap")) {
      emailCopyPanel.hidden = true;
      emailCopyToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      emailCopyPanel.hidden = true;
      emailCopyToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    const label = copyEmailButton.querySelector(".copy-label");
    try {
      await navigator.clipboard.writeText(emailAddress);
    } catch (error) {
      // Fallback for browsers or contexts where Clipboard API is unavailable.
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = emailAddress;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "absolute";
      temporaryInput.style.left = "-9999px";
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      document.execCommand("copy");
      temporaryInput.remove();
    }
    label.textContent = currentLanguage === "en" ? "Copied!" : "¡Copiado!";
    window.setTimeout(() => {
      label.textContent = currentLanguage === "en" ? "Copy email" : "Copiar correo";
    }, 1800);
  });
}
