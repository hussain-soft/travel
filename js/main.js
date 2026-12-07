/* ==========================================================================
   Horizon – Copyright-Free Landing Page Interactions (CC0 1.0)
   Vanilla JS: Scroll Reveals, Odometers, Places Scrollspy,
   Arc Gallery Carousel, Stories Slider, FAQ Accordion & Forms
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileOpen = document.getElementById("mobileMenuOpen");
  const mobileClose = document.getElementById("mobileMenuClose");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !mobileOpen) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileOpen.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  mobileOpen?.addEventListener("click", () => setDrawerOpen(true));
  mobileClose?.addEventListener("click", () => setDrawerOpen(false));
  mobileDrawer?.querySelectorAll("[data-close-drawer]").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     2. Hero Promo Card Play/Pause Placeholder Toggle
     ------------------------------------------------------------------------ */
  const heroToggle = document.getElementById("heroPromoToggle");
  const heroIcon = document.getElementById("heroPromoIcon");
  const heroLabel = document.getElementById("heroPromoLabel");
  let isHeroPlaying = true;

  heroToggle?.addEventListener("click", () => {
    isHeroPlaying = !isHeroPlaying;
    heroToggle.setAttribute("aria-pressed", String(!isHeroPlaying));
    heroToggle.setAttribute("aria-label", isHeroPlaying ? "Pause preview video" : "Play preview video");
    if (heroIcon) {
      heroIcon.innerHTML = isHeroPlaying
        ? '<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />'
        : '<path d="M8 5.5v13l11-6.5-11-6.5Z" />';
    }
    if (heroLabel) {
      heroLabel.textContent = isHeroPlaying ? "Hero Media Slot" : "Preview Paused";
    }
  });

  /* ------------------------------------------------------------------------
     3. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Rolling Odometer Stats (About Section)
     ------------------------------------------------------------------------ */
  const odometerEls = document.querySelectorAll("[data-odometer]");

  const buildOdometer = (el) => {
    const targetStr = el.dataset.odometer || "0";
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion) {
      el.textContent = `${targetStr}${suffix}`;
      return;
    }

    el.innerHTML = "";
    const strips = [];

    [...targetStr].forEach((char) => {
      const targetDigit = parseInt(char, 10);
      if (Number.isNaN(targetDigit)) {
        const span = document.createElement("span");
        span.textContent = char;
        el.appendChild(span);
        return;
      }

      const digitWrap = document.createElement("span");
      digitWrap.className = "odometer-digit";

      const strip = document.createElement("span");
      strip.className = "odometer-strip";

      for (let i = 0; i <= 9; i += 1) {
        const num = document.createElement("span");
        num.textContent = String(i);
        strip.appendChild(num);
      }

      digitWrap.appendChild(strip);
      el.appendChild(digitWrap);
      strips.push({ strip, targetDigit });
    });

    if (suffix) {
      const suffixSpan = document.createElement("span");
      suffixSpan.textContent = suffix;
      el.appendChild(suffixSpan);
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        strips.forEach(({ strip, targetDigit }, idx) => {
          strip.style.transitionDelay = `${idx * 110}ms`;
          strip.style.transform = `translateY(-${targetDigit * 10}%)`;
        });
      });
    });
  };

  const statsGrid = document.getElementById("statsGrid");
  if (statsGrid && odometerEls.length) {
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const statsObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              odometerEls.forEach((el) => buildOdometer(el));
              observer.disconnect();
            }
          });
        },
        { threshold: 0.3 }
      );
      statsObserver.observe(statsGrid);
    } else {
      odometerEls.forEach((el) => buildOdometer(el));
    }
  }

  /* ------------------------------------------------------------------------
     5. Sticky Destinations Scrollspy & Click-to-Scroll
     ------------------------------------------------------------------------ */
  const destCards = Array.from(document.querySelectorAll("[data-dest-card]"));
  const destNavBtns = Array.from(document.querySelectorAll("[data-dest-nav]"));

  const setActiveDestination = (idx) => {
    destNavBtns.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === idx);
    });
  };

  destNavBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      setActiveDestination(idx);
      const card = destCards[idx];
      if (card) {
        card.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
      }
    });
  });

  if (destCards.length) {
    const updateActiveDestOnScroll = () => {
      const viewportCenter = window.innerHeight * 0.45;
      let closestIdx = 0;
      let minDist = Infinity;

      destCards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveDestination(closestIdx);
    };

    window.addEventListener("scroll", updateActiveDestOnScroll, { passive: true });
    updateActiveDestOnScroll();
  }

  /* ------------------------------------------------------------------------
     6. Interactive Arc / Fan Gallery Carousel
     ------------------------------------------------------------------------ */
  const galleryCards = Array.from(document.querySelectorAll("[data-gallery-index]"));
  const galleryDots = Array.from(document.querySelectorAll("[data-dot]"));
  let activeGalleryIndex = 2; // Starts on "Backpacking" (center)

  const layoutGallery = () => {
    const total = galleryCards.length;
    if (!total) return;

    const isCompact = window.innerWidth < 768;
    const xStep = isCompact ? 245 : 378;

    galleryCards.forEach((card, index) => {
      let delta = index - activeGalleryIndex;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;

      const absDelta = Math.abs(delta);
      const translateX = delta * xStep;
      const translateY = absDelta === 0 ? -14 : absDelta === 1 ? 26 : 64;
      const scale = absDelta === 0 ? 1.05 : absDelta === 1 ? 0.93 : 0.84;
      const rotate = delta * 2.2;
      const opacity = absDelta > 2 ? 0 : absDelta === 2 ? 0.55 : 1;
      const zIndex = 10 - absDelta;

      card.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(zIndex);
      card.style.pointerEvents = absDelta > 2 ? "none" : "auto";
      card.classList.toggle("is-center", absDelta === 0);
    });

    galleryDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeGalleryIndex);
      dot.setAttribute("aria-selected", String(i === activeGalleryIndex));
    });
  };

  galleryCards.forEach((card, index) => {
    card.addEventListener("click", () => {
      activeGalleryIndex = index;
      layoutGallery();
    });
  });

  galleryDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      activeGalleryIndex = index;
      layoutGallery();
    });
  });

  window.addEventListener("resize", layoutGallery);
  layoutGallery();

  /* ------------------------------------------------------------------------
     7. Testimonials 3-Slide Interactive Carousel
     ------------------------------------------------------------------------ */
  const testimonials = [
    {
      quote:
        "“Every hotel, transfer, and local walk was timed around how we like to travel. We spent our whole week enjoying the trip instead of juggling logistics or reservations.”",
      author: "Alex Morgan",
      role: "Guest · Slide 1 / 3",
      photoLabel: "Client Portrait 01",
      mediaClass: "placeholder-media--coastal",
    },
    {
      quote:
        "“Each stay and neighborhood guide felt thoughtfully chosen for our group. Instead of rushing through crowded stops, we explored at an unhurried, memorable pace.”",
      author: "Jordan Reyes",
      role: "Group Traveler · Slide 2 / 3",
      photoLabel: "Client Portrait 02",
      mediaClass: "placeholder-media--alpine",
    },
    {
      quote:
        "“From airport pickups to dinner notes, every schedule handoff worked smoothly. Replace this placeholder copy with your own customer reviews and portraits.”",
      author: "Samira Patel",
      role: "Retreat Guest · Slide 3 / 3",
      photoLabel: "Client Portrait 03",
      mediaClass: "placeholder-media--sunset",
    },
  ];

  const sliderEl = document.getElementById("testimonialSlider");
  const quoteEl = document.getElementById("testimonialQuote");
  const authorEl = document.getElementById("testimonialAuthor");
  const roleEl = document.getElementById("testimonialRole");
  const mediaEl = document.getElementById("testimonialMedia");
  const photoLabelEl = document.getElementById("testimonialPhotoLabel");
  const nextBtn = document.getElementById("testimonialNext");
  const prevBtn = document.getElementById("testimonialPrev");

  let testimonialIdx = 0;

  const renderTestimonial = (newIdx) => {
    if (!sliderEl) return;
    testimonialIdx = (newIdx + testimonials.length) % testimonials.length;
    const item = testimonials[testimonialIdx];

    sliderEl.classList.add("is-switching");
    window.setTimeout(() => {
      if (quoteEl) quoteEl.textContent = item.quote;
      if (authorEl) authorEl.textContent = item.author;
      if (roleEl) roleEl.textContent = item.role;
      if (photoLabelEl) photoLabelEl.textContent = item.photoLabel;
      if (mediaEl) {
        mediaEl.className = `placeholder-media ${item.mediaClass} testimonial-slider__media`;
      }
      sliderEl.classList.remove("is-switching");
    }, prefersReducedMotion ? 0 : 180);
  };

  nextBtn?.addEventListener("click", () => renderTestimonial(testimonialIdx + 1));
  prevBtn?.addEventListener("click", () => renderTestimonial(testimonialIdx - 1));

  /* ------------------------------------------------------------------------
     8. FAQ Accordion (Single Active Expandable with #2739FF Border)
     ------------------------------------------------------------------------ */
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger?.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");

      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Footer Newsletter Placeholder Form Feedback
     ------------------------------------------------------------------------ */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterInput = document.getElementById("newsletterEmail");
  const newsletterStatus = document.getElementById("newsletterStatus");

  newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = newsletterInput?.value.trim() || "";
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      if (newsletterStatus) {
        newsletterStatus.style.color = "#f87171";
        newsletterStatus.textContent = "Please enter a valid email address.";
      }
      return;
    }

    if (newsletterStatus) {
      newsletterStatus.style.color = "#60a5fa";
      newsletterStatus.textContent = `Subscribed ${email} (placeholder form — connect your endpoint).`;
    }
    if (newsletterInput) newsletterInput.value = "";
  });
})();
