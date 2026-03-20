document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // Handle Contact Form Submission
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault(); // Prevent standard page reload
      formMessage.style.color = "var(--text-color)";
      formMessage.innerText = "Sending message...";

      const formData = new FormData(contactForm);
      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message")
      };

      try {
        const response = await fetch("http://localhost:3000/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
          formMessage.style.color = "green";
          formMessage.innerText = "Thank you! Your message has been sent successfully.";
          contactForm.reset();
        } else {
          formMessage.style.color = "red";
          formMessage.innerText = result.error || "An error occurred passing the message.";
        }
      } catch (error) {
        console.error("Networking error:", error);
        formMessage.style.color = "red";
        formMessage.innerText = "Could not reach the backend server. Please try again later.";
      }
    });
  }

  // FAQ Accordion Logic
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(question => {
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
