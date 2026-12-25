/* =========================================================
   THE SANJEEVANI LIBRARY — main.js
   Single editable CONFIG at the top. Change content there.
   ========================================================= */

const CONFIG = {
  // -------- FACILITIES (editable demo content) --------
  facilities: [
    {
      title: "Comfortable Study Space",
      text: "Editable placeholder — describe the study space here.",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Individual Study Seating",
      text: "Editable placeholder — describe individual seating here.",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Reading Environment",
      text: "Editable placeholder — describe the reading environment here.",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Lighting and Ambience",
      text: "Editable placeholder — describe lighting and ambience here.",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Learning Resources",
      text: "Editable placeholder — describe learning resources here.",
      image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Student-Friendly Environment",
      text: "Editable placeholder — describe the student-friendly environment here.",
      image: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?auto=format&fit=crop&w=1400&q=80",
    },
  ],

  // -------- MEMBERSHIP (editable placeholders — no invented prices) --------
  plans: [
    {
      name: "[Membership Plan Name]",
      price: "[Price]",
      duration: "[Duration]",
      features: ["[Confirmed Benefit]", "[Confirmed Benefit]", "[Confirmed Benefit]"],
      featured: false,
    },
    {
      name: "[Membership Plan Name]",
      price: "[Price]",
      duration: "[Duration]",
      features: [
        "[Confirmed Benefit]",
        "[Confirmed Benefit]",
        "[Confirmed Benefit]",
        "[Confirmed Benefit]",
      ],
      featured: true,
    },
    {
      name: "[Membership Plan Name]",
      price: "[Price]",
      duration: "[Duration]",
      features: ["[Confirmed Benefit]", "[Confirmed Benefit]", "[Confirmed Benefit]"],
      featured: false,
    },
  ],

  // -------- GALLERY (temporary demo images — easy to replace) --------
  gallery: [
    "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1400&q=80",
  ],

  // -------- TESTIMONIALS (clearly marked sample placeholders) --------
  testimonials: [
    {
      quote: "[Editable sample testimonial placeholder — replace with a real, approved student experience.]",
      name: "[Student Name]",
      role: "[Course / Occupation]",
    },
    {
      quote: "[Editable sample testimonial placeholder — replace with a real, approved student experience.]",
      name: "[Student Name]",
      role: "[Course / Occupation]",
    },
    {
      quote: "[Editable sample testimonial placeholder — replace with a real, approved student experience.]",
      name: "[Student Name]",
      role: "[Course / Occupation]",
    },
  ],

  // -------- FAQ (editable placeholders) --------
  faq: [
    {
      q: "How can I join The Sanjeevani Library?",
      a: "[Editable placeholder — describe the joining process once confirmed.]",
    },
    {
      q: "What membership options are available?",
      a: "[Editable placeholder — list confirmed membership options once available.]",
    },
    {
      q: "What are the library timings?",
      a: "[Editable placeholder — confirm and insert the library timings here.]",
    },
    {
      q: "Where is the library located?",
      a: "[Editable placeholder — insert the confirmed library address here.]",
    },
    {
      q: "How can I enquire about membership?",
      a: "[Editable placeholder — insert the confirmed enquiry method here.]",
    },
  ],

  // -------- CONTACT DETAILS (editable placeholders) --------
  contact: {
    address: "[Library Address Placeholder]",
    phone: "[Contact Number Placeholder]",
    whatsapp: "[WhatsApp Number Placeholder]",
    whatsappNumber: "910000000000", // no '+' or spaces — used for wa.me link
    hours: "[Opening Hours Placeholder]",
  },
};

/* =========================================================
   INITIALISE
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initNavbar();
  initMobileMenu();
  initReveal();
  renderFacilities();
  renderPlans();
  renderGallery();
  initLightbox();
  renderTestimonials();
  initSlider();
  renderFaq();
  initAccordion();
  initContactInfo();
  initWhatsApp();
  initContactForm();
});

/* ---------- Year ---------- */
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- Navbar scroll state ---------- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const links  = document.getElementById("navLinks");

  const close = () => {
    toggle.classList.remove("open");
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", () => {
    const open = !links.classList.contains("open");
    toggle.classList.toggle("open", open);
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || "0", 10);
          setTimeout(() => entry.target.classList.add("visible"), delay);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Render facilities ---------- */
