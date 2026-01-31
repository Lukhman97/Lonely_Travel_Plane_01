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
navSearchInput.addEventListener("keydown", function (e) {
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




// ================= TRIP SLIDER =================

const tripScroll = document.getElementById("tripScroll");
const tripLeft = document.getElementById("tripLeft");
const tripRight = document.getElementById("tripRight");

tripRight.onclick = () => {
    tripScroll.scrollBy({ left: 300, behavior: "smooth" });
};

tripLeft.onclick = () => {
    tripScroll.scrollBy({ left: -300, behavior: "smooth" });
};


// ================= FEATURED DESTINATION SLIDER =================

const featScroll = document.getElementById("featuredScroll");
const featLeft = document.getElementById("featLeft");
const featRight = document.getElementById("featRight");

const featScrollAmount = 300;

featRight.onclick = () => {
    featScroll.scrollBy({ left: featScrollAmount, behavior: "smooth" });
};

featLeft.onclick = () => {
    featScroll.scrollBy({ left: -featScrollAmount, behavior: "smooth" });
};


// ================= STORIES SLIDER =================

const storyScroll = document.getElementById("storiesScroll");

document.getElementById("storyLeft").onclick = () => {
    storyScroll.scrollBy({ left: -300, behavior: "smooth" });
};

document.getElementById("storyRight").onclick = () => {
    storyScroll.scrollBy({ left: 300, behavior: "smooth" });
};


// ================= CART =================

document.getElementById("showCart").onclick = () => {
    window.location.href = "cart.html";
};


// ================= MAIN SEARCH =================

document.getElementById("searchBtn").onclick = handleSearch;

document.getElementById("searchInput").addEventListener("keydown", function (e) {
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

    if (query.includes("japan")) {
        alert("Showing trips related to Japan");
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


// =================================================================
// ====================== AUTH / SIGN-IN LOGIC ======================
// =================================================================


// ================= MODALS =================

// function openModal() {
//     document.getElementById("bookModal").style.display = "flex";
// }

// function closeModal() {
//     document.getElementById("bookModal").style.display = "none";
// }

// function openSignin() {
//     document.getElementById("signinPanel").classList.add("active");
// }

// function closeSignin() {
//     document.getElementById("signinPanel").classList.remove("active");
// }

// ---------- SWITCH UI ----------

// function switchToLogin() {
//     document.getElementById("authTitle").innerText = "Welcome Back";
//     document.getElementById("authSubtext").innerText = "Login to continue your journey";

//     document.getElementById("nameInput").style.display = "none";
//     document.getElementById("signupBtn").style.display = "none";
//     document.getElementById("loginBtn").style.display = "block";
//     document.getElementById("signupLink").style.display = "block";
// }

// function switchToSignup() {
//     document.getElementById("authTitle").innerText = "Create Your Account";
//     document.getElementById("authSubtext").innerText = "Join Lonely Planet today";

//     document.getElementById("nameInput").style.display = "block";
//     document.getElementById("signupBtn").style.display = "block";
//     document.getElementById("loginBtn").style.display = "none";
//     document.getElementById("signupLink").style.display = "none";
// }


// // ---------- SIGNUP ----------

// function handleSignup() {
//     const name = document.getElementById("signupName").value.trim();
//     const email = document.getElementById("signupEmail").value.trim();
//     const password = document.getElementById("signupPassword").value.trim();

//     if (!name || !email || !password) {
//         alert("All fields are required");
//         return;
//     }

//     if (!email.includes("@") || !email.includes(".")) {
//         alert("Enter a valid email");
//         return;
//     }

//     if (password.length < 6) {
//         alert("Password must be at least 6 characters");
//         return;
//     }

//     let users = JSON.parse(localStorage.getItem("users")) || [];

//     if (users.some(user => user.email === email)) {
//         alert("Email already registered");
//         return;
//     }

//     users.push({ name, email, password });
//     localStorage.setItem("users", JSON.stringify(users));
//     localStorage.setItem("loggedInUser", email);

//     alert("Account created successfully!");
//     closeSignin();
//     updateNavbar();
// }


// // ---------- LOGIN ----------

// function handleLogin() {
//     const email = document.getElementById("loginEmail").value.trim();
//     const password = document.getElementById("loginPassword").value.trim();

//     if (!email || !password) {
//         alert("Email and password required");
//         return;
//     }

//     let users = JSON.parse(localStorage.getItem("users")) || [];

//     const user = users.find(u => u.email === email && u.password === password);

//     if (!user) {
//         alert("Invalid email or password");
//         return;
//     }

//     localStorage.setItem("loggedInUser", email);
//     alert("Login successful!");
//     closeSignin();
//     updateNavbar();
// }


// // ---------- LOGOUT ----------

// function logout() {
//     localStorage.removeItem("loggedInUser");
//     updateNavbar();
//     alert("Logged out successfully");
// }


// // ---------- UPDATE NAVBAR ----------

// function updateNavbar() {
//     const loggedInEmail = localStorage.getItem("loggedInUser");
//     const users = JSON.parse(localStorage.getItem("users")) || [];
//     const currentUser = users.find(u => u.email === loggedInEmail);

//     const welcomeUser = document.getElementById("welcomeUser");
//     const signInBtn = document.getElementById("signInBtn");
//     const logoutBtn = document.getElementById("logoutBtn");
//     const showCart = document.getElementById("showCart");

//     if (currentUser) {
//         welcomeUser.innerText = `Welcome, ${currentUser.name} 👋`;
//         welcomeUser.style.display = "inline";
//         logoutBtn.style.display = "inline-block";
//         signInBtn.style.display = "none";
//     } else {
//         welcomeUser.style.display = "none";
//         logoutBtn.style.display = "none";
//         signInBtn.style.display = "inline-block";
//     }

//     showCart.style.display = "inline";
// }

// // Run on page load
// updateNavbar();

// ================= LOGIN =================
// ================= SIGN IN MODAL =================
// ---------- OPEN / CLOSE MODAL ----------
function openSettings() {
    document.getElementById("settingsModal").style.display = "flex";
}

function closeSettings() {
    document.getElementById("settingsModal").style.display = "none";
}

function changePassword() {
    alert("Change password feature coming soon 🔐");
}


function openSignin() {
    document.getElementById("signinPanel").classList.add("active");
}

function closeSignin() {
    document.getElementById("signinPanel").classList.remove("active");
}

// ---------- LOGIN ----------
function handleLogin() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid email or password");
        return;
    }

    // LOGIN SUCCESS
    localStorage.setItem("loggedInUser", "true"); // simple flag
    closeSignin();
    updateNavbar();
}

// ---------- LOGOUT ----------
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}

// ---------- NAVBAR UPDATE ----------
function updateNavbar() {
    const isLoggedIn = localStorage.getItem("loggedInUser");

    const signInBtn = document.getElementById("signInBtn");
    const userMenu = document.getElementById("userMenu");

    if (isLoggedIn) {
        signInBtn.style.display = "none";
        userMenu.style.display = "inline-flex";
    } else {
        signInBtn.style.display = "inline-block";
        userMenu.style.display = "none";
    }
}

// ---------- ON PAGE LOAD ----------
document.addEventListener("DOMContentLoaded", updateNavbar);

// ---------- SETTINGS ----------

