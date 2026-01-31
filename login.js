// Switch UI
function showRegister(){
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registerBox").style.display = "block";
}

function showLogin(){
    document.getElementById("registerBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
}

// Register
function register(){
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if(email === "" || password === ""){
        alert("All fields required");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let userExists = users.some(user => user.email === email);
    if(userExists){
        alert("User already exists");
        return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful");
    showLogin();
}

// Login
function handleLogin() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid email or password");
        return;
    }

    // SAVE LOGIN STATE
    localStorage.setItem("loggedInUser", "true");

    // 🔴 THIS LINE IS THE KEY
    window.location.href = "index.html";
}