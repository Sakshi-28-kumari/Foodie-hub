const scriptURL = "https://script.google.com/macros/s/AKfycbzR7tFzD5P5TfHzI33GhTeQ7cDQ4NxYVnT9sKZxwS3egZvdYwM6Ne4wcWIKuAj5aJZv/exec";

const form = document.getElementById("contactForm");

form.addEventListener("submit", async function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !subject || !message) {
        alert("Please fill all fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Invalid Email");
        return;
    }

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
        alert("Phone number must be 10 digits.");
        return;
    }

    try {

        const response = await fetch(scriptURL, {
            method: "POST",
            body: new FormData(form)
        });

        if (response.ok) {
            alert("Message Sent Successfully!");
            form.reset();
        } else {
            alert("Failed to send data.");
        }

    } catch (error) {
        console.error(error);
        alert("Network Error");
    }

});
