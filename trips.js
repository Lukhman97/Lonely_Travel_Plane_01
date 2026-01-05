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

function logout() {
    localStorage.removeItem("loggedInUser");
    updateNavbar();
    alert("Logged out successfully");
}

function updateNavbar() {
    const email = localStorage.getItem("loggedInUser");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email);

    const welcomeUser = document.getElementById("welcomeUser");
    const signInBtn = document.getElementById("signInBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    if (user) {
        welcomeUser.innerText = `Welcome, ${user.name} 👋`;
        welcomeUser.style.display = "inline";
        signInBtn.style.display = "none";
        logoutBtn.style.display = "inline-block";
    } else {
        welcomeUser.style.display = "none";
        signInBtn.style.display = "inline-block";
        logoutBtn.style.display = "none";
    }
}

updateNavbar();

/* =====================================================
   CART (REDIRECT)
===================================================== */

const showCart = document.getElementById("showCart");

if (showCart) {
    showCart.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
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
