const forms = document.querySelectorAll(".needs-validation");

forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
        if (!form.checkValidity()) {
            event.preventDefault();
        }

        form.classList.add("was-validated");
    });
});