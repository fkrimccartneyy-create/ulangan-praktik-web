
emailjs.init({
    publicKey: "0-Mk9rMZzKISdZauA"
});

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const status = document.getElementById("status");

    status.innerText = "Mengirim email...";

    emailjs.sendForm(
        "service_z8wzion",
        "template_yon2xg8",
        this
    )
    .then(function() {
        status.innerText = "Email berhasil dikirim!";
        form.reset();
    })
    .catch(function(error) {
        status.innerText = "Email gagal dikirim!";
        console.log(error);
    });
});
