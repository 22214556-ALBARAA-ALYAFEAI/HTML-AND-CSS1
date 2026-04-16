document.getElementById("loginForm").addEventListener("submit", function(e) {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    message.style.color = "red";

    // 1. Empty fields
    if (username === "" || password === "") {
        message.textContent = "Fields cannot be empty";
        e.preventDefault();
        return;
    }

    // 2. SQL Injection (basic)
    if (username.includes("'") || username.toUpperCase().includes("OR")) {
        message.textContent = "Invalid input detected";
        e.preventDefault();
        return;
    }

    // 3. Boundary Testing (8–12)
    if (password.length < 8) {
        message.textContent = "Password too short (min 8)";
        e.preventDefault();
        return;
    }

    if (password.length > 12) {
        message.textContent = "Password too long (max 12)";
        e.preventDefault();
        return;
    }

    // 4. Valid login (test)
    if (username === "admin" && password === "12345678") {
        message.style.color = "lightgreen";
        message.textContent = "Login successful";
    } else {
        message.textContent = "Invalid credentials";
        e.preventDefault();
    }

});