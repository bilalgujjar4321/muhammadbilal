// Update these two values before publishing your portfolio.
const PORTFOLIO_EMAIL = "m.bilalgujjar4321@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/im-muhammad-bilal/";

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
}

document.querySelectorAll("[data-email-link]").forEach((el) => {
  el.href = `mailto:${PORTFOLIO_EMAIL}`;
  el.textContent = PORTFOLIO_EMAIL;
});
document.querySelectorAll("[data-linkedin-link]").forEach((el) => {
  el.href = LINKEDIN_URL;
  el.textContent = "View my LinkedIn profile";
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    if (PORTFOLIO_EMAIL === "YOUR_EMAIL@example.com") {
      document.querySelector("#form-hint").textContent = "Please update PORTFOLIO_EMAIL in assets/js/main.js before using this form.";
      return;
    }
    window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
  });
}
