const header = document.querySelector(".site-header");
const revealItems = document.querySelectorAll(".reveal");
const appointment = document.querySelector(".appointment");
const eventsGrid = document.querySelector("#events-grid");
const eventTabs = document.querySelector(".event-tabs");

const defaultEvents = [
  {
    id: "event-01",
    title: "Salon Prive Paris",
    status: "activo",
    date: "2026-06-14",
    location: "Paris, Francia",
    image: "assets/emerald-earrings.png",
    description: "Presentacion reservada de esmeraldas y diamantes para clientes internacionales.",
  },
  {
    id: "event-02",
    title: "Dubai High Jewellery Evening",
    status: "proximo",
    date: "2026-07-02",
    location: "Dubai, Emiratos Arabes",
    image: "assets/hero-necklace.png",
    description: "Exhibicion nocturna de collares de alta joyeria en salon privado.",
  },
  {
    id: "event-03",
    title: "Atelier Macro Session",
    status: "realizado",
    date: "2026-04-18",
    location: "Ciudad de Mexico",
    image: "assets/macro-ring.png",
    description: "Encuentro editorial sobre textura de oro, engaste y seleccion de diamantes.",
  },
];

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const readEvents = () => {
  try {
    return JSON.parse(localStorage.getItem("mn_events") || "[]");
  } catch {
    return [];
  }
};

const formatEventDate = (value) => {
  if (!value) return "Fecha privada";
  return new Intl.DateTimeFormat("es-MX", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(`${value}T00:00:00`));
};

const renderEvents = (filter = "todos") => {
  if (!eventsGrid) return;
  const events = [...readEvents(), ...defaultEvents];
  const filtered = filter === "todos" ? events : events.filter((event) => event.status === filter);

  eventsGrid.innerHTML = filtered.length
    ? filtered.map((event) => `
      <article class="event-card reveal is-visible">
        <img src="${event.image || "assets/emerald-earrings.png"}" alt="${event.title}">
        <div>
          <p class="piece-number">${event.status} · ${formatEventDate(event.date)}</p>
          <h3>${event.title}</h3>
          <p>${event.location}</p>
          <p>${event.description}</p>
        </div>
      </article>
    `).join("")
    : `<div class="empty-state">
        <p class="kicker">Sin eventos</p>
        <h2>No hay eventos en este estado.</h2>
      </div>`;
};

if (eventTabs) {
  eventTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-event-filter]");
    if (!button) return;
    eventTabs.querySelectorAll(".filter-tab").forEach((tab) => tab.classList.remove("is-active"));
    button.classList.add("is-active");
    renderEvents(button.dataset.eventFilter);
  });
  renderEvents();
}

if (appointment) {
  appointment.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = appointment.querySelector("button");
    button.textContent = "Solicitud recibida";
    button.disabled = true;
  });
}
