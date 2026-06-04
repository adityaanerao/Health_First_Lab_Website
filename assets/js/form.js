```javascript id="9a8u2z"
// ===============================
// CONTACT FORM TO WHATSAPP
// ===============================

const contactForm = document.querySelector(".contact-form");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    // ===============================
    // GET FORM VALUES
    // ===============================

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();

    const testType = document.getElementById("testType").value;

    const message = document.getElementById("message").value.trim();

    // ===============================
    // VALIDATION
    // ===============================

    if (!name || !phone || !email || !testType) {

        formStatus.innerHTML =
            "Please fill all required fields.";

        formStatus.style.color = "red";

        return;
    }

    // ===============================
    // WHATSAPP MESSAGE
    // ===============================

    const whatsappMessage = `
🩺 *Health First Pathology Lab Appointment*

👤 *Name:* ${name}

📞 *Phone:* ${phone}

📧 *Email:* ${email}

🧪 *Test Type:* ${testType}

📝 *Message:* ${message}

`;

    // ===============================
    // WHATSAPP NUMBER
    // ===============================

    const whatsappNumber = "917972867279";

    // ===============================
    // ENCODE MESSAGE
    // ===============================

    const encodedMessage =
        encodeURIComponent(whatsappMessage);

    // ===============================
    // WHATSAPP URL
    // ===============================

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // ===============================
    // SUCCESS MESSAGE
    // ===============================

    formStatus.innerHTML =
        "Redirecting to WhatsApp...";

    formStatus.style.color = "green";

    // ===============================
    // OPEN WHATSAPP
    // ===============================

    window.open(whatsappURL, "_blank");

    // ===============================
    // RESET FORM
    // ===============================

    contactForm.reset();

});
```
