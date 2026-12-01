// DARK AND LIGHT MODE
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "Dark Mode";
    } else {
        themeButton.textContent = "Light Mode";
    }

});


// CONTACT FORM VALIDATION
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const feedback = document.getElementById("form-feedback");

    if (name === "" || email === "" || message === "") {

        feedback.textContent = "Please fill in all fields.";
        feedback.style.color = "red";

    } else {

        feedback.textContent = "Thank you! Your message has been validated.";
        feedback.style.color = "green";

        contactForm.reset();

    }

});