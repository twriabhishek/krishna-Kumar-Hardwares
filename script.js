/* Krishna Kumar Hardwares */
const SHOP_CONFIG = {
  whatsappNumber: "919506937439",
  shopName: "Krishna Kumar Hardwares",
  owner: "Rahul Awasthi",
  location: "Barabanki, Uttar Pradesh"
};

const whatsappReady = () => /^\d{10,15}$/.test(SHOP_CONFIG.whatsappNumber);

function openWhatsApp(message) {
  if (!whatsappReady()) {
    alert("WhatsApp number is not configured yet. Please update SHOP_CONFIG.whatsappNumber in script.js.");
    return;
  }
  const url = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

const greeting = `Hello ${SHOP_CONFIG.shopName}, ${SHOP_CONFIG.location}.`;

document.querySelectorAll("[data-whatsapp-general]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(`${greeting} I would like to enquire with ${SHOP_CONFIG.owner} about hardware and sanitaryware. Please share the product details and the latest price.`);
  });
});

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    openWhatsApp(`${greeting} I am interested in: ${product}.\nPlease share the latest price, available brands, size and availability.`);
  });
});

document.querySelectorAll("[data-whatsapp-type]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const type = link.dataset.whatsappType;
    const message = type === "Wholesale"
      ? `${greeting} I am enquiring with ${SHOP_CONFIG.owner} for a wholesale / bulk purchase. Please share the range, bulk pricing and terms.`
      : `${greeting} I am enquiring with ${SHOP_CONFIG.owner} for a retail purchase. Please help me with options and the latest price.`;
    openWhatsApp(message);
  });
});

const themeToggle = document.getElementById("themeToggle");
const themeColor = document.getElementById("themeColor");

function syncTheme(theme, persist) {
  document.documentElement.setAttribute("data-theme", theme);
  if (persist) localStorage.setItem("kkh-theme", theme);
  const dark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeColor.setAttribute("content", dark ? "#0c161b" : "#243c48");
}

syncTheme(document.documentElement.getAttribute("data-theme") || "light", false);
themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  syncTheme(next, true);
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function setMenu(open) {
  mainNav.classList.toggle("open", open);
  document.body.classList.toggle("nav-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuToggle.addEventListener("click", () => {
  setMenu(!mainNav.classList.contains("open"));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

const filterButtons = [...document.querySelectorAll(".filter-btn")];
const productCards = [...document.querySelectorAll(".product-card")];
const searchInput = document.getElementById("productSearch");
const noResults = document.getElementById("noResults");
let activeFilter = "All";

function applyProductFilters(filter = activeFilter) {
  activeFilter = filter;
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  filterButtons.forEach((button) => {
    const active = button.dataset.filter === activeFilter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  productCards.forEach((card) => {
    const categoryMatch = activeFilter === "All" || card.dataset.category === activeFilter;
    const haystack = `${card.dataset.name} ${card.dataset.category}`.toLowerCase();
    const show = categoryMatch && (!query || haystack.includes(query));
    card.hidden = !show;
    if (show) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyProductFilters(button.dataset.filter));
});
searchInput.addEventListener("input", () => applyProductFilters());

document.querySelectorAll("[data-category-link]").forEach((card) => {
  card.addEventListener("click", () => {
    window.setTimeout(() => applyProductFilters(card.dataset.categoryLink), 60);
  });
});

const revealItems = [...document.querySelectorAll(".reveal")];
revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${(index % 4) * 70}ms`;
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const header = document.querySelector(".site-header");
const progress = document.getElementById("scrollProgress");
const navLinks = [...document.querySelectorAll(".main-nav a[href^='#']:not(.nav-cta)")];
let scrollTick = false;

function onScroll() {
  const scrolled = window.scrollY;
  header.classList.toggle("is-scrolled", scrolled > 8);
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${height > 0 ? scrolled / height : 0})`;

  const marker = scrolled + 110;
  let current = navLinks[0];
  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.offsetTop <= marker) current = link;
  });
  navLinks.forEach((link) => link.classList.toggle("active", link === current));
}

window.addEventListener("scroll", () => {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => {
    onScroll();
    scrollTick = false;
  });
}, { passive: true });

document.getElementById("year").textContent = new Date().getFullYear();
onScroll();
