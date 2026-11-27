const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const skillSection = document.querySelector("#skills");
const skillBars = document.querySelectorAll(".progress span");
if (skillSection) {
  const skillObserver = new IntersectionObserver((entries, observer) => {
    if (entries[0].isIntersecting) {
      skillBars.forEach((bar) => {
        bar.style.width = `${bar.dataset.progress}%`;
      });
      observer.disconnect();
    }
  }, { threshold: 0.35 });
  skillObserver.observe(skillSection);
}

const form = document.querySelector(".contact-form");
const status = document.querySelector(".form-status");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    form.querySelectorAll(".form-row").forEach((row) => {
      const field = row.querySelector("input, textarea");
      const error = row.querySelector(".error");
      const value = field.value.trim();
      let message = "";

      if (!value) {
        message = "This field is required.";
      }

      field.classList.toggle("invalid", Boolean(message));
      error.textContent = message;
      if (message) valid = false;
    });

    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      return;
    }

    status.textContent = "Thanks! Your message has been sent.";
    form.reset();
  });
}
