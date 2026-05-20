const ADMIN_USER = "admin";
const ADMIN_PASS = "maison2026";
const eventKey = "mn_events";
const productKey = "mn_products";
const hiddenProductKey = "mn_hidden_products";

const loginPanel = document.querySelector("#login-panel");
const dashboard = document.querySelector("#admin-dashboard");
const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");
const logoutButton = document.querySelector("#logout-button");
const adminTabs = document.querySelector(".admin-tabs");
const panels = document.querySelectorAll(".admin-panel");
const eventForm = document.querySelector("#event-form");
const productForm = document.querySelector("#product-form");
const eventList = document.querySelector("#event-list");
const productList = document.querySelector("#product-list");
const catalogList = document.querySelector("#catalog-list");

const defaults = {
  metals: ["oro amarillo", "oro blanco", "oro rosa", "platino", "titanio negro"],
  gems: ["citrino", "diamante", "diamante champagne", "esmeralda", "espinela", "jade", "onix", "opalo", "perla akoya", "rubi", "tanzanita", "topacio azul", "turmalina paraiba", "zafiro azul"],
  shapes: ["abierto", "ala", "arco", "arquitectonico", "bypass", "cascada", "choker", "coctel organico", "colgante corto", "cuff", "ear climber", "gargantilla arquitectonica", "halo flotante", "medallon", "orbital", "ovalo", "riviera degradada", "sello escultorico", "tennis doble"],
};

