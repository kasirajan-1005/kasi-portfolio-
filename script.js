const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-toggle__icon");
const revealElements = document.querySelectorAll(".reveal");
const yearElement = document.getElementById("year");
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const navAnchors = document.querySelectorAll(".nav-links a");

const storedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const activeTheme = storedTheme || (prefersDark ? "dark" : "light");

if (activeTheme === "dark") {
  body.classList.add("dark-mode");
}

const updateThemeButton = () => {
  const isDark = body.classList.contains("dark-mode");
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
};

updateThemeButton();

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const nextTheme = body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("portfolio-theme", nextTheme);
  updateThemeButton();
});

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navAnchors.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealElements.forEach((element) => observer.observe(element));

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name")?.toString().trim() || "there";

  formMessage.textContent = `Thanks ${name}, your message has been captured in the demo form.`;
  contactForm.reset();
});
