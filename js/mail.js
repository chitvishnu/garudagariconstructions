// ===============================
// EmailJS Contact Form
// ===============================

// Initialize EmailJS
import emailjs from "@emailjs/browser";
emailjs.init("YOUR_PUBLIC_KEY");

const form = document.querySelector(".contact-form form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const button = form.querySelector("button");

    const originalText = button.innerHTML;

    button.disabled = true;
    button.innerHTML = "Sending...";

    const templateParams = {

        from_name: form.querySelector('input[placeholder="Full Name"]').value,

        from_email: form.querySelector('input[placeholder="Email Address"]').value,

        phone: form.querySelector('input[placeholder="Phone Number"]').value,

        project_type: form.querySelector('input[placeholder="Project Type"]').value,

        message: form.querySelector("textarea").value

    };

    emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        templateParams
    )

    .then(function () {

        alert("✅ Enquiry sent successfully!");

        form.reset();

    })

    .catch(function (error) {

        console.error(error);

        alert("❌ Failed to send enquiry. Please try again.");

    })

    .finally(function () {

        button.disabled = false;
        button.innerHTML = originalText;

    });

});