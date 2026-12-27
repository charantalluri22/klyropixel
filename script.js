/**
 * KlyroPixel — Interactive Scripts
 * Pure Vanilla JavaScript (zero dependencies)
 */

/* ==========================================================================
   Configurable Site Settings
   Update these values before deploying your website.
   ========================================================================== */
const SITE_CONFIG = {
  businessName: "KlyroPixel",
  contactEmail: "hemacharantalluri@gmail.com",
  availabilityText: "Available for new projects worldwide",
  // Optional: paste your live Fiverr profile or gig URL here to display the "Hire via Fiverr" button.
  fiverrUrl: "",
  // Add your real profile URLs here; blank entries are hidden automatically so no dead links appear.
  socialLinks: {
    GitHub: "",
    LinkedIn: "",
    X: "",
    Dribbble: ""
  }
};

/* ==========================================================================
   Concept Case Studies (Self-initiated demonstrations, not paid client work)
   ========================================================================== */
const DEMO_PROJECTS = {
  nova: {
    title: "Nova Studio",
    category: "Creative Branding Agency",
    image: "./assets/nova-editorial.jpg",
    imageAlt: "Nova Studio concept — overhead editorial print books and sculptural black sphere with a coral cloth spine",
    problem:
      "Many creative agency sites rely on busy animations and cluttered grids that distract from the studio's visual craft and make key capabilities hard to scan on mobile.",
    approach:
      "Strip the interface back to strict black-and-white editorial hierarchy with a single muted coral accent. Give studio photography generous breathing room and align capabilities into a calm, scannable index.",
    highlights: [
      "Asymmetrical split hero pairing serif display typography with studio photography",
      "Restrained black, white, and coral palette suited to identity and editorial work",
      "Scannable capability strip (Identity, Print, Digital) for quick buyer orientation",
      "Desktop browser and mobile portrait showcase adapting smoothly via CSS Grid"
    ],
    tech: ["HTML5", "CSS Grid", "Vanilla JS", "Responsive Typography", "Lazy-Loaded Media"],
    palette: ["#ffffff", "#111110", "#e3e1dc", "#d95d47"]
  },
  mono: {
    title: "Mono Store",
    category: "Minimalist Fashion E-commerce",
    image: "./assets/mono-lookbook.jpg",
    imageAlt: "Mono Store concept — beige linen coat and off-white cotton shirt on a matte charcoal rack",
    problem:
      "Fashion storefronts often overwhelm shoppers with aggressive pop-ups, mismatched product crops, and noisy badges that erode trust and slow down browsing.",
    approach:
      "Build a calm, gallery-paced shopping experience in warm beige, white, and charcoal. Standardize portrait product framing so pricing, color options, and the bag action remain effortless to read.",
    highlights: [
      "Uniform product grid featuring tailored apparel and structured accessories",
      "Consistent 3:4 portrait aspect ratios for clean cross-device alignment",
      "Restrained top navigation with clear bag indicator and collection strip",
      "Focused mobile product preview highlighting photo, price, and add-to-bag CTA"
    ],
    tech: ["HTML5", "CSS3", "Responsive Product Grid", "Vanilla JS", "Semantic Markup"],
    palette: ["#faf8f5", "#e7dfd3", "#262523", "#8c8275"]
  },
  brew: {
    title: "Brew House",
    category: "Independent Coffee Shop",
    image: "./assets/brew-cafe.jpg",
    imageAlt: "Brew House concept — speckled ceramic latte and flaky croissant on a walnut table with a copper spoon",
    problem:
      "Local cafes and restaurants frequently hide menus inside unreadable PDFs and bury table reservation links, frustrating mobile visitors looking for quick details.",
    approach:
      "Lead with warm, natural morning-light photography backed by a legible dark scrim, follow immediately with an HTML menu strip of signature items, and surface a clear reservation CTA.",
    highlights: [
      "Full-bleed editorial cafe photography with contrast-tested text scrim",
      "Warm walnut brown, cream, and copper palette crafted for artisanal hospitality",
      "Scannable HTML menu strip plus clear location and opening hours bar",
      "Mobile-first reservation layout designed for quick thumb navigation"
    ],
    tech: ["HTML5", "Flexbox", "Responsive UI", "Vanilla JS", "Accessible Contrast"],
    palette: ["#241812", "#f4ece0", "#b87442", "#5c4031"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  setDynamicYear();
  initHeaderScroll();
  initMobileMenu();
  initActiveNavTracking();
  initScrollReveal();
  initProjectModal();
  initCopyEmail();
  initContactForm();
});

/* Apply Configurable Email, Availability, and Real Social Links Only */
function applySiteConfig() {
  const emailLink = document.getElementById("direct-email-link");
  const emailText = document.getElementById("direct-email-text");
  if (emailLink && emailText) {
    emailLink.href = `mailto:${SITE_CONFIG.contactEmail}`;
    emailText.textContent = SITE_CONFIG.contactEmail;
  }

  const footerEmail = document.getElementById("footer-email-link");
  if (footerEmail) {
    footerEmail.href = `mailto:${SITE_CONFIG.contactEmail}`;
    footerEmail.textContent = SITE_CONFIG.contactEmail;
  }

  const availabilityEl = document.getElementById("availability-text");
  if (availabilityEl && SITE_CONFIG.availabilityText) {
    availabilityEl.textContent = SITE_CONFIG.availabilityText;
  }

  const fiverrWrap = document.getElementById("fiverr-cta-wrap");
  const fiverrLink = document.getElementById("fiverr-cta-link");
  if (fiverrWrap && fiverrLink) {
    if (SITE_CONFIG.fiverrUrl && SITE_CONFIG.fiverrUrl.trim()) {
      fiverrLink.href = SITE_CONFIG.fiverrUrl.trim();
      fiverrWrap.hidden = false;
    } else {
      fiverrWrap.hidden = true;
    }
  }

  const socialList = document.getElementById("social-links");
  if (socialList) {
    socialList.innerHTML = "";
    const entries = Object.entries(SITE_CONFIG.socialLinks).filter(([, url]) => Boolean(url && url.trim()));
    if (entries.length > 0) {
      entries.forEach(([label, url]) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = url.trim();
        a.textContent = label;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        li.appendChild(a);
        socialList.appendChild(li);
      });
      socialList.hidden = false;
    } else {
      socialList.hidden = true;
    }
  }
}

