/* =====================================================
   NAV SEARCH (TOP NAVBAR)
===================================================== */

const navSearchIcon = document.getElementById("navSearchIcon");
const navSearchInput = document.getElementById("navSearchInput");

if (navSearchIcon && navSearchInput) {
    navSearchIcon.addEventListener("click", () => {
        navSearchInput.style.display =
            navSearchInput.style.display === "block" ? "none" : "block";
        navSearchInput.focus();
    });

    navSearchInput.addEventListener("keypress", e => {
        if (e.key === "Enter") {
            const q = navSearchInput.value.trim().toLowerCase();

            if (!q) {
                alert("Please enter something to search");
                return;
            }

            if (q.includes("japan") || q.includes("trip")) {
                document
                    .querySelector(".ready-travel-section")
                    ?.scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("unique")) {
                document
                    .querySelector(".unique-section")
                    ?.scrollIntoView({ behavior: "smooth" });
            } else {
                alert("No results found for: " + q);
            }

            navSearchInput.value = "";
            navSearchInput.style.display = "none";
        }
    });
}

/* =====================================================
   AUTH PANEL (SAME AS HOME / DESTINATION)
===================================================== */

function openSignin() {
    document.getElementById("signinPanel")?.classList.add("active");
}

function closeSignin() {
    document.getElementById("signinPanel")?.classList.remove("active");
}
function addToCart(id, name, price, img) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ id, name, price, img, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

/* =====================================================
   TRAVEL SLIDER
===================================================== */

const travelCarousel = document.getElementById("travelCarousel");
const travelLeft = document.getElementById("travelLeft");
const travelRight = document.getElementById("travelRight");

if (travelCarousel && travelLeft && travelRight) {
    travelRight.onclick = () =>
        travelCarousel.scrollBy({ left: 360, behavior: "smooth" });

    travelLeft.onclick = () =>
        travelCarousel.scrollBy({ left: -360, behavior: "smooth" });
}

/* =====================================================
   UNIQUE EXPERIENCE SLIDER
===================================================== */

const uniqueCarousel = document.getElementById("uniqueCarousel");
const uniquePrev = document.getElementById("uniquePrev");
const uniqueNext = document.getElementById("uniqueNext");

if (uniqueCarousel && uniquePrev && uniqueNext) {
    uniqueNext.onclick = () =>
        uniqueCarousel.scrollBy({ left: 400, behavior: "smooth" });

    uniquePrev.onclick = () =>
        uniqueCarousel.scrollBy({ left: -400, behavior: "smooth" });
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
function openSettings() {
    document.getElementById("settingsModal").style.display = "flex";
}

function closeSettings() {
    document.getElementById("settingsModal").style.display = "none";
}

function changePassword() {
    alert("Change password feature coming soon 🔐");
}
