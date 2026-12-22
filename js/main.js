document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  const servicesDropdownItem = document.getElementById("servicesDropdownItem");
  const servicesDropdownBtn = document.getElementById("servicesDropdownBtn");

  // 1. Scroll Progress & Glass Header
  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 20);
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // 2. Mobile Drawer & 3-Item Services Dropdown
  const closeMobileMenu = () => {
    if (mainNav?.classList.contains("is-open")) {
      mainNav.classList.remove("is-open");
      mobileMenuBtn?.classList.remove("is-active");
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    }
  };

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = mainNav.classList.toggle("is-open");
      mobileMenuBtn.classList.toggle("is-active", open);
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  if (servicesDropdownBtn && servicesDropdownItem) {
    servicesDropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = servicesDropdownItem.classList.toggle("is-open");
      servicesDropdownBtn.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (e) => {
      if (!servicesDropdownItem.contains(e.target)) {
        servicesDropdownItem.classList.remove("is-open");
        servicesDropdownBtn.setAttribute("aria-expanded", "false");
      }
      if (mainNav && !mainNav.contains(e.target) && !mobileMenuBtn?.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        servicesDropdownItem.classList.remove("is-open");
        servicesDropdownBtn.setAttribute("aria-expanded", "false");
        closeMobileMenu();
      }
    });
  }

  document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
      servicesDropdownItem?.classList.remove("is-open");
      servicesDropdownBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Department Scroll Focus & Booking Helpers
  const deptCards = document.querySelectorAll("[data-dept-card]");
  const serviceSelect = document.getElementById("selectedService");
  const visitTypeSelect = document.getElementById("visitType");
  const patientNameInput = document.getElementById("patientName");

  const jumpToBooking = (testValue, isHome = false) => {
    if (serviceSelect) {
      const match = Array.from(serviceSelect.options).find(
        (opt) => opt.value.toLowerCase().includes(testValue.toLowerCase())
      );
      if (match) serviceSelect.value = match.value;
    }
    if (visitTypeSelect && isHome) {
      visitTypeSelect.value = "Home Sample Collection";
    }
    const bookingTarget =
      document.getElementById("contact") ||
      document.getElementById("booking-desk") ||
      document.getElementById("service-booking") ||
      appointmentForm;
    bookingTarget?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => patientNameInput?.focus({ preventScroll: true }), 460);
  };

  const openDepartment = (deptKey) => {
    const targetCard = document.getElementById(`dept-${deptKey}`);
    if (!targetCard) return;

    deptCards.forEach((c) => c.classList.remove("is-highlighted"));
    targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
    targetCard.classList.add("is-highlighted");
    setTimeout(() => targetCard.classList.remove("is-highlighted"), 1800);
  };

  document.querySelectorAll("[data-open-dept]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openDepartment(trigger.dataset.openDept);
    });
  });

  // 4. Direct Booking Buttons
  document.querySelectorAll("[data-book-test]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.bookTest;
      jumpToBooking(val, val.toLowerCase().includes("home"));
    });
  });

  // 5. Hero Instant Test Finder
  const testCatalog = [
    { name: "Ultrasound", dept: "Radiology", deptKey: "radiology", booking: "Ultrasound (Radiology)" },
    { name: "Digital X-Rays", dept: "Radiology", deptKey: "radiology", booking: "Digital X-Rays (Radiology)" },
    { name: "FibroScan", dept: "Radiology", deptKey: "radiology", booking: "FibroScan (Radiology)" },
    { name: "Uroflowmetry", dept: "Radiology", deptKey: "radiology", booking: "Uroflowmetry (Radiology)" },
    { name: "OPG Dental Scan", dept: "Radiology", deptKey: "radiology", booking: "OPG Dental Scan (Radiology)" },
    { name: "HSG", dept: "Radiology", deptKey: "radiology", booking: "HSG (Radiology)" },
    { name: "ECG", dept: "Cardiology", deptKey: "cardiology", booking: "ECG (Cardiology)" },
    { name: "2D ECHO", dept: "Cardiology", deptKey: "cardiology", booking: "ECHO (Cardiology)" },
    { name: "Stress ECHO", dept: "Cardiology", deptKey: "cardiology", booking: "Stress ECHO (Cardiology)" },
    { name: "TMT (Treadmill Test) – Coronary Artery Blockage Test", dept: "Cardiology", deptKey: "cardiology", booking: "TMT (Cardiology)" },
    { name: "DSE", dept: "Cardiology", deptKey: "cardiology", booking: "DSE (Cardiology)" },
    { name: "Holter Monitoring", dept: "Cardiology", deptKey: "cardiology", booking: "Holter Monitoring (Cardiology)" },
    { name: "ABP Monitoring", dept: "Cardiology", deptKey: "cardiology", booking: "ABP Monitoring (Cardiology)" },
    { name: "PFT (Pulmonary Function Test)", dept: "Cardiology", deptKey: "cardiology", booking: "PFT (Cardiology)" },
    { name: "NCV", dept: "Neurology", deptKey: "neurology", booking: "NCV (Neurology)" },
    { name: "EEG", dept: "Neurology", deptKey: "neurology", booking: "EEG (Neurology)" },
    { name: "EMG", dept: "Neurology", deptKey: "neurology", booking: "EMG (Neurology)" },
    { name: "Sleep Study", dept: "Neurology", deptKey: "neurology", booking: "Sleep Study (Neurology)" },
    { name: "CBC (Complete Blood Count)", dept: "Pathology", deptKey: "pathology", booking: "CBC (Pathology)" },
    { name: "Diabetes Panel (Blood Sugar, HbA1c)", dept: "Pathology", deptKey: "pathology", booking: "Diabetes Panel (Pathology)" },
    { name: "Thyroid Profile (T3, T4, TSH)", dept: "Pathology", deptKey: "pathology", booking: "Thyroid Profile (Pathology)" },
    { name: "Lipid Profile (Cholesterol)", dept: "Pathology", deptKey: "pathology", booking: "Lipid Profile (Pathology)" },
    { name: "LFT (Liver Function Test)", dept: "Pathology", deptKey: "pathology", booking: "LFT (Pathology)" },
    { name: "KFT (Kidney Function Test)", dept: "Pathology", deptKey: "pathology", booking: "KFT (Pathology)" },
    { name: "Vitamin D & B12", dept: "Pathology", deptKey: "pathology", booking: "Vitamin D & B12 (Pathology)" },
    { name: "Urine & Stool Routine", dept: "Pathology", deptKey: "pathology", booking: "Urine & Stool Routine (Pathology)" },
    { name: "Preventive Health Check-ups", dept: "Medanta Labs", deptKey: null, booking: "Home Sample Collection / Health Check-up" },
    { name: "Home Sample Collection", dept: "Preventive Care", deptKey: null, booking: "Home Sample Collection / Health Check-up" }
  ];

  const heroInput = document.getElementById("heroTestSearch");
  const heroResults = document.getElementById("heroSearchResults");
  const heroSearchBtn = document.getElementById("heroSearchBtn");

  const renderSearchResults = (query) => {
    if (!heroResults) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      heroResults.hidden = true;
      heroResults.innerHTML = "";
      return;
    }

    const matches = testCatalog.filter(
      (item) => item.name.toLowerCase().includes(q) || item.dept.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      heroResults.innerHTML = `
        <button type="button" class="search-result-item" data-fallback-book="true">
          <strong>Request "${query.replace(/</g, "&lt;")}" via Care Desk</strong>
          <span>Contact</span>
        </button>`;
      heroResults.hidden = false;
      return;
    }

    heroResults.innerHTML = matches
      .slice(0, 6)
      .map(
        (m) => `
        <button type="button" class="search-result-item" data-booking="${m.booking}" data-dept-key="${m.deptKey || ""}">
          <strong>${m.name}</strong>
          <span>${m.dept}</span>
        </button>`
      )
      .join("");
    heroResults.hidden = false;
  };

  if (heroInput && heroResults) {
    heroInput.addEventListener("input", () => renderSearchResults(heroInput.value));

    heroResults.addEventListener("click", (e) => {
      const btn = e.target.closest(".search-result-item");
      if (!btn) return;
      heroResults.hidden = true;

      if (btn.dataset.fallbackBook) {
        jumpToBooking("Home Sample Collection / Health Check-up", false);
        return;
      }

      if (btn.dataset.deptKey) openDepartment(btn.dataset.deptKey);
      jumpToBooking(btn.dataset.booking, btn.dataset.booking.toLowerCase().includes("home"));
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".hero-search")) heroResults.hidden = true;
    });

    heroSearchBtn?.addEventListener("click", () => {
      const first = heroResults.querySelector(".search-result-item");
      if (!heroResults.hidden && first) {
        first.click();
      } else {
        renderSearchResults(heroInput.value || "Ultrasound");
      }
    });
  }

  // 6. Hero 4-Image Auto-Slider
  const heroSlider = document.getElementById("heroSlider");
  const heroSlides = document.querySelectorAll(".hero-slide");
  const sliderDots = document.querySelectorAll(".slider-dot");
  let activeSlide = 0;
  let sliderTimer = null;

  const setSlide = (idx) => {
    if (!heroSlides.length) return;
    activeSlide = (idx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle("is-active", i === activeSlide));
    sliderDots.forEach((d, i) => d.classList.toggle("is-active", i === activeSlide));
  };

  const startAutoSlider = () => {
    if (heroSlides.length < 2) return;
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => setSlide(activeSlide + 1), 3600);
  };

  sliderDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      setSlide(Number(dot.dataset.slide || 0));
      startAutoSlider();
    });
  });

  if (heroSlider && heroSlides.length > 1) {
    heroSlider.addEventListener("mouseenter", () => clearInterval(sliderTimer));
    heroSlider.addEventListener("mouseleave", startAutoSlider);
    startAutoSlider();
  }

  // 7. GSAP Scroll & Entrance Animations (with clean offline fallback)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.gsap && !reduceMotion) {
    if (window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    window.gsap.from(".gs-hero > *", {
      opacity: 0,
      y: 24,
      duration: 0.7,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    window.gsap.from(".gs-hero-visual", {
      opacity: 0,
      scale: 0.96,
      duration: 0.85,
      delay: 0.15,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    if (window.ScrollTrigger) {
      document.querySelectorAll(".gs-reveal").forEach((el) => {
        window.gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });
    }
  }

  // 7. Animated Counters
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || "";
        const duration = 900;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll(".counter").forEach((c) => counterObserver.observe(c));

  // 8. Appointment Form Validation
  const appointmentForm = document.getElementById("appointmentForm");
  const formFeedback = document.getElementById("formFeedback");

  appointmentForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("patientName")?.value.trim();
    const phone = document.getElementById("patientPhone")?.value.trim();
    const service = serviceSelect?.value;
    const visitType = visitTypeSelect?.value;

    if (!name || !phone || phone.replace(/\D/g, "").length < 10 || !service) {
      formFeedback.textContent = "Please enter your name, a valid 10-digit mobile number, and select a test.";
      formFeedback.className = "form-feedback is-error";
      return;
    }

    formFeedback.textContent = `Thank you, ${name}! Your appointment request for ${service} (${visitType}) is ready. Call +91 93113 44414 / +91 93113 44419 for instant confirmation.`;
    formFeedback.className = "form-feedback is-success";
    appointmentForm.reset();
  });

  // 9. About Page Gallery Filter & Lightbox
  const galleryFilters = document.querySelectorAll("[data-gallery-filter]");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.galleryFilter;
      galleryFilters.forEach((b) => b.classList.toggle("is-active", b === btn));
      galleryItems.forEach((item) => {
        item.hidden = cat !== "all" && item.dataset.galleryCat !== cat;
      });
    });
  });

  const closeLightbox = () => {
    if (lightbox) lightbox.hidden = true;
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = item.dataset.full || "";
      lightboxImg.alt = item.dataset.title || "";
      if (lightboxTitle) lightboxTitle.textContent = item.dataset.title || "";
      if (lightboxDesc) lightboxDesc.textContent = item.dataset.caption || "";
      lightbox.hidden = false;
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 10. Service Pages: Test Jump Highlight & FAQ Accordion
  const testCards = document.querySelectorAll(".test-card");

  document.querySelectorAll("[data-jump-test]").forEach((pill) => {
    pill.addEventListener("click", (e) => {
      const targetId = pill.dataset.jumpTest;
      const targetCard = targetId ? document.getElementById(targetId) : null;
      if (!targetCard) return;
      e.preventDefault();
      testCards.forEach((c) => c.classList.remove("is-highlighted"));
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      targetCard.classList.add("is-highlighted");
      setTimeout(() => targetCard.classList.remove("is-highlighted"), 1800);
    });
  });

  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : item?.querySelector(".faq-panel");
      if (!item || !panel) return;

      const isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      panel.hidden = !isOpen;
    });
  });

  // Pre-select service via URL query param (?service=...)
  const urlService = new URLSearchParams(window.location.search).get("service");
  if (urlService && serviceSelect) {
    const match = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase().includes(urlService.toLowerCase())
    );
    if (match) serviceSelect.value = match.value;
    if (visitTypeSelect && urlService.toLowerCase().includes("home")) {
      visitTypeSelect.value = "Home Sample Collection";
    }
  }

  // 11. Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
