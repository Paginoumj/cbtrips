// Número que recebe os orçamentos (DDI + DDD + número, só dígitos). TROCAR pelo real.
const WHATSAPP_NUMBER = "5500000000000";

// Idioma inicial: inglês
let currentLanguage = "en";
const translations = {
  en: { destinations: "Destinations", experience: "Experience", fleet: "Fleet", safety: "Safety", faq: "FAQ", reviews: "Reviews", contact: "Contact", sub1: "Personalized transport and tourism in Brazil, from airport transfers and city tours", sub2: "to corporate and executive travel.", formTitle: "Request a free quote", pickup: "Pickup", selectAirport: "Select an airport", gig: "Rio de Janeiro (GIG)", gru: "São Paulo (GRU)", cnf: "Minas Gerais (CNF)", tbd: "To be defined", destination: "Destination", destinationPh: "Type your destination", stops: "Stops", stopsPh: "Will there be stops? Where?", date: "Date", datePh: "mm/dd/yyyy", time: "Time", timePh: "--:--", passengers: "Passengers", luggage: "Luggage", flight: "Flight number (optional)", flightPh: "e.g. LA8084", childSeat: "I need a child car seat", submit: "Get a free quote", airports: "Airport options: GRU, CGH, VCP, GIG, SDU, CNF" },
  pt: { destinations: "Destinos", experience: "Experiência", fleet: "Frota", safety: "Segurança", faq: "FAQ", reviews: "Avaliações", contact: "Contato", sub1: "Transporte e turismo personalizados no Brasil, de traslados de aeroporto e city tours", sub2: "a viagens corporativas e executivas.", formTitle: "Solicite um orçamento grátis", pickup: "Embarque", selectAirport: "Selecione um aeroporto", gig: "Rio de Janeiro (GIG)", gru: "São Paulo (GRU)", cnf: "Minas Gerais (CNF)", tbd: "A definir", destination: "Destino", destinationPh: "Digite seu destino", stops: "Paradas", stopsPh: "Haverá paradas? Onde?", date: "Data", datePh: "dd/mm/aaaa", time: "Horário", timePh: "--:--", passengers: "Passageiros", luggage: "Bagagens", flight: "Número do voo (opcional)", flightPh: "ex.: LA8084", childSeat: "Preciso de cadeirinha infantil", submit: "Solicitar orçamento grátis", airports: "Opções de aeroporto: GRU, CGH, VCP, GIG, SDU, CNF" },
  es: { destinations: "Destinos", experience: "Experiencia", fleet: "Flota", safety: "Seguridad", faq: "FAQ", reviews: "Opiniones", contact: "Contacto", sub1: "Transporte y turismo personalizados en Brasil, desde traslados al aeropuerto y city tours", sub2: "hasta viajes corporativos y ejecutivos.", formTitle: "Solicita un presupuesto gratis", pickup: "Recogida", selectAirport: "Selecciona un aeropuerto", gig: "Río de Janeiro (GIG)", gru: "São Paulo (GRU)", cnf: "Minas Gerais (CNF)", tbd: "Por definir", destination: "Destino", destinationPh: "Escribe tu destino", stops: "Paradas", stopsPh: "¿Habrá paradas? ¿Dónde?", date: "Fecha", datePh: "dd/mm/aaaa", time: "Hora", timePh: "--:--", passengers: "Pasajeros", luggage: "Equipaje", flight: "Número de vuelo (opcional)", flightPh: "ej.: LA8084", childSeat: "Necesito una silla infantil", submit: "Pedir presupuesto gratis", airports: "Opciones de aeropuerto: GRU, CGH, VCP, GIG, SDU, CNF" },
  fr: { destinations: "Destinations", experience: "Expérience", fleet: "Flotte", safety: "Sécurité", faq: "FAQ", reviews: "Avis", contact: "Contact", sub1: "Transport et tourisme personnalisés au Brésil, des transferts aéroport et visites de ville", sub2: "aux voyages d'affaires et de direction.", formTitle: "Demandez un devis gratuit", pickup: "Prise en charge", selectAirport: "Choisissez un aéroport", gig: "Rio de Janeiro (GIG)", gru: "São Paulo (GRU)", cnf: "Minas Gerais (CNF)", tbd: "À définir", destination: "Destination", destinationPh: "Saisissez votre destination", stops: "Arrêts", stopsPh: "Des arrêts ? Où ?", date: "Date", datePh: "jj/mm/aaaa", time: "Heure", timePh: "--:--", passengers: "Passagers", luggage: "Bagages", flight: "Numéro de vol (facultatif)", flightPh: "ex. : LA8084", childSeat: "J'ai besoin d'un siège enfant", submit: "Obtenir un devis gratuit", airports: "Aéroports : GRU, CGH, VCP, GIG, SDU, CNF" }
};

function setLanguage(lang) {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = translations[lang][el.dataset.i18nPlaceholder];
  });
  currentLanguage = lang;
  document.getElementById("currentLang").textContent = lang.toUpperCase();
  document.querySelectorAll("[data-lang]").forEach((el) => {
    el.classList.toggle("active", el.dataset.lang === lang);
  });
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

/* ===== Formulário de orçamento ===== */
const form = document.getElementById("quoteForm");
const pickup = document.getElementById("pickup");

document.getElementById("headerWhatsapp").href = `https://wa.me/${WHATSAPP_NUMBER}`;

pickup.addEventListener("change", () => pickup.classList.remove("is-empty"));

// Data e hora: um clique em qualquer ponto do campo abre o seletor nativo
document.querySelectorAll(".picker input").forEach((input) => {
  const update = () => input.parentElement.classList.toggle("is-empty", !input.value);
  input.addEventListener("input", update);
  input.addEventListener("change", update);
  input.addEventListener("click", () => {
    // Se o navegador não permitir abrir por código, vale o comportamento nativo
    try { input.showPicker(); } catch (error) {}
  });
});

// Botões − e +
document.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    const next = Number(input.value) + Number(button.dataset.step);
    input.value = Math.max(Number(input.dataset.min), next);
  });
});

const greetings = {
  en: { hello: "Hello! I would like a free quote.", yes: "Yes", no: "No" },
  pt: { hello: "Olá! Gostaria de um orçamento grátis.", yes: "Sim", no: "Não" },
  es: { hello: "¡Hola! Me gustaría un presupuesto gratis.", yes: "Sí", no: "No" },
  fr: { hello: "Bonjour ! Je souhaite un devis gratuit.", yes: "Oui", no: "Non" }
};

function formatDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const [year, month, day] = value.split("-");
  return currentLanguage === "en" ? `${month}/${day}/${year}` : `${day}/${month}/${year}`;
}

// Monta a mensagem; campos vazios ficam de fora
function buildMessage() {
  const t = translations[currentLanguage];
  const g = greetings[currentLanguage];
  const value = (id) => document.getElementById(id).value.trim();
  const fields = [
    [t.pickup, pickup.value ? pickup.selectedOptions[0].textContent : ""],
    [t.destination, value("destination")],
    [t.stops, value("stops")],
    [t.date, formatDate(value("date"))],
    [t.time, value("time")],
    [t.passengers, value("passengers")],
    [t.luggage, value("luggage")],
    [t.flight.replace(/\s*\(.*\)/, ""), value("flight")],
    [t.childSeat, document.getElementById("childSeat").checked ? g.yes : g.no]
  ];
  const lines = fields.filter(([, v]) => v).map(([label, v]) => `*${label}:* ${v}`);
  return [g.hello, "", ...lines].join("\n");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const link = document.createElement("a");
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
  link.target = "_blank";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
});
