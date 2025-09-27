document.getElementById("contactForm").addEventListener("submit", function(event) {
      event.preventDefault(); // prevent default form submit

      // Get input values
      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let message = document.getElementById("message").value.trim();

      // Error elements
      let nameError = document.getElementById("nameError");
      let emailError = document.getElementById("emailError");
      let messageError = document.getElementById("messageError");

      // Reset errors
      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";

      let isValid = true;

      // Name validation
      if (name === "") {
        nameError.textContent = "Name is required.";
        isValid = false;
      }

      // Email validation
      let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (email === "") {
        emailError.textContent = "Email is required.";
        isValid = false;
      } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
      }

      // Message validation
      if (message === "") {
        messageError.textContent = "Message cannot be empty.";
        isValid = false;
      }

      // If valid, show success
      if (isValid) {
        alert("Thank you for contacting us!");
        document.getElementById("contactForm").reset();
      }
    });

    const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const shopBtn = document.querySelector(".shop-btn");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  shopBtn.classList.toggle("active");
});