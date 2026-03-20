document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // Handle Contact Form Submission (Frontend only, no backend)
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent page reload

      formMessage.style.color = "var(--text-color)";
      formMessage.innerText = "Sending message...";

      setTimeout(() => {
        formMessage.style.color = "green";
        formMessage.innerText = "Thank you! Your message has been submitted successfully.";
        contactForm.reset();

        setTimeout(() => {
          formMessage.innerText = "";
        }, 4000);
      }, 1000);
    });
  }

  // FAQ Accordion Logic
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;
      const icon = question.querySelector(".faq-icon");

      if (answer.classList.contains("active")) {
        answer.classList.remove("active");
        icon.innerText = "+";
      } else {
        answer.classList.add("active");
        icon.innerText = "−";
      }
    });
  });
});