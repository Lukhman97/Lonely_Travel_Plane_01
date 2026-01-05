
    // ================= NAV SEARCH =================

const navSearchIcon = document.getElementById("navSearchIcon");
const navSearchInput = document.getElementById("navSearchInput");

// Toggle input on icon click
navSearchIcon.onclick = () => {
    navSearchInput.style.display =
        navSearchInput.style.display === "none" ? "block" : "none";
    navSearchInput.focus();
};

// Handle search
navSearchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        const query = navSearchInput.value.trim().toLowerCase();

        if (!query) {
            alert("Please enter something to search");
            return;
        }

        if (query.includes("trip")) {
            document.querySelector(".trip-section")
                .scrollIntoView({ behavior: "smooth" });
        } 
        else if (query.includes("story")) {
            document.querySelector(".stories-section")
                .scrollIntoView({ behavior: "smooth" });
        } 
        else if (query.includes("destination")) {
            document.querySelector(".featured-section")
                .scrollIntoView({ behavior: "smooth" });
        } 
        else {
            alert("No results found for: " + query);
        }

        navSearchInput.value = "";
        navSearchInput.style.display = "none";
    }
});

   

function openModal() {
    document.getElementById("bookModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("bookModal").style.display = "none";
}

function openSignin() {
    document.getElementById("signinPanel").classList.add("active");
}

function closeSignin() {
    document.getElementById("signinPanel").classList.remove("active");
}

const tripScroll = document.getElementById("tripScroll");
const tripLeft = document.getElementById("tripLeft");
const tripRight = document.getElementById("tripRight");

tripRight.onclick = () => {
    tripScroll.scrollBy({ left: 300, behavior: "smooth" });
};

tripLeft.onclick = () => {
    tripScroll.scrollBy({ left: -300, behavior: "smooth" });
};

// FEATURED DESTINATION SLIDER
const featScroll = document.getElementById("featuredScroll");
const featLeft = document.getElementById("featLeft");
const featRight = document.getElementById("featRight");

// Scroll amount per click
const featScrollAmount = 300;

// Right arrow click
featRight.addEventListener("click", () => {
    featScroll.scrollBy({
        left: featScrollAmount,
        behavior: "smooth"
    });
});

// Left arrow click
featLeft.addEventListener("click", () => {
    featScroll.scrollBy({
        left: -featScrollAmount,
        behavior: "smooth"
    });
});


const storyScroll = document.getElementById("storiesScroll");

document.getElementById("storyLeft").onclick = () => {
    storyScroll.scrollBy({ left: -300, behavior: "smooth" });
};

document.getElementById("storyRight").onclick = () => {
    storyScroll.scrollBy({ left: 300, behavior: "smooth" });
};

document.getElementById("showCart").onclick = function () {
    window.location.href = "cart.html";
};


// ================= AUTH LOGIC =================

// Switch UI
function switchToLogin() {
    document.getElementById("authTitle").innerText = "Welcome Back";
    document.getElementById("authSubtext").innerText = "Login to continue your journey";

    document.getElementById("nameInput").style.display = "none";
    document.getElementById("signupBtn").style.display = "none";
    document.getElementById("loginBtn").style.display = "block";
    document.getElementById("signupLink").style.display = "block";
}

function switchToSignup() {
    document.getElementById("authTitle").innerText = "Create Your Account";
    document.getElementById("authSubtext").innerText = "Join Lonely Planet today";

    document.getElementById("nameInput").style.display = "block";
    document.getElementById("signupBtn").style.display = "block";
    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("signupLink").style.display = "none";
}


// Signup
function handleSignup() {
    const name = document.querySelector('input[placeholder="Enter your name"]').value.trim();
    const email = document.querySelector('input[placeholder="Enter your email"]').value.trim();
    const password = document.querySelector('input[placeholder="Enter password"]').value.trim();

    // ===== FORM VALIDATION =====
    if (!name) {
        alert("Name is required");
        return;
    }

    if (!email) {
        alert("Email is required");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Enter a valid email");
        return;
    }

    if (!password) {
        alert("Password is required");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    // ===== GET EXISTING USERS =====
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // ===== CHECK DUPLICATE EMAIL =====
    const emailExists = users.some(user => user.email === email);

    if (emailExists) {
        alert("Email already registered. Please login.");
        return;
    }

    // ===== SAVE NEW USER =====
    const newUser = { name, email, password };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", email);

    alert("Account created successfully!");
    closeSignin();
    updateNavbar();
}

// Login
function handleLogin() {
    const email = document.querySelector('input[placeholder="Enter your email"]').value.trim();
    const password = document.querySelector('input[placeholder="Enter password"]').value.trim();

    if (!email || !password) {
        alert("Email and password required");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
        user => user.email === email && user.password === password
    );

    if (!foundUser) {
        alert("Invalid email or password");
        return;
    }

    localStorage.setItem("loggedInUser", email);
    alert("Login successful!");
    closeSignin();
    updateNavbar();
}

// Logout
function logout() {
    localStorage.removeItem("loggedInUser");
    updateNavbar();
    alert("Logged out successfully");
}


// Update Navbar UI
function updateNavbar() {
    const loggedInEmail = localStorage.getItem("loggedInUser");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const currentUser = users.find(u => u.email === loggedInEmail);

    const showCart = document.getElementById("showCart");
    const welcomeUser = document.getElementById("welcomeUser");
    const signInBtn = document.getElementById("signInBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    if (currentUser) {
        welcomeUser.innerText = `Welcome, ${currentUser.name} 👋`;
        welcomeUser.style.display = "inline";
        logoutBtn.style.display = "inline-block";
        signInBtn.style.display = "none";
    } else {
        welcomeUser.style.display = "none";
        logoutBtn.style.display = "none";
        signInBtn.style.display = "inline-block";
    }

    // Show cart ALWAYS visible
    showCart.style.display = "inline";
}

updateNavbar()

// ================= SEARCH FUNCTIONALITY =================

document.getElementById("searchBtn").onclick = handleSearch;

document.getElementById("searchInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        handleSearch();
    }
});

function handleSearch() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();

    if (!query) {
        alert("Please enter something to search");
        return;
    }

    // Simple keyword routing
    if (query.includes("japan")) {
        alert("Showing trips related to Japan");
        // optional: scroll to trip section
        document.querySelector(".trip-section").scrollIntoView({ behavior: "smooth" });
    } 
    else if (query.includes("story")) {
        alert("Showing stories");
        document.querySelector(".stories-section").scrollIntoView({ behavior: "smooth" });
    } 
    else if (query.includes("trip")) {
        alert("Showing available trips");
        document.querySelector(".trip-section").scrollIntoView({ behavior: "smooth" });
    } 
    else {
        alert("No results found for: " + query);
    }
}