const baseProducts = [
  ["MN-101", "anillos", "Anillo Solstice", "oro rosa", "diamante champagne", "ovalo", "assets/macro-ring.png"],
  ["MN-102", "anillos", "Anillo Paraiba Veil", "platino", "turmalina paraiba", "halo flotante", "assets/macro-ring.png"],
  ["MN-103", "anillos", "Anillo Ruby Noire", "titanio negro", "rubi", "sello escultorico", "assets/macro-ring.png"],
  ["MN-104", "anillos", "Anillo Opale Lune", "oro blanco", "opalo", "coctel organico", "assets/macro-ring.png"],
  ["MN-105", "anillos", "Anillo Saphir Glacier", "platino", "zafiro azul", "trilogia", "assets/macro-ring.png"],
  ["MN-106", "anillos", "Anillo Emerald Vault", "oro amarillo", "esmeralda", "arquitectonico", "assets/macro-ring.png"],
  ["MN-107", "anillos", "Anillo Topaze Ciel", "oro blanco", "topacio azul", "abierto", "assets/macro-ring.png"],
  ["MN-108", "anillos", "Anillo Onyx Marquise", "oro amarillo", "onix", "marquise", "assets/macro-ring.png"],
  ["MN-109", "anillos", "Anillo Tanzanite Smoke", "platino", "tanzanita", "bypass", "assets/macro-ring.png"],
  ["MN-110", "anillos", "Anillo Citrine Sun", "oro amarillo", "citrino", "coctel radial", "assets/macro-ring.png"],
  ["MN-111", "anillos", "Anillo Pearl Orbit", "oro rosa", "perla akoya", "orbital", "assets/macro-ring.png"],
  ["MN-112", "anillos", "Anillo Jade Imperial", "oro amarillo", "jade", "sello oval", "assets/macro-ring.png"],
  ["MN-201", "aretes", "Aretes Cascade Paraiba", "oro blanco", "turmalina paraiba", "cascada", "assets/emerald-earrings.png"],
  ["MN-202", "aretes", "Aretes Ruby Flame", "oro amarillo", "rubi", "ear climber", "assets/emerald-earrings.png"],
  ["MN-203", "aretes", "Aretes Pearl Column", "platino", "perla akoya", "columna", "assets/emerald-earrings.png"],
  ["MN-204", "aretes", "Aretes Emerald Wing", "oro amarillo", "esmeralda", "ala", "assets/emerald-earrings.png"],
  ["MN-205", "aretes", "Aretes Onyx Nocturne", "titanio negro", "onix", "boton", "assets/emerald-earrings.png"],
  ["MN-206", "aretes", "Aretes Sapphire Rain", "oro blanco", "zafiro azul", "lluvia", "assets/emerald-earrings.png"],
  ["MN-207", "aretes", "Aretes Opal Mist", "oro rosa", "opalo", "gota suave", "assets/emerald-earrings.png"],
  ["MN-208", "aretes", "Aretes Diamond Arc", "platino", "diamante", "arco", "assets/emerald-earrings.png"],
  ["MN-209", "aretes", "Aretes Jade Salon", "oro amarillo", "jade", "clip", "assets/emerald-earrings.png"],
  ["MN-210", "aretes", "Aretes Tanzanite Dusk", "oro blanco", "tanzanita", "colgante corto", "assets/emerald-earrings.png"],
  ["MN-211", "aretes", "Aretes Citrine Halo", "oro amarillo", "citrino", "halo cuadrado", "assets/emerald-earrings.png"],
  ["MN-212", "aretes", "Aretes Spinel Noir", "titanio negro", "espinela", "clip escultorico", "assets/emerald-earrings.png"],
  ["MN-301", "collares", "Collar Aurora Paraiba", "platino", "turmalina paraiba", "riviera degradada", "assets/hero-necklace.png"],
  ["MN-302", "collares", "Collar Ruby Opera", "oro amarillo", "rubi", "plastron", "assets/hero-necklace.png"],
  ["MN-303", "collares", "Collar Pearl Horizon", "oro blanco", "perla akoya", "collar largo", "assets/hero-necklace.png"],
  ["MN-304", "collares", "Collar Emerald Cathedral", "oro amarillo", "esmeralda", "gargantilla arquitectonica", "assets/hero-necklace.png"],
  ["MN-305", "collares", "Collar Onyx Line", "titanio negro", "onix", "choker", "assets/hero-necklace.png"],
  ["MN-306", "collares", "Collar Sapphire Tide", "platino", "zafiro azul", "ola", "assets/hero-necklace.png"],
  ["MN-307", "collares", "Collar Opal Halo", "oro rosa", "opalo", "medallon", "assets/hero-necklace.png"],
  ["MN-308", "collares", "Collar Diamond Frost", "oro blanco", "diamante", "gargantilla nieve", "assets/hero-necklace.png"],
  ["MN-309", "collares", "Collar Jade Dynasty", "oro amarillo", "jade", "collar articulado", "assets/hero-necklace.png"],
  ["MN-310", "collares", "Collar Tanzanite Veil", "platino", "tanzanita", "velo", "assets/hero-necklace.png"],
  ["MN-311", "collares", "Collar Citrine Soleil", "oro amarillo", "citrino", "solar", "assets/hero-necklace.png"],
  ["MN-312", "collares", "Collar Spinel Midnight", "titanio negro", "espinela", "gargantilla rigida", "assets/hero-necklace.png"],
  ["MN-401", "pulseras", "Pulsera Paraiba Line", "oro blanco", "turmalina paraiba", "tennis", "assets/emerald-earrings.png"],
  ["MN-402", "pulseras", "Pulsera Ruby Cuff", "oro amarillo", "rubi", "cuff", "assets/macro-ring.png"],
  ["MN-403", "pulseras", "Pulsera Pearl Chain", "oro rosa", "perla akoya", "cadena", "assets/hero-necklace.png"],
  ["MN-404", "pulseras", "Pulsera Emerald Gate", "oro amarillo", "esmeralda", "brazalete bisagra", "assets/emerald-earrings.png"],
  ["MN-405", "pulseras", "Pulsera Onyx Ribbon", "titanio negro", "onix", "cinta", "assets/macro-ring.png"],
  ["MN-406", "pulseras", "Pulsera Sapphire Orbit", "platino", "zafiro azul", "orbital", "assets/hero-necklace.png"],
  ["MN-407", "pulseras", "Pulsera Opal Drift", "oro rosa", "opalo", "articulada", "assets/emerald-earrings.png"],
  ["MN-408", "pulseras", "Pulsera Diamond Mesh", "oro blanco", "diamante", "malla", "assets/macro-ring.png"],
  ["MN-409", "pulseras", "Pulsera Jade Coil", "oro amarillo", "jade", "espiral", "assets/hero-necklace.png"],
  ["MN-410", "pulseras", "Pulsera Tanzanite Night", "platino", "tanzanita", "tennis doble", "assets/emerald-earrings.png"],
  ["MN-411", "pulseras", "Pulsera Citrine Beam", "oro amarillo", "citrino", "rayos", "assets/macro-ring.png"],
  ["MN-412", "pulseras", "Pulsera Spinel Secret", "titanio negro", "espinela", "brazalete secreto", "assets/hero-necklace.png"],
].map(([code, category, name, material, gem, shape, image]) => ({ code, category, name, material, gem, shape, image, source: "base" }));

