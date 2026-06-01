document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Заповніть всі поля");
        return;
    }

    if (!email.includes("@")) {
        alert("Email має містити @");
        return;
    }

    if (password.length < 6) {
        alert("Пароль має бути не менше 6 символів");
        return;
    }

    if (password !== confirmPassword) {
        alert("Пароль невірний!");
        return;
    }

    alert("Реєстрація успішна!");
});