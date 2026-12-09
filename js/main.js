document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links a.active")?.classList.remove("active");
    link.classList.add("active");
  });
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const successMessage = document.querySelector("#form-success");
    if (successMessage) {
      successMessage.textContent = "Your message has been sent successfully.";
    }

    contactForm.reset();
  });
}