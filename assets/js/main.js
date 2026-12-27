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
    if (href === "/" && path === "/") {
      link.classList.add("active");
    } else if (href !== "/" && path.startsWith(href)) {
      link.classList.add("active");
    }
  });

  // Scroll-triggered reveal animations
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      { threshold: 0.1 }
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
