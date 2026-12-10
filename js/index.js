const links = document.querySelectorAll(".nav-links a[href^='#']");
const sections = document.querySelectorAll("main section[id]");
const theme = document.querySelector("#theme-toggle-button");
const filters = document.querySelectorAll(".portfolio-filter");
const items = document.querySelectorAll(".portfolio-item");
const track = document.querySelector("#testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const sidebar = document.querySelector("#settings-sidebar");
const settingsButton = document.querySelector("#settings-toggle");
const fonts = document.querySelectorAll(".font-option");
const topButton = document.querySelector("#scroll-to-top");
let slide = 0;

window.addEventListener("scroll", () => {
  let current = "hero-section";
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 150) current = section.id;
  });
  links.forEach((link) => link.classList.toggle("active", link.hash === "#" + current));
  topButton.classList.toggle("invisible", scrollY < 400);
  topButton.classList.toggle("opacity-0", scrollY < 400);
  topButton.classList.toggle("visible", scrollY >= 400);
  topButton.classList.toggle("opacity-100", scrollY >= 400);
});

theme.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  theme.setAttribute("aria-pressed", document.documentElement.classList.contains("dark"));
});

filters.forEach((filter) => filter.addEventListener("click", () => {
  filters.forEach((button) => {
    button.classList.toggle("active", button === filter);
    button.setAttribute("aria-pressed", button === filter);
  });
  items.forEach((item) => item.hidden = filter.dataset.filter !== "all" && item.dataset.category !== filter.dataset.filter);
}));

const showSlide = () => {
  const visible = innerWidth >= 1024 ? 3 : innerWidth >= 640 ? 2 : 1;
  slide = Math.min(slide, cards.length - visible);
  track.style.transform = "translateX(" + slide * 100 / visible + "%)";
};
document.querySelector("#next-testimonial").addEventListener("click", () => {
  const visible = innerWidth >= 1024 ? 3 : innerWidth >= 640 ? 2 : 1;
  slide = (slide + 1) % (cards.length - visible + 1);
  showSlide();
});
document.querySelector("#prev-testimonial").addEventListener("click", () => {
  const visible = innerWidth >= 1024 ? 3 : innerWidth >= 640 ? 2 : 1;
  slide = slide === 0 ? cards.length - visible : slide - 1;
  showSlide();
});
document.querySelectorAll(".carousel-indicator").forEach((button, index) => button.addEventListener("click", () => {
  slide = index;
  showSlide();
}));
window.addEventListener("resize", showSlide);

const closeSidebar = () => {
  sidebar.classList.add("translate-x-full");
  sidebar.classList.remove("translate-x-0");
  sidebar.setAttribute("aria-hidden", "true");
  settingsButton.setAttribute("aria-expanded", "false");
};
settingsButton.addEventListener("click", () => {
  sidebar.classList.toggle("translate-x-full");
  sidebar.classList.toggle("translate-x-0");
  sidebar.setAttribute("aria-hidden", sidebar.classList.contains("translate-x-full"));
  settingsButton.setAttribute("aria-expanded", sidebar.classList.contains("translate-x-0"));
});
document.querySelector("#close-settings").addEventListener("click", closeSidebar);

fonts.forEach((button) => button.addEventListener("click", () => {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-" + button.dataset.font);
  fonts.forEach((font) => {
    font.classList.toggle("active", font === button);
    font.setAttribute("aria-checked", font === button);
  });
}));

const colorGrid = document.querySelector("#theme-colors-grid");
["#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f97316", "#14b8a6", "#0ea5e9", "#22c55e"].forEach((color) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "w-10 h-10 rounded-full border-2 border-white shadow";
  button.style.backgroundColor = color;
  button.setAttribute("aria-label", color);
  button.addEventListener("click", () => document.documentElement.style.setProperty("--color-primary", color));
  colorGrid.append(button);
});
document.querySelector("#reset-settings").addEventListener("click", () => {
  document.documentElement.classList.add("dark");
  document.documentElement.style.removeProperty("--color-primary");
  document.body.classList.remove("font-alexandria", "font-cairo");
  document.body.classList.add("font-tajawal");
});
topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
showSlide();