/* One-Click Direct Email Copy */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const statusEl = document.getElementById("copy-email-status");
  if (!copyBtn || !statusEl) return;

  copyBtn.addEventListener("click", async () => {
    const email = SITE_CONFIG.contactEmail;
    try {
      await navigator.clipboard.writeText(email);
      statusEl.textContent = "Email address copied.";
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(temp);
      statusEl.textContent = ok ? "Email address copied." : `Copy manually: ${email}`;
    }
    setTimeout(() => {
      statusEl.textContent = "";
    }, 3500);
  });
}

/* Dynamic Footer Year */
function setDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* Subtle Header Border Shift on Scroll */
function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/* Accessible Mobile Navigation */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const labelEl = toggleBtn?.querySelector(".menu-label");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!toggleBtn || !mobileMenu) return;

  const closeMenu = () => {
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Open navigation menu");
    mobileMenu.setAttribute("aria-hidden", "true");
    mobileMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    if (labelEl) labelEl.textContent = "Menu";
  };

  const openMenu = () => {
    toggleBtn.setAttribute("aria-expanded", "true");
    toggleBtn.setAttribute("aria-label", "Close navigation menu");
    mobileMenu.setAttribute("aria-hidden", "false");
    mobileMenu.classList.add("open");
    document.body.classList.add("menu-open");
    if (labelEl) labelEl.textContent = "Close";
  };

  toggleBtn.addEventListener("click", () => {
    if (toggleBtn.getAttribute("aria-expanded") === "true") {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820 && mobileMenu.classList.contains("open")) {
      closeMenu();
    }
  });
}

/* Highlight Active Navigation Link While Scrolling & On Click */
function initActiveNavTracking() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  if (!sections.length || !navLinks.length) return;

  const setActive = (id) => {
    const normalized = id === "why-us" ? "about" : id;
    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", targetId === normalized);
    });
  };

  let clickLockUntil = 0;

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      if (targetId) {
        setActive(targetId);
        clickLockUntil = Date.now() + 900;
      }
    });
  });

  const updateFromScroll = () => {
    if (Date.now() < clickLockUntil) return;

    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
      setActive("contact");
      return;
    }

    const headerOffset = 140;
    let currentId = sections[0].id;

    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= headerOffset) {
        currentId = section.id;
      }
    }

    setActive(currentId);
  };

  updateFromScroll();
  window.addEventListener("scroll", updateFromScroll, { passive: true });
  window.addEventListener("resize", updateFromScroll, { passive: true });
}