function renderFacilities() {
  const grid = document.getElementById("facilitiesGrid");
  if (!grid) return;
  grid.innerHTML = CONFIG.facilities
    .map(
      (f) => `
      <article class="facility-card reveal">
        <div class="facility-image">
          <img src="${f.image}" alt="${escapeHtml(f.title)}" loading="lazy" />
        </div>
        <div class="facility-body">
          <h3>${escapeHtml(f.title)}</h3>
          <p>${escapeHtml(f.text)}</p>
        </div>
      </article>`
    )
    .join("");
  reobserveReveals(grid);
}

/* ---------- Render membership plans ---------- */
function renderPlans() {
  const grid = document.getElementById("plansGrid");
  if (!grid) return;
  grid.innerHTML = CONFIG.plans
    .map(
      (p) => `
      <article class="plan-card reveal ${p.featured ? "featured" : ""}">
        ${p.featured ? '<span class="plan-badge">Recommended</span>' : ""}
        <h3>${escapeHtml(p.name)}</h3>
        <div class="plan-price">
          <strong>${escapeHtml(p.price)}</strong>
          <span>/ ${escapeHtml(p.duration)}</span>
        </div>
        <div class="hairline"></div>
        <ul class="plan-features">
          ${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
        </ul>
        <a href="#contact" class="btn ${p.featured ? "btn-primary" : "btn-ghost"}">Enquire Now</a>
      </article>`
    )
    .join("");
  reobserveReveals(grid);
}

/* ---------- Render gallery ---------- */
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  grid.innerHTML = CONFIG.gallery
    .map(
      (src, i) => `
      <div class="gallery-item reveal" data-index="${i}" role="button" tabindex="0"
           aria-label="Open gallery image ${i + 1}">
        <img src="${src}" alt="Library gallery image ${i + 1}" loading="lazy" />
      </div>`
    )
    .join("");
  reobserveReveals(grid);
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const lb    = document.getElementById("lightbox");
  const img   = document.getElementById("lbImage");
  const close = document.getElementById("lbClose");
  const prev  = document.getElementById("lbPrev");
  const next  = document.getElementById("lbNext");
  let current = 0;

  function open(i) {
    current = (i + CONFIG.gallery.length) % CONFIG.gallery.length;
    img.src = CONFIG.gallery[current];
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("galleryGrid")?.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (item) open(parseInt(item.dataset.index, 10));
  });
  document.getElementById("galleryGrid")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const item = e.target.closest(".gallery-item");
      if (item) { e.preventDefault(); open(parseInt(item.dataset.index, 10)); }
    }
  });

  close.addEventListener("click", closeLb);
  prev.addEventListener("click", () => open(current - 1));
  next.addEventListener("click", () => open(current + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") open(current + 1);
    if (e.key === "ArrowLeft")  open(current - 1);
  });
}

/* ---------- Render testimonials ---------- */
function renderTestimonials() {
  const track = document.getElementById("sliderTrack");
  if (!track) return;
  track.innerHTML = CONFIG.testimonials
    .map(
      (t) => `
      <div class="slide">
        <p class="slide-quote">“${escapeHtml(t.quote)}”</p>
        <p class="slide-name">${escapeHtml(t.name)}</p>
        <p class="slide-role">${escapeHtml(t.role)}</p>
      </div>`
    )
    .join("");
}

/* ---------- Slider ---------- */
function initSlider() {
  const track = document.getElementById("sliderTrack");
  const prev  = document.getElementById("prevSlide");
  const next  = document.getElementById("nextSlide");
  if (!track || !prev || !next) return;

  let index = 0;
  const total = CONFIG.testimonials.length;

  const update = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
  };
  prev.addEventListener("click", () => { index = (index - 1 + total) % total; update(); });
  next.addEventListener("click", () => { index = (index + 1) % total; update(); });

  // Auto-advance every 7s, pause on hover
  let timer = setInterval(() => { index = (index + 1) % total; update(); }, 7000);
  const slider = document.getElementById("testimonialSlider");
  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", () => {
    timer = setInterval(() => { index = (index + 1) % total; update(); }, 7000);
  });
}