const baseImageOverrides = {
  "MN-102": "assets/ring-paraiba-veil.png",
  "MN-103": "assets/ring-ruby-noire.png",
  "MN-104": "assets/ring-opal-lune.png",
  "MN-105": "assets/ring-paraiba-veil.png",
  "MN-106": "assets/ring-jade-imperial.png",
  "MN-107": "assets/ring-paraiba-veil.png",
  "MN-108": "assets/ring-ruby-noire.png",
  "MN-109": "assets/ring-opal-lune.png",
  "MN-110": "assets/bracelet-citrine-beam.png",
  "MN-111": "assets/necklace-pearl-horizon.png",
  "MN-112": "assets/ring-jade-imperial.png",
  "MN-201": "assets/earrings-paraiba-cascade.png",
  "MN-202": "assets/ring-ruby-noire.png",
  "MN-203": "assets/necklace-pearl-horizon.png",
  "MN-205": "assets/necklace-onyx-line.png",
  "MN-206": "assets/earrings-paraiba-cascade.png",
  "MN-207": "assets/ring-opal-lune.png",
  "MN-209": "assets/ring-jade-imperial.png",
  "MN-210": "assets/ring-opal-lune.png",
  "MN-211": "assets/bracelet-citrine-beam.png",
  "MN-212": "assets/necklace-onyx-line.png",
  "MN-301": "assets/earrings-paraiba-cascade.png",
  "MN-302": "assets/ring-ruby-noire.png",
  "MN-303": "assets/necklace-pearl-horizon.png",
  "MN-304": "assets/necklace-emerald-cathedral.png",
  "MN-305": "assets/necklace-onyx-line.png",
  "MN-307": "assets/ring-opal-lune.png",
  "MN-309": "assets/ring-jade-imperial.png",
  "MN-310": "assets/ring-opal-lune.png",
  "MN-311": "assets/bracelet-citrine-beam.png",
  "MN-312": "assets/necklace-onyx-line.png",
  "MN-401": "assets/earrings-paraiba-cascade.png",
  "MN-402": "assets/ring-ruby-noire.png",
  "MN-403": "assets/necklace-pearl-horizon.png",
  "MN-404": "assets/necklace-emerald-cathedral.png",
  "MN-405": "assets/necklace-onyx-line.png",
  "MN-407": "assets/bracelet-opal-drift.png",
  "MN-409": "assets/ring-jade-imperial.png",
  "MN-410": "assets/ring-opal-lune.png",
  "MN-411": "assets/bracelet-citrine-beam.png",
  "MN-412": "assets/necklace-onyx-line.png",
};

baseProducts.forEach((product) => {
  product.image = baseImageOverrides[product.code] || product.image;
});

const formatPrice = (price, currency) => {
  if (!price) return "";
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: currency || "MXN",
    maximumFractionDigits: 0,
  }).format(Number(price));
};

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const fileToDataUrl = (file) => new Promise((resolve) => {
  if (!file) {
    resolve("");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.readAsDataURL(file);
});

const showDashboard = () => {
  loginPanel.hidden = true;
  loginPanel.style.display = "none";
  dashboard.hidden = false;
  dashboard.style.display = "";
  renderEvents();
  renderProducts();
  renderCatalogManagement();
  renderTerms();
};

const showLogin = () => {
  loginPanel.hidden = false;
  loginPanel.style.display = "";
  dashboard.hidden = true;
  dashboard.style.display = "none";
};

const renderTerms = () => {
  const products = read(productKey);
  const metals = [...new Set([...defaults.metals, ...products.map((item) => item.material)])].sort();
  const gems = [...new Set([...defaults.gems, ...products.map((item) => item.gem)])].sort();
  const shapes = [...new Set([...defaults.shapes, ...products.map((item) => item.shape)])].sort();

  document.querySelector("#metal-options").innerHTML = metals.map((item) => `<option value="${item}"></option>`).join("");
  document.querySelector("#gem-options").innerHTML = gems.map((item) => `<option value="${item}"></option>`).join("");
  document.querySelector("#shape-options").innerHTML = shapes.map((item) => `<option value="${item}"></option>`).join("");
};

const renderEvents = () => {
  const events = read(eventKey);
  eventList.innerHTML = events.length
    ? events.map((event) => `
      <article class="admin-item">
        <img src="${event.image || "assets/emerald-earrings.png"}" alt="${event.title}">
        <div>
          <p class="piece-number">${event.status} · ${event.date}</p>
          <h3>${event.title}</h3>
          <p>${event.location}</p>
          <p>${event.description}</p>
        </div>
        <button class="ghost-button" type="button" data-delete-event="${event.id}">Quitar</button>
      </article>
    `).join("")
    : `<p class="admin-empty">No hay eventos agregados por administrador.</p>`;
};

const renderProducts = () => {
  const products = read(productKey);
  productList.innerHTML = products.length
    ? products.map((product) => `
      <article class="admin-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <p class="piece-number">${product.code} · ${product.category}</p>
          <h3>${product.name}</h3>
          ${product.price ? `<p>${formatPrice(product.price, product.currency)}</p>` : ""}
          <p>${product.material} · ${product.gem} · ${product.shape}</p>
          <p>${product.description}</p>
        </div>
        <button class="ghost-button" type="button" data-delete-product="${product.id}">Quitar</button>
      </article>
    `).join("")
    : `<p class="admin-empty">No hay articulos cargados por administrador.</p>`;
};

const renderCatalogManagement = () => {
  const hidden = read(hiddenProductKey);
  const customProducts = read(productKey).map((product) => ({ ...product, source: "admin" }));
  const allProducts = [...baseProducts, ...customProducts];

  catalogList.innerHTML = allProducts.length
    ? allProducts.map((product) => {
      const isHidden = hidden.includes(product.code);
      const action = product.source === "base"
        ? `<button class="ghost-button" type="button" data-toggle-base="${product.code}">${isHidden ? "Restaurar" : "Ocultar"}</button>`
        : `<button class="ghost-button" type="button" data-delete-product="${product.id}">Quitar</button>`;
      return `
        <article class="admin-item ${isHidden ? "is-muted" : ""}">
          <img src="${product.image}" alt="${product.name}">
          <div>
            <p class="piece-number">${product.code} · ${product.category} · ${product.source === "base" ? "base" : "admin"}</p>
            <h3>${product.name}</h3>
            <p>${product.material} · ${product.gem} · ${product.shape}</p>
            <p>${isHidden ? "Oculto del catalogo publico." : "Visible en catalogo publico."}</p>
          </div>
          ${action}
        </article>
      `;
    }).join("")
    : `<p class="admin-empty">No hay articulos para gestionar.</p>`;
};

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const user = document.querySelector("#admin-user").value.trim();
  const pass = document.querySelector("#admin-pass").value.trim();

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    sessionStorage.setItem("mn_admin", "true");
    showDashboard();
    return;
  }

  loginMessage.textContent = "Usuario o contrasena incorrectos.";
});

