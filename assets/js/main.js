(function () {
  // Mobile menu toggle
  const toggle = document.querySelector(".mobile-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Highlight active nav link
  const path = window.location.pathname;
  document.querySelectorAll(".nav-links a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === "/" && (path === "/" || path === "/index.html")) {
      link.classList.add("active");
    } else if (href !== "/" && path.startsWith(href)) {
      link.classList.add("active");
    }
  });

  // Subtle rotating text in Hero section (respects prefers-reduced-motion)
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rotatorEl = document.getElementById("hero-rotator-text");
  if (rotatorEl) {
    const phrases = [
      "SEO & Organic Growth",
      "Meta Ads Campaign Planning",
      "GA4 & GTM Tracking",
      "Conversion Measurement & Reporting",
      "Data-Driven Marketing Decisions"
    ];
    let index = 0;
    if (!prefersReduced) {
      setInterval(() => {
        rotatorEl.classList.add("is-exit");
        setTimeout(() => {
          index = (index + 1) % phrases.length;
          rotatorEl.textContent = phrases[index];
          rotatorEl.classList.remove("is-exit");
          rotatorEl.classList.add("is-enter");
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              rotatorEl.classList.remove("is-enter");
            });
          });
        }, 420);
      }, 3400);
    }
  }

  // Scroll-triggered reveal animations
  if (!prefersReduced && "IntersectionObserver" in window) {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => {
      el.classList.add("will-animate");
      observer.observe(el);
    });
  }

  // Honest Contact Form (mailto fallback — never silently drops messages)
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (form.querySelector("[name='name']").value || "").trim();
      const email = (form.querySelector("[name='email']").value || "").trim();
      const subject = (form.querySelector("[name='subject']").value || "Portfolio Inquiry").trim();
      const message = (form.querySelector("[name='message']").value || "").trim();
      const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const mailto = `mailto:m.bilalgujjar4321@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      const status = document.getElementById("form-status");
      if (status) {
        status.textContent = "Opening your email client with your pre-filled message to m.bilalgujjar4321@gmail.com.";
      }
    });
  }
})();