/* ---------- Render FAQ ---------- */
function renderFaq() {
  const acc = document.getElementById("faqAccordion");
  if (!acc) return;
  acc.innerHTML = CONFIG.faq
    .map(
      (item, i) => `
      <div class="acc-item reveal" data-index="${i}">
        <button class="acc-header" aria-expanded="false">
          <span>${escapeHtml(item.q)}</span>
          <span class="acc-icon" aria-hidden="true">+</span>
        </button>
        <div class="acc-body">
          <div class="acc-body-inner">${escapeHtml(item.a)}</div>
        </div>
      </div>`
    )
    .join("");
  reobserveReveals(acc);
}

/* ---------- Accordion ---------- */
function initAccordion() {
  const acc = document.getElementById("faqAccordion");
  if (!acc) return;

  acc.addEventListener("click", (e) => {
    const header = e.target.closest(".acc-header");
    if (!header) return;
    const item = header.parentElement;
    const body = item.querySelector(".acc-body");
    const isOpen = item.classList.contains("open");

    // Close others (single-open behaviour)
    acc.querySelectorAll(".acc-item.open").forEach((other) => {
      if (other !== item) {
        other.classList.remove("open");
        other.querySelector(".acc-header").setAttribute("aria-expanded", "false");
        other.querySelector(".acc-body").style.maxHeight = null;
      }
    });

    if (isOpen) {
      item.classList.remove("open");
      header.setAttribute("aria-expanded", "false");
      body.style.maxHeight = null;
    } else {
      item.classList.add("open");
      header.setAttribute("aria-expanded", "true");
      body.style.maxHeight = body.scrollHeight + "px";
    }
  });
}

/* ---------- Contact info injection ---------- */
function initContactInfo() {
  const c = CONFIG.contact;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set("cAddress", c.address);
  set("cPhone", c.phone);
  set("cWhatsApp", c.whatsapp);
  set("cHours", c.hours);
}

/* ---------- WhatsApp CTA ---------- */
function initWhatsApp() {
  const btn = document.getElementById("whatsappBtn");
  if (!btn) return;
  const num = CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  const msg = encodeURIComponent("Hello, I would like to enquire about membership at The Sanjeevani Library.");
  btn.href = `https://wa.me/${num}?text=${msg}`;
}

/* ---------- Contact form validation ---------- */
function initContactForm() {
  const form   = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  const rules = {
    fullName: (v) => v.trim().length >= 2 || "Please enter your full name.",
    phone:    (v) => /^[+\d][\d\s\-()]{6,}$/.test(v.trim()) || "Please enter a valid phone number.",
    email:    (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Please enter a valid email address.",
    interest: (v) => v.trim() !== "" || "Please select a membership interest.",
    message:  (v) => v.trim().length >= 5 || "Please write a short message.",
  };

  const showError = (name, msg) => {
    const field = form.querySelector(`[name="${name}"]`)?.closest(".field");
    const err   = form.querySelector(`.error[data-for="${name}"]`);
    if (field) field.classList.toggle("invalid", !!msg);
    if (err) err.textContent = msg || "";
  };

  // Live validation on blur
  form.querySelectorAll("input, select, textarea").forEach((el) => {
    el.addEventListener("blur", () => {
      const rule = rules[el.name];
      if (!rule) return;
      const result = rule(el.value);
      showError(el.name, result === true ? "" : result);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    let firstInvalid = null;

    Object.keys(rules).forEach((name) => {
      const el = form.querySelector(`[name="${name}"]`);
      if (!el) return;
      const result = rules[name](el.value);
      if (result !== true) {
        valid = false;
        showError(name, result);
        if (!firstInvalid) firstInvalid = el;
      } else {
        showError(name, "");
      }
    });

    status.className = "form-status";
    status.textContent = "";

    if (!valid) {
      status.classList.add("error");
      status.textContent = "Please correct the highlighted fields and try again.";
      firstInvalid?.focus();
      return;
    }

    // Demonstration only — no backend configured
    status.classList.add("success");
    status.textContent =
      "Thank you — your enquiry has been validated. Connect a backend or form service to receive it.";
    form.reset();
    form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
  });
}

/* ---------- Helpers ---------- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function reobserveReveals(container) {
  if (!("IntersectionObserver" in window)) {
    container.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  container.querySelectorAll(".reveal:not(.visible)").forEach((el) => io.observe(el));
}