logoutButton.addEventListener("click", () => {
  sessionStorage.removeItem("mn_admin");
  showLogin();
});

adminTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-admin-tab]");
  if (!button) return;

  document.querySelectorAll(".admin-tabs .filter-tab").forEach((tab) => tab.classList.remove("is-active"));
  button.classList.add("is-active");

  panels.forEach((panel) => panel.classList.remove("is-active"));
  document.querySelector(`#panel-${button.dataset.adminTab}`).classList.add("is-active");
});

eventForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(eventForm);
  const image = await fileToDataUrl(form.get("image"));
  const events = read(eventKey);

  events.unshift({
    id: crypto.randomUUID(),
    title: form.get("title"),
    status: form.get("status"),
    date: form.get("date"),
    location: form.get("location"),
    description: form.get("description"),
    image,
  });

  write(eventKey, events);
  eventForm.reset();
  renderEvents();
});

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(productForm);
  const image = await fileToDataUrl(form.get("image"));
  const fallbackImage = form.get("category") === "aretes" ? "assets/emerald-earrings.png" : form.get("category") === "collares" ? "assets/hero-necklace.png" : "assets/macro-ring.png";
  const products = read(productKey);
  const price = form.get("price");

  products.unshift({
    id: crypto.randomUUID(),
    category: form.get("category"),
    code: form.get("code"),
    name: form.get("name"),
    material: form.get("material").toLowerCase(),
    gem: form.get("gem").toLowerCase(),
    shape: form.get("shape").toLowerCase(),
    price: price ? Number(price) : null,
    currency: form.get("currency"),
    availability: form.get("availability") === "true",
    description: form.get("description"),
    image: image || fallbackImage,
  });

  write(productKey, products);
  productForm.reset();
  renderProducts();
  renderCatalogManagement();
  renderTerms();
});

eventList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-event]");
  if (!button) return;
  write(eventKey, read(eventKey).filter((item) => item.id !== button.dataset.deleteEvent));
  renderEvents();
});

productList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-product]");
  if (!button) return;
  write(productKey, read(productKey).filter((item) => item.id !== button.dataset.deleteProduct));
  renderProducts();
  renderCatalogManagement();
  renderTerms();
});

catalogList.addEventListener("click", (event) => {
  const toggleButton = event.target.closest("[data-toggle-base]");
  const deleteButton = event.target.closest("[data-delete-product]");

  if (toggleButton) {
    const code = toggleButton.dataset.toggleBase;
    const hidden = read(hiddenProductKey);
    const nextHidden = hidden.includes(code) ? hidden.filter((item) => item !== code) : [...hidden, code];
    write(hiddenProductKey, nextHidden);
    renderCatalogManagement();
    return;
  }

  if (deleteButton) {
    write(productKey, read(productKey).filter((item) => item.id !== deleteButton.dataset.deleteProduct));
    renderProducts();
    renderCatalogManagement();
    renderTerms();
  }
});

if (sessionStorage.getItem("mn_admin") === "true") {
  showDashboard();
} else {
  showLogin();
}
