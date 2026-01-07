// Base URL for API
const API_URL = "http://localhost:8080/api/auth";

// Toggle between Login and Register screens
function toggleAuth() {
    const loginDiv = document.getElementById("loginSection");
    const regDiv = document.getElementById("registerSection");

    if (loginDiv.style.display === "none") {
        loginDiv.style.display = "block";
        regDiv.style.display = "none";
    } else {
        loginDiv.style.display = "none";
        regDiv.style.display = "block";
    }
}

// Handle Login
document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const username = document.getElementById("loginUser").value;
    const password = document.getElementById("loginPass").value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: username, password: password }) // Note: Fixed variable name here in next step if copied directly
        });

        if (response.ok) {
            const user = await response.json();
            // Save User ID to browser memory so we stay logged in
            localStorage.setItem("userId", user.id);
            localStorage.setItem("username", user.username);
            window.location.href = "dashboard.html"; // Go to Booking Page
        } else {
            alert("Invalid Username or Password!");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Login failed. Is the backend running?");
    }
});

// Handle Register
document.getElementById("registerForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: username, password: password })
        });

        if (response.ok) {
            alert("Registration Successful! You got ₹500. Please Login.");
            toggleAuth(); // Switch back to login screen
        } else {
            const errorText = await response.text();
            alert("Error: " + errorText);
        }
    } catch (error) {
        console.error("Error:", error);
    }
});