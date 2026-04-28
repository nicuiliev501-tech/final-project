/* ===========================
   AUTOMARKET — SCRIPT.JS
   =========================== */

"use strict";

// ── CARS DATA ──────────────────────────────────────────────────────────────
const carsData = [
  {
    id: 1, brand: "BMW", name: "Serie 5 530d", year: 2022,
    price: 42000, fuel: "Diesel", km: "38.000 km", power: "286 CP",
    badge: "Premium", badgeClass: "",
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    desc: "BMW Seria 5 530d este epitomul luxului german. Motor 3.0L diesel de 286 CP, transmisie automată 8 trepte, interior piele Nevada, pachet M Sport."
  },
  {
    id: 2, brand: "Mercedes-Benz", name: "E 220 d AMG", year: 2021,
    price: 38500, fuel: "Diesel", km: "51.000 km", power: "194 CP",
    badge: "Nou în stoc", badgeClass: "nou",
    img: "https://images.unsplash.com/photo-1617469767169-2f5f2f0c1b5c?w=600&q=80",
    desc: "Mercedes-Benz E-Class AMG Line cu dotări complete: MBUX, scaune ventilate, display digital 12.3\", pachet Night."
  },
  {
    id: 3, brand: "Audi", name: "A6 3.0 TDI Quattro", year: 2020,
    price: 34000, fuel: "Diesel", km: "62.000 km", power: "231 CP",
    badge: "Promo", badgeClass: "promo",
    img: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=600&q=80",
    desc: "Audi A6 Quattro cu tracțiune integrală, Matrix LED, Virtual Cockpit 12.3\", Bang & Olufsen sound, servicii la zi."
  },
  {
    id: 4, brand: "Tesla", name: "Model 3 Long Range", year: 2023,
    price: 45000, fuel: "Electric", km: "18.000 km", power: "358 CP",
    badge: "Nou în stoc", badgeClass: "nou",
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
    desc: "Tesla Model 3 Long Range cu autonomie 580 km, autopilot, display 15.4\", performanță excepțională 0-100 km/h în 4.4 secunde."
  },
  {
    id: 5, brand: "Porsche", name: "Cayenne 3.0 V6", year: 2019,
    price: 58000, fuel: "Benzină", km: "73.000 km", power: "340 CP",
    badge: "Premium", badgeClass: "",
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
    desc: "Porsche Cayenne sport cu PASM, panoramă electrică, PCM navigație, scaune sport adaptiv, servicii Porsche."
  },
  {
    id: 6, brand: "Volkswagen", name: "Passat B8 2.0 TDI", year: 2021,
    price: 22000, fuel: "Diesel", km: "55.000 km", power: "150 CP",
    badge: "Promo", badgeClass: "promo",
    img: "https://images.unsplash.com/photo-1617814076231-ae68be5b8cde?w=600&q=80",
    desc: "Volkswagen Passat B8 cu DSG 7 trepte, Active Info Display, ACC, lane assist, faruri LED Matrix."
  },
  {
    id: 7, brand: "Lexus", name: "IS 300h Hybrid", year: 2022,
    price: 31000, fuel: "Hybrid", km: "29.000 km", power: "223 CP",
    badge: "Premium", badgeClass: "",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
    desc: "Lexus IS 300h hibrid de ultimă generație, consum 4.5L/100km, interior Mark Levinson, garanție fabrică activă."
  },
  {
    id: 8, brand: "Toyota", name: "Camry 2.5 Hybrid", year: 2023,
    price: 35000, fuel: "Hybrid", km: "12.000 km", power: "218 CP",
    badge: "Nou în stoc", badgeClass: "nou",
    img: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80",
    desc: "Toyota Camry Hybrid cu garanție 5 ani, consum redus, display 12.3\", JBL sound system, confort de limuzină."
  },
  {
    id: 9, brand: "Range Rover", name: "Sport HSE D250", year: 2020,
    price: 67000, fuel: "Diesel", km: "48.000 km", power: "249 CP",
    badge: "Premium", badgeClass: "",
    img: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
    desc: "Range Rover Sport HSE cu Terrain Response 2, Meridian 825W, panoramă electrică, scaune masaj față-spate."
  }
];

let displayedCount = 6;
let filteredCars = [...carsData];
let favorites = new Set();

// ── LOADER ─────────────────────────────────────────────────────────────────
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hidden");
    document.body.style.overflow = "";
    initReveal();
    countStats();
  }, 1900);
  document.body.style.overflow = "hidden";
});

// ── NAVBAR SCROLL ──────────────────────────────────────────────────────────
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

// ── BURGER MENU ───────────────────────────────────────────────────────────
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  mobileMenu.classList.toggle("open");
});

document.querySelectorAll(".mm-link").forEach(link => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    mobileMenu.classList.remove("open");
  });
});

// ── CUSTOM CURSOR ─────────────────────────────────────────────────────────
const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

if (cursor && follower) {
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + "px";
    cursor.style.top = my + "px";
  });

  const lerp = (a, b, t) => a + (b - a) * t;

  const animateCursor = () => {
    fx = lerp(fx, mx, 0.12);
    fy = lerp(fy, my, 0.12);
    follower.style.left = fx + "px";
    follower.style.top = fy + "px";
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  // Scale on hover
  document.querySelectorAll("a, button, select, .car-card").forEach(el => {
    el.addEventListener("mouseenter", () => {
      cursor.style.transform = "translate(-50%, -50%) scale(2)";
      follower.style.transform = "translate(-50%, -50%) scale(1.5)";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.transform = "translate(-50%, -50%) scale(1)";
      follower.style.transform = "translate(-50%, -50%) scale(1)";
    });
  });
}

