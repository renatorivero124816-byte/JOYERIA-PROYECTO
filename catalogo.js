const categories = {
  anillos: {
    title: "Anillos",
    intro: "Anillos de alta joyeria con gemas seleccionadas por profundidad, fuego y rareza.",
  },
  aretes: {
    title: "Aretes",
    intro: "Pares escultoricos creados para presencia silenciosa y absoluta precision.",
  },
  collares: {
    title: "Collares",
    intro: "Collares de maison concebidos como piezas centrales de coleccion privada.",
  },
  pulseras: {
    title: "Pulseras",
    intro: "Pulseras de atelier, brazaletes y piezas articuladas con construccion escultorica.",
  },
};

const defaultPieces = [
  { category: "anillos", code: "MN-101", name: "Anillo Solstice", material: "oro rosa", gem: "diamante champagne", shape: "ovalo", availability: true, image: "assets/macro-ring.png", description: "Diamante champagne ovalado sobre oro rosa cepillado y micro pavimento lateral." },
  { category: "anillos", code: "MN-102", name: "Anillo Paraiba Veil", material: "platino", gem: "turmalina paraiba", shape: "halo flotante", availability: true, image: "assets/macro-ring.png", description: "Turmalina paraiba azul electrico suspendida dentro de un halo abierto de diamantes." },
  { category: "anillos", code: "MN-103", name: "Anillo Ruby Noire", material: "titanio negro", gem: "rubi", shape: "sello escultorico", availability: false, image: "assets/macro-ring.png", description: "Rubi sangre de pichon sobre titanio negro con filo interior de oro amarillo." },
  { category: "anillos", code: "MN-104", name: "Anillo Opale Lune", material: "oro blanco", gem: "opalo", shape: "coctel organico", availability: true, image: "assets/macro-ring.png", description: "Opalo lechoso con destellos verdes, rodeado por diamantes marquise asimetricos." },
  { category: "anillos", code: "MN-105", name: "Anillo Saphir Glacier", material: "platino", gem: "zafiro azul", shape: "trilogia", availability: true, image: "assets/macro-ring.png", description: "Zafiro azul hielo entre dos diamantes pera en una montura de platino pulido." },
  { category: "anillos", code: "MN-106", name: "Anillo Emerald Vault", material: "oro amarillo", gem: "esmeralda", shape: "arquitectonico", availability: false, image: "assets/macro-ring.png", description: "Esmeralda colombiana rectangular en estructura escalonada de oro profundo." },
  { category: "anillos", code: "MN-107", name: "Anillo Topaze Ciel", material: "oro blanco", gem: "topacio azul", shape: "abierto", availability: true, image: "assets/macro-ring.png", description: "Dos topacios azules enfrentados en un anillo abierto con diamantes invisibles." },
  { category: "anillos", code: "MN-108", name: "Anillo Onyx Marquise", material: "oro amarillo", gem: "onix", shape: "marquise", availability: true, image: "assets/macro-ring.png", description: "Onix negro marquise con contorno de diamantes amarillos calibrados." },
  { category: "anillos", code: "MN-109", name: "Anillo Tanzanite Smoke", material: "platino", gem: "tanzanita", shape: "bypass", availability: false, image: "assets/macro-ring.png", description: "Tanzanita violeta en composicion bypass con sombra de diamantes grises." },
  { category: "anillos", code: "MN-110", name: "Anillo Citrine Sun", material: "oro amarillo", gem: "citrino", shape: "coctel radial", availability: true, image: "assets/macro-ring.png", description: "Citrino dorado en corte esmeralda con rayos de diamantes blancos." },
  { category: "anillos", code: "MN-111", name: "Anillo Pearl Orbit", material: "oro rosa", gem: "perla akoya", shape: "orbital", availability: true, image: "assets/macro-ring.png", description: "Perla akoya suspendida por un arco de oro rosa y diamantes diminutos." },
  { category: "anillos", code: "MN-112", name: "Anillo Jade Imperial", material: "oro amarillo", gem: "jade", shape: "sello oval", availability: false, image: "assets/macro-ring.png", description: "Jade verde intenso sobre sello oval con hombros de diamantes baguette." },

  { category: "aretes", code: "MN-201", name: "Aretes Cascade Paraiba", material: "oro blanco", gem: "turmalina paraiba", shape: "cascada", availability: true, image: "assets/emerald-earrings.png", description: "Tres turmalinas paraiba descienden entre diamantes redondos de luz fria." },
  { category: "aretes", code: "MN-202", name: "Aretes Ruby Flame", material: "oro amarillo", gem: "rubi", shape: "ear climber", availability: false, image: "assets/emerald-earrings.png", description: "Rubies ovalados suben por el lobulo como flama contenida en oro pulido." },
  { category: "aretes", code: "MN-203", name: "Aretes Pearl Column", material: "platino", gem: "perla akoya", shape: "columna", availability: true, image: "assets/emerald-earrings.png", description: "Perlas akoya suspendidas bajo columnas de diamantes baguette." },
  { category: "aretes", code: "MN-204", name: "Aretes Emerald Wing", material: "oro amarillo", gem: "esmeralda", shape: "ala", availability: true, image: "assets/emerald-earrings.png", description: "Esmeraldas cuadradas flanqueadas por alas de diamantes trapezoidales." },
  { category: "aretes", code: "MN-205", name: "Aretes Onyx Nocturne", material: "titanio negro", gem: "onix", shape: "boton", availability: true, image: "assets/emerald-earrings.png", description: "Botones de onix con borde de diamantes negros y cierre oculto." },
  { category: "aretes", code: "MN-206", name: "Aretes Sapphire Rain", material: "oro blanco", gem: "zafiro azul", shape: "lluvia", availability: false, image: "assets/emerald-earrings.png", description: "Zafiros azules en gotas articuladas con diamantes puntuales." },
  { category: "aretes", code: "MN-207", name: "Aretes Opal Mist", material: "oro rosa", gem: "opalo", shape: "gota suave", availability: true, image: "assets/emerald-earrings.png", description: "Opalos iridiscentes en montura rosa con halo casi invisible." },
  { category: "aretes", code: "MN-208", name: "Aretes Diamond Arc", material: "platino", gem: "diamante", shape: "arco", availability: true, image: "assets/emerald-earrings.png", description: "Arcos de diamantes en diferentes cortes con equilibrio asimetrico." },
  { category: "aretes", code: "MN-209", name: "Aretes Jade Salon", material: "oro amarillo", gem: "jade", shape: "clip", availability: false, image: "assets/emerald-earrings.png", description: "Jade imperial tallado en clip de salon con diamantes amarillos." },
  { category: "aretes", code: "MN-210", name: "Aretes Tanzanite Dusk", material: "oro blanco", gem: "tanzanita", shape: "colgante corto", availability: true, image: "assets/emerald-earrings.png", description: "Tanzanitas violetas con diamantes grises en movimiento corto." },
  { category: "aretes", code: "MN-211", name: "Aretes Citrine Halo", material: "oro amarillo", gem: "citrino", shape: "halo cuadrado", availability: true, image: "assets/emerald-earrings.png", description: "Citrinos cuadrados rodeados por diamantes blancos en halo geometric." },
  { category: "aretes", code: "MN-212", name: "Aretes Spinel Noir", material: "titanio negro", gem: "espinela", shape: "clip escultorico", availability: false, image: "assets/emerald-earrings.png", description: "Espinelas negras con relieve de titanio y lineas de oro rosa." },

  { category: "collares", code: "MN-301", name: "Collar Aurora Paraiba", material: "platino", gem: "turmalina paraiba", shape: "riviera degradada", availability: true, image: "assets/hero-necklace.png", description: "Riviera de turmalinas paraiba con diamantes en degradado luminoso." },
  { category: "collares", code: "MN-302", name: "Collar Ruby Opera", material: "oro amarillo", gem: "rubi", shape: "plastron", availability: false, image: "assets/hero-necklace.png", description: "Plastron de rubies ovalados y diamantes pera para una presencia teatral." },
  { category: "collares", code: "MN-303", name: "Collar Pearl Horizon", material: "oro blanco", gem: "perla akoya", shape: "collar largo", availability: true, image: "assets/hero-necklace.png", description: "Perlas akoya graduadas con estaciones de diamantes en oro blanco." },
  { category: "collares", code: "MN-304", name: "Collar Emerald Cathedral", material: "oro amarillo", gem: "esmeralda", shape: "gargantilla arquitectonica", availability: true, image: "assets/hero-necklace.png", description: "Esmeraldas rectangulares colocadas como vitrales sobre oro articulado." },
  { category: "collares", code: "MN-305", name: "Collar Onyx Line", material: "titanio negro", gem: "onix", shape: "choker", availability: true, image: "assets/hero-necklace.png", description: "Choker de onix negro con diamantes blancos incrustados en ritmo minimo." },
  { category: "collares", code: "MN-306", name: "Collar Sapphire Tide", material: "platino", gem: "zafiro azul", shape: "ola", availability: false, image: "assets/hero-necklace.png", description: "Zafiros azules en curva de ola con diamantes marquise intercalados." },
  { category: "collares", code: "MN-307", name: "Collar Opal Halo", material: "oro rosa", gem: "opalo", shape: "medallon", availability: true, image: "assets/hero-necklace.png", description: "Medallon de opalo con halo de diamantes champagne y cadena fina." },
  { category: "collares", code: "MN-308", name: "Collar Diamond Frost", material: "oro blanco", gem: "diamante", shape: "gargantilla nieve", availability: true, image: "assets/hero-necklace.png", description: "Diamantes de talla mixta construyen una superficie de nieve controlada." },
  { category: "collares", code: "MN-309", name: "Collar Jade Dynasty", material: "oro amarillo", gem: "jade", shape: "collar articulado", availability: false, image: "assets/hero-necklace.png", description: "Jade verde imperial articulado con diamantes amarillos y cierre oculto." },
  { category: "collares", code: "MN-310", name: "Collar Tanzanite Veil", material: "platino", gem: "tanzanita", shape: "velo", availability: true, image: "assets/hero-necklace.png", description: "Tanzanitas en caida de velo con diamantes grises de transicion." },
  { category: "collares", code: "MN-311", name: "Collar Citrine Soleil", material: "oro amarillo", gem: "citrino", shape: "solar", availability: true, image: "assets/hero-necklace.png", description: "Citrinos dorados radiantes alrededor de una pieza central escultorica." },
  { category: "collares", code: "MN-312", name: "Collar Spinel Midnight", material: "titanio negro", gem: "espinela", shape: "gargantilla rigida", availability: false, image: "assets/hero-necklace.png", description: "Espinelas negras sobre titanio con lineas delgadas de diamantes blancos." },

  { category: "pulseras", code: "MN-401", name: "Pulsera Paraiba Line", material: "oro blanco", gem: "turmalina paraiba", shape: "tennis", availability: true, image: "assets/emerald-earrings.png", description: "Pulsera tennis con turmalinas paraiba y diamantes blancos alternados." },
  { category: "pulseras", code: "MN-402", name: "Pulsera Ruby Cuff", material: "oro amarillo", gem: "rubi", shape: "cuff", availability: false, image: "assets/macro-ring.png", description: "Cuff de oro amarillo con rubies cabujon y diamantes en bordes internos." },
  { category: "pulseras", code: "MN-403", name: "Pulsera Pearl Chain", material: "oro rosa", gem: "perla akoya", shape: "cadena", availability: true, image: "assets/hero-necklace.png", description: "Cadena de oro rosa con perlas akoya flotando en intervalos irregulares." },
  { category: "pulseras", code: "MN-404", name: "Pulsera Emerald Gate", material: "oro amarillo", gem: "esmeralda", shape: "brazalete bisagra", availability: true, image: "assets/emerald-earrings.png", description: "Brazalete con esmeraldas rectangulares y bisagra invisible de atelier." },
  { category: "pulseras", code: "MN-405", name: "Pulsera Onyx Ribbon", material: "titanio negro", gem: "onix", shape: "cinta", availability: true, image: "assets/macro-ring.png", description: "Cinta de titanio negro con onix pulido y una linea minima de diamantes." },
  { category: "pulseras", code: "MN-406", name: "Pulsera Sapphire Orbit", material: "platino", gem: "zafiro azul", shape: "orbital", availability: false, image: "assets/hero-necklace.png", description: "Zafiros azules orbitan un brazalete abierto de platino satinado." },
  { category: "pulseras", code: "MN-407", name: "Pulsera Opal Drift", material: "oro rosa", gem: "opalo", shape: "articulada", availability: true, image: "assets/emerald-earrings.png", description: "Opalos ovales articulados con diamantes champagne entre cada modulo." },
  { category: "pulseras", code: "MN-408", name: "Pulsera Diamond Mesh", material: "oro blanco", gem: "diamante", shape: "malla", availability: true, image: "assets/macro-ring.png", description: "Malla flexible de oro blanco con diamantes en cortes mixtos." },
  { category: "pulseras", code: "MN-409", name: "Pulsera Jade Coil", material: "oro amarillo", gem: "jade", shape: "espiral", availability: false, image: "assets/hero-necklace.png", description: "Espiral de oro amarillo con jade pulido y cierre escondido." },
  { category: "pulseras", code: "MN-410", name: "Pulsera Tanzanite Night", material: "platino", gem: "tanzanita", shape: "tennis doble", availability: true, image: "assets/emerald-earrings.png", description: "Doble linea de tanzanitas y diamantes grises en platino." },
  { category: "pulseras", code: "MN-411", name: "Pulsera Citrine Beam", material: "oro amarillo", gem: "citrino", shape: "rayos", availability: true, image: "assets/macro-ring.png", description: "Citrinos rectangulares dispuestos como rayos sobre oro pulido." },
  { category: "pulseras", code: "MN-412", name: "Pulsera Spinel Secret", material: "titanio negro", gem: "espinela", shape: "brazalete secreto", availability: false, image: "assets/hero-necklace.png", description: "Espinelas negras con cierre secreto y una linea interior de oro rosa." },
];

