// ===== JEZIK (SR / EN) =====
const langBtn = document.getElementById("langBtn");

function setLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-sr]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
  langBtn.textContent = lang === "sr" ? "EN" : "SR";
  try { localStorage.setItem("lang", lang); } catch {}
}

let lang = "sr";
try {
  lang = localStorage.getItem("lang") ||
         (navigator.language.startsWith("sr") ? "sr" : "en");
} catch {}
setLang(lang);

langBtn.addEventListener("click", () => {
  setLang(document.documentElement.lang === "sr" ? "en" : "sr");
});

// ===== FILTER PROJEKATA =====
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle("hidden", f !== "all" && card.dataset.cat !== f);
    });
  });
});

// ===== ANIMACIJA PRI SKROLOVANJU =====
const revealEls = document.querySelectorAll(".section, .card, .skill-group");
revealEls.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// ===== GODINA U FOOTERU =====
document.getElementById("year").textContent = new Date().getFullYear();
