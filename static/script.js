const API_URL = ""; // Relative path

// Helper to get token
function getToken() {
    return localStorage.getItem('token');
}

// REGISTER
async function handleRegister(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const response = await fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
    });

    if (response.ok) {
        alert("Registration successful! Please login.");
        window.location.href = "/login";
    } else {
        const data = await response.json();
        alert("Error: " + data.detail);
    }
}

// LOGIN
async function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // FastAPI OAuth2 expects form-data, not JSON
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    const response = await fetch(`${API_URL}/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData
    });

    if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.access_token); // Store Token
        window.location.href = "/";
    } else {
        alert("Invalid credentials");
    }
}

// LOAD DASHBOARD
async function loadDashboard() {
    const token = getToken();
    if (!token) {
        window.location.href = "/login";
        return;
    }

    const response = await fetch(`${API_URL}/api/users/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.ok) {
        const user = await response.json();
        document.getElementById('welcome-msg').innerText = `Hello, ${user.username}!`;
    } else {
        logout(); // Token invalid
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem('token');
    window.location.href = "/login";
}