const samplePrices = {
  "MN-101": { price: 1480000, currency: "MXN" },
  "MN-102": { price: 76000, currency: "USD" },
  "MN-104": { price: 54000, currency: "EUR" },
  "MN-105": { price: 49000, currency: "GBP" },
  "MN-106": { price: 1620000, currency: "MXN" },
  "MN-108": { price: 38000, currency: "EUR" },
  "MN-110": { price: 890000, currency: "MXN" },
  "MN-111": { price: 31000, currency: "USD" },
  "MN-201": { price: 68000, currency: "EUR" },
  "MN-203": { price: 41000, currency: "GBP" },
  "MN-204": { price: 1180000, currency: "MXN" },
  "MN-205": { price: 29000, currency: "USD" },
  "MN-207": { price: 36000, currency: "EUR" },
  "MN-208": { price: 970000, currency: "MXN" },
  "MN-210": { price: 44000, currency: "GBP" },
  "MN-301": { price: 155000, currency: "EUR" },
  "MN-303": { price: 94000, currency: "USD" },
  "MN-304": { price: 2450000, currency: "MXN" },
  "MN-305": { price: 73000, currency: "GBP" },
  "MN-307": { price: 88000, currency: "EUR" },
  "MN-308": { price: 2750000, currency: "MXN" },
  "MN-310": { price: 112000, currency: "USD" },
  "MN-401": { price: 56000, currency: "EUR" },
  "MN-403": { price: 720000, currency: "MXN" },
  "MN-404": { price: 39000, currency: "GBP" },
  "MN-405": { price: 33000, currency: "USD" },
  "MN-407": { price: 47000, currency: "EUR" },
  "MN-408": { price: 1380000, currency: "MXN" },
  "MN-410": { price: 52000, currency: "GBP" },
};