/* Restrained Scroll Reveal */
function initScrollReveal() {
  const elements = Array.from(document.querySelectorAll(".reveal"));
  if (!elements.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -32px 0px"
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/* Interactive Concept Notes Modal */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const titleEl = document.getElementById("modal-title");
  const categoryEl = document.getElementById("modal-category");
  const imageEl = document.getElementById("modal-image");
  const problemEl = document.getElementById("modal-problem");
  const approachEl = document.getElementById("modal-approach");
  const highlightsEl = document.getElementById("modal-highlights");
  const techEl = document.getElementById("modal-tech");
  const paletteEl = document.getElementById("modal-palette");
  const modalCta = document.getElementById("modal-cta");

  if (!modal || !closeBtn || !titleEl || !categoryEl || !imageEl || !problemEl || !approachEl || !highlightsEl || !techEl || !paletteEl) {
    return;
  }

  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  const openModal = (key, trigger) => {
    const project = DEMO_PROJECTS[key];
    if (!project) return;

    lastTrigger = trigger;
    titleEl.textContent = project.title;
    categoryEl.textContent = project.category;
    imageEl.src = project.image;
    imageEl.alt = project.imageAlt;
    problemEl.textContent = project.problem;
    approachEl.textContent = project.approach;

    highlightsEl.innerHTML = "";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    techEl.innerHTML = "";
    project.tech.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      techEl.appendChild(li);
    });

    paletteEl.innerHTML = "";
    project.palette.forEach((hex) => {
      const wrap = document.createElement("div");
      wrap.className = "swatch-item";
      const swatch = document.createElement("span");
      swatch.className = "palette-swatch";
      swatch.style.backgroundColor = hex;
      swatch.setAttribute("aria-hidden", "true");
      const code = document.createElement("span");
      code.className = "swatch-hex";
      code.textContent = hex;
      wrap.appendChild(swatch);
      wrap.appendChild(code);
      paletteEl.appendChild(wrap);
    });

    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-project"), btn);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  if (modalCta) {
    modalCta.addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key === "Tab") {
      const focusable = Array.from(
        modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* Contact Form Validation & Honest Draft Generator */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const resultPanel = document.getElementById("form-result");
  const draftPreview = document.getElementById("draft-preview");
  const mailtoBtn = document.getElementById("mailto-draft-btn");
  const copyBtn = document.getElementById("copy-draft-btn");
  const resetBtn = document.getElementById("reset-form-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (!form || !resultPanel || !draftPreview || !mailtoBtn || !copyBtn || !resetBtn) {
    return;
  }

  const fields = {
    name: {
      input: document.getElementById("contact-name"),
      error: document.getElementById("name-error"),
      validate: (value) => {
        if (!value.trim()) return "Please enter your name.";
        if (value.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      }
    },
    email: {
      input: document.getElementById("contact-email"),
      error: document.getElementById("email-error"),
      validate: (value) => {
        if (!value.trim()) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(value.trim())) return "Please enter a valid email address.";
        return "";
      }
    },
    projectType: {
      input: document.getElementById("contact-project-type"),
      error: document.getElementById("project-type-error"),
      validate: (value) => {
        if (!value.trim()) return "Please choose a project type.";
        return "";
      }
    },
    message: {
      input: document.getElementById("contact-message"),
      error: document.getElementById("message-error"),
      validate: (value) => {
        if (!value.trim()) return "Please share a brief note about your project.";
        if (value.trim().length < 15) return "Please write at least 15 characters.";
        return "";
      }
    }
  };

  let formattedDraft = "";

  const validateField = (key) => {
    const field = fields[key];
    const message = field.validate(field.input.value);
    field.error.textContent = message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
      return false;
    }
    field.input.removeAttribute("aria-invalid");
    return true;
  };

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener("input", () => {
      if (fields[key].input.getAttribute("aria-invalid") === "true") {
        validateField(key);
      }
    });
    fields[key].input.addEventListener("change", () => {
      validateField(key);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let allValid = true;
    let firstInvalid = null;

    Object.keys(fields).forEach((key) => {
      const valid = validateField(key);
      if (!valid) {
        allValid = false;
        if (!firstInvalid) firstInvalid = fields[key].input;
      }
    });

    if (!allValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const projectType = fields.projectType.input.value.trim();
    const budgetInput = document.getElementById("contact-budget");
    const budget = budgetInput ? budgetInput.value.trim() : "";
    const message = fields.message.input.value.trim();

    const draftLines = [
      `Hello KlyroPixel,`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Project Type: ${projectType}`
    ];
    if (budget) {
      draftLines.push(`Budget: ${budget}`);
    }
    draftLines.push(``, `Project Details:`, message);

    formattedDraft = draftLines.join("\n");

    const subject = `Project Inquiry: ${projectType} — ${name}`;
    const mailtoUrl = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedDraft)}`;

    draftPreview.textContent = formattedDraft;
    mailtoBtn.href = mailtoUrl;
    copyFeedback.textContent = "";

    form.hidden = true;
    resultPanel.hidden = false;
    mailtoBtn.focus();
  });

  copyBtn.addEventListener("click", async () => {
    if (!formattedDraft) return;
    try {
      await navigator.clipboard.writeText(formattedDraft);
      copyFeedback.textContent = "Message copied to your clipboard.";
    } catch {
      const fallbackArea = document.createElement("textarea");
      fallbackArea.value = formattedDraft;
      fallbackArea.setAttribute("readonly", "");
      fallbackArea.style.position = "fixed";
      fallbackArea.style.opacity = "0";
      document.body.appendChild(fallbackArea);
      fallbackArea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(fallbackArea);
      copyFeedback.textContent = copied
        ? "Message copied to your clipboard."
        : "Unable to copy automatically. Please select and copy the text above.";
    }
  });

  resetBtn.addEventListener("click", () => {
    resultPanel.hidden = true;
    form.hidden = false;
    copyFeedback.textContent = "";
    fields.name.input.focus();
  });
}