// ── COUNTER ANIMATION ─────────────────────────────────────────────────────
function countStats() {
  const counters = document.querySelectorAll(".stat-num");
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const update = () => {
      current = Math.min(current + step, target);
      counter.textContent = Math.floor(current).toLocaleString("ro-RO");
      if (current < target) requestAnimationFrame(update);
    };
    update();
  });
}

// ── CARS RENDERING ────────────────────────────────────────────────────────
function renderCars(cars, count) {
  const grid = document.getElementById("carsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const visible = cars.slice(0, count);
  if (visible.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-dim);">
      <p style="font-size:1.1rem">Nu am găsit mașini cu filtrele selectate.</p>
    </div>`;
    return;
  }

  visible.forEach((car, i) => {
    const isFav = favorites.has(car.id);
    const card = document.createElement("div");
    card.className = "car-card";
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="car-img-wrap">
        <img src="${car.img}" alt="${car.brand} ${car.name}" loading="lazy" />
        ${car.badge ? `<span class="car-badge ${car.badgeClass}">${car.badge}</span>` : ""}
        <button class="car-fav" onclick="toggleFav(event, ${car.id})" aria-label="Favorite">${isFav ? "❤️" : "🤍"}</button>
      </div>
      <div class="car-body">
        <p class="car-brand">${car.brand} · ${car.year}</p>
        <h3 class="car-name">${car.name}</h3>
        <div class="car-specs">
          <span class="car-spec">⛽ ${car.fuel}</span>
          <span class="car-spec">📍 ${car.km}</span>
          <span class="car-spec">⚡ ${car.power}</span>
        </div>
        <div class="car-footer">
          <div class="car-price">${car.price.toLocaleString("ro-RO")} <sub>€</sub></div>
          <button class="car-btn" onclick="openModal(${car.id})">Detalii</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Hide/show load more
  const loadBtn = document.getElementById("loadMoreBtn");
  if (loadBtn) {
    loadBtn.style.display = cars.length > count ? "inline-block" : "none";
  }
}

function loadMore() {
  displayedCount += 3;
  renderCars(filteredCars, displayedCount);
}

function filterCars() {
  const brand = document.getElementById("brand")?.value.toLowerCase() || "";
  const maxPrice = +document.getElementById("price")?.value || Infinity;
  const fuel = document.getElementById("fuel")?.value.toLowerCase() || "";

  filteredCars = carsData.filter(car => {
    const matchBrand = !brand || car.brand.toLowerCase() === brand;
    const matchPrice = car.price <= maxPrice;
    const matchFuel = !fuel || car.fuel.toLowerCase() === fuel;
    return matchBrand && matchPrice && matchFuel;
  });

  displayedCount = 6;
  renderCars(filteredCars, displayedCount);
}

function toggleFav(e, id) {
  e.stopPropagation();
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  renderCars(filteredCars, displayedCount);
}

// ── MODAL ─────────────────────────────────────────────────────────────────
function openModal(id) {
  const car = carsData.find(c => c.id === id);
  if (!car) return;

  const overlay = document.getElementById("modalOverlay");
  const content = document.getElementById("modalContent");

  content.innerHTML = `
    <img src="${car.img}" alt="${car.name}" class="modal-img" />
    <p class="modal-brand">${car.brand} · ${car.year}</p>
    <h2 class="modal-name">${car.name}</h2>
    <div class="modal-specs">
      <div class="ms"><div class="ms-label">Combustibil</div><div class="ms-val">${car.fuel}</div></div>
      <div class="ms"><div class="ms-label">Kilometraj</div><div class="ms-val">${car.km}</div></div>
      <div class="ms"><div class="ms-label">Putere</div><div class="ms-val">${car.power}</div></div>
    </div>
    <p class="modal-desc">${car.desc}</p>
    <div class="modal-price">${car.price.toLocaleString("ro-RO")} €</div>
    <div class="modal-actions">
      <a href="#contact" class="btn-primary" onclick="closeModal()">Contactează-ne</a>
      <button class="btn-outline" onclick="closeModal()">Înapoi</button>
    </div>
  `;

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// ── CONTACT FORM ──────────────────────────────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const successMsg = document.getElementById("formSuccess");
  if (!successMsg) return;
  successMsg.classList.add("visible");
  e.target.reset();
  setTimeout(() => successMsg.classList.remove("visible"), 5000);
}

// ── REVEAL ON SCROLL ──────────────────────────────────────────────────────
function initReveal() {
  const revealEls = document.querySelectorAll(
    ".service-card, .tcard, .ci-item, .about-content, .about-img-wrap, .contact-form, .contact-info"
  );
  revealEls.forEach(el => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach(el => observer.observe(el));
}

// ── TESTIMONIALS DOTS ─────────────────────────────────────────────────────
function initTestimonialDots() {
  const track = document.getElementById("testTrack");
  const dotsContainer = document.getElementById("testDots");
  if (!track || !dotsContainer) return;

  const cards = track.querySelectorAll(".tcard");
  cards.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "test-dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => {
      cards[i].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    });
    dotsContainer.appendChild(dot);
  });

  track.addEventListener("scroll", () => {
    const cardWidth = cards[0].offsetWidth + 24;
    const idx = Math.round(track.scrollLeft / cardWidth);
    dotsContainer.querySelectorAll(".test-dot").forEach((d, i) => {
      d.classList.toggle("active", i === idx);
    });
  });
}

// ── SMOOTH SCROLL FOR ANCHOR LINKS ────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// ── INIT ──────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderCars(filteredCars, displayedCount);
  initTestimonialDots();
});