const imageOverrides = {
  "MN-101": "assets/macro-ring.png",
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
  "MN-204": "assets/emerald-earrings.png",
  "MN-205": "assets/necklace-onyx-line.png",
  "MN-206": "assets/earrings-paraiba-cascade.png",
  "MN-207": "assets/ring-opal-lune.png",
  "MN-208": "assets/macro-ring.png",
  "MN-209": "assets/ring-jade-imperial.png",
  "MN-210": "assets/ring-opal-lune.png",
  "MN-211": "assets/bracelet-citrine-beam.png",
  "MN-212": "assets/necklace-onyx-line.png",
  "MN-301": "assets/earrings-paraiba-cascade.png",
  "MN-302": "assets/ring-ruby-noire.png",
  "MN-303": "assets/necklace-pearl-horizon.png",
  "MN-304": "assets/necklace-emerald-cathedral.png",
  "MN-305": "assets/necklace-onyx-line.png",
  "MN-306": "assets/hero-necklace.png",
  "MN-307": "assets/ring-opal-lune.png",
  "MN-308": "assets/hero-necklace.png",
  "MN-309": "assets/ring-jade-imperial.png",
  "MN-310": "assets/ring-opal-lune.png",
  "MN-311": "assets/bracelet-citrine-beam.png",
  "MN-312": "assets/necklace-onyx-line.png",
  "MN-401": "assets/earrings-paraiba-cascade.png",
  "MN-402": "assets/ring-ruby-noire.png",
  "MN-403": "assets/necklace-pearl-horizon.png",
  "MN-404": "assets/necklace-emerald-cathedral.png",
  "MN-405": "assets/necklace-onyx-line.png",
  "MN-406": "assets/hero-necklace.png",
  "MN-407": "assets/bracelet-opal-drift.png",
  "MN-408": "assets/macro-ring.png",
  "MN-409": "assets/ring-jade-imperial.png",
  "MN-410": "assets/ring-opal-lune.png",
  "MN-411": "assets/bracelet-citrine-beam.png",
  "MN-412": "assets/necklace-onyx-line.png",
};

const readStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

const formatPrice = (price, currency) => {
  if (!price) return "";
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: currency || "MXN",
    maximumFractionDigits: 0,
  }).format(Number(price));
};

const customPieces = readStorage("mn_products");
const hiddenPieces = readStorage("mn_hidden_products");
const pricedDefaultPieces = defaultPieces.map((piece) => ({
  ...piece,
  ...samplePrices[piece.code],
  image: imageOverrides[piece.code] || piece.image,
}));
const pieces = [...pricedDefaultPieces, ...customPieces].filter((piece) => !hiddenPieces.includes(piece.code));
const params = new URLSearchParams(window.location.search);
let activeCategory = categories[params.get("categoria")] ? params.get("categoria") : "anillos";

const title = document.querySelector("#catalogue-title");
const intro = document.querySelector("#catalogue-intro");
const tabs = document.querySelector("#category-tabs");
const grid = document.querySelector("#catalogue-grid");
const count = document.querySelector("#result-count");
const materialFilter = document.querySelector("#material-filter");
const gemFilter = document.querySelector("#gem-filter");
const shapeFilter = document.querySelector("#shape-filter");
const availableFilter = document.querySelector("#available-filter");
const clearFilters = document.querySelector("#clear-filters");

const fillOptions = (select, values, allLabel) => {
  const current = select.value || "todos";
  select.innerHTML = `<option value="todos">${allLabel}</option>` + values
    .map((value) => `<option value="${value}">${value}</option>`)
    .join("");
  select.value = [...values, "todos"].includes(current) ? current : "todos";
};

const updateFilterOptions = () => {
  const categoryPieces = pieces.filter((piece) => piece.category === activeCategory);
  fillOptions(materialFilter, [...new Set(categoryPieces.map((piece) => piece.material))].sort(), "Todos");
  fillOptions(gemFilter, [...new Set(categoryPieces.map((piece) => piece.gem))].sort(), "Todas");
  fillOptions(shapeFilter, [...new Set(categoryPieces.map((piece) => piece.shape).filter(Boolean))].sort(), "Todas");
};

const renderTabs = () => {
  tabs.innerHTML = Object.entries(categories)
    .map(([key, category]) => {
      const selected = key === activeCategory ? "is-active" : "";
      return `<button class="filter-tab ${selected}" type="button" data-category="${key}">${category.title}</button>`;
    })
    .join("");
};

const renderCatalogue = () => {
  const material = materialFilter.value;
  const gem = gemFilter.value;
  const shape = shapeFilter.value;
  const onlyAvailable = availableFilter.checked;
  const category = categories[activeCategory];

  title.textContent = category.title;
  intro.textContent = category.intro;

  const filtered = pieces.filter((piece) => {
    const matchesCategory = piece.category === activeCategory;
    const matchesMaterial = material === "todos" || piece.material === material;
    const matchesGem = gem === "todos" || piece.gem === gem;
    const matchesShape = shape === "todos" || piece.shape === shape;
    const matchesAvailability = !onlyAvailable || piece.availability;
    return matchesCategory && matchesMaterial && matchesGem && matchesShape && matchesAvailability;
  });

  count.textContent = `${filtered.length} ${filtered.length === 1 ? "pieza" : "piezas"}`;

  grid.innerHTML = filtered.length
    ? filtered.map((piece) => `
      <article class="catalogue-card">
        <img src="${piece.image}" alt="${piece.name}">
        <div class="catalogue-card-body">
          <p class="piece-number">${piece.code}</p>
          <h2>${piece.name}</h2>
          ${piece.price ? `<p class="catalogue-price">${formatPrice(piece.price, piece.currency)}</p>` : ""}
          <p>${piece.description}</p>
          <dl>
            <div><dt>Material</dt><dd>${piece.material}</dd></div>
            <div><dt>Gema</dt><dd>${piece.gem}</dd></div>
            <div><dt>Forma</dt><dd>${piece.shape || "atelier"}</dd></div>
            <div><dt>Acceso</dt><dd>${piece.availability ? "Cita disponible" : "Lista privada"}</dd></div>
          </dl>
          <a class="quiet-link" href="index.html#cita">Solicitar informacion</a>
        </div>
      </article>
    `).join("")
    : `<div class="empty-state">
        <p class="kicker">Sin resultados</p>
        <h2>No hay piezas con esos filtros.</h2>
        <p>Ajusta la seleccion para revisar otra parte de la coleccion privada.</p>
      </div>`;
};

tabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  window.history.replaceState(null, "", `catalogo.html?categoria=${activeCategory}`);
  materialFilter.value = "todos";
  gemFilter.value = "todos";
  shapeFilter.value = "todos";
  renderTabs();
  updateFilterOptions();
  renderCatalogue();
});

[materialFilter, gemFilter, shapeFilter, availableFilter].forEach((filter) => {
  filter.addEventListener("change", renderCatalogue);
});

clearFilters.addEventListener("click", () => {
  materialFilter.value = "todos";
  gemFilter.value = "todos";
  shapeFilter.value = "todos";
  availableFilter.checked = false;
  renderCatalogue();
});

renderTabs();
updateFilterOptions();
renderCatalogue();
