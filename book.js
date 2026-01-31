/* ======================================================
   AUTH + NAVBAR (SAME AS HOME PAGE)
====================================================== */

function openSignin() {
    const panel = document.getElementById("signinPanel");
    if (panel) panel.classList.add("active");
}

function closeSignin() {
    const panel = document.getElementById("signinPanel");
    if (panel) panel.classList.remove("active");
}

function handleSignup() {
    const name = document.querySelector('input[placeholder="Enter your name"]')?.value.trim();
    const email = document.querySelector('input[placeholder="Enter your email"]')?.value.trim();
    const password = document.querySelector('input[placeholder="Enter password"]')?.value.trim();

    if (!name || !email || !password) {
        alert("All fields are required");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.email === email)) {
        alert("Email already registered");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", email);

    alert("Account created successfully!");
    closeSignin();
    updateNavbar();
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


/* ================= CART ================= */
const showCartBtn = document.getElementById("showCart");
if (showCartBtn) {
    showCartBtn.onclick = () => window.location.href = "cart.html";
}

/* ======================================================
   NAV SEARCH (BOOK PAGE)
====================================================== */
const navSearchIcon = document.getElementById("navSearchIcon");
const navSearchInput = document.getElementById("navSearchInput");

if (navSearchIcon && navSearchInput) {
    navSearchIcon.onclick = () => {
        navSearchInput.style.display =
            navSearchInput.style.display === "none" ? "block" : "none";
        navSearchInput.focus();
    };

    navSearchInput.addEventListener("keypress", e => {
        if (e.key === "Enter") {
            const q = navSearchInput.value.toLowerCase().trim();
            if (!q) return;

            // simple routing
            if (q.includes("book") || q.includes("gift")) {
                document.querySelector(".gift-section")?.scrollIntoView({ behavior: "smooth" });
            } else if (q.includes("collection")) {
                document.querySelector(".wrapper")?.scrollIntoView({ behavior: "smooth" });
            } else {
                alert("No results found for: " + q);
            }

            navSearchInput.value = "";
            navSearchInput.style.display = "none";
        }
    });
}

/* ======================================================
   HERO BACKGROUND COLOR SWITCH
====================================================== */
const colors = ["#c90f1a","#0057b8","#0a6847","#111","#ff8c00"];
let colorIndex = 0;

const colorBtn = document.getElementById("colorBtn");
const heroSection = document.getElementById("heroSection");

if (colorBtn && heroSection) {
    colorBtn.addEventListener("click", () => {
        colorIndex = (colorIndex + 1) % colors.length;
        heroSection.style.background = colors[colorIndex];
    });
}

/* ======================================================
   BOOK SLIDER (TOP GIFTS)
====================================================== */
(function(){
    const slider = document.getElementById('bookSlider');
    const prev = document.getElementById('prevBtn');
    const next = document.getElementById('nextBtn');
    if (!slider || !prev || !next) return;

    const cardWidth = 260;
    const gap = 60;
    let currentSlide = 0;

    function getCardsPerPage() {
        if (window.innerWidth < 720) return 2;
        if (window.innerWidth < 1100) return 3;
        return 5;
    }

    function update() {
        const perPage = getCardsPerPage();
        const totalCards = slider.children.length;
        const totalSlides = Math.ceil(totalCards / perPage);
        const move = perPage * (cardWidth + gap);
        currentSlide = Math.max(0, Math.min(currentSlide, totalSlides - 1));
        slider.style.transform = `translateX(${-currentSlide * move}px)`;
        prev.disabled = currentSlide === 0;
        next.disabled = currentSlide === totalSlides - 1;
    }

    prev.onclick = () => { currentSlide--; update(); };
    next.onclick = () => { currentSlide++; update(); };
    window.addEventListener("resize", update);
    update();
})();

/* ======================================================
   DESTINATION GUIDES (LEFT LIST CLICK)
====================================================== */
(function(){
    const bgPanel = document.getElementById("bgPanel");
    const bookImg = document.getElementById("bookImg");
    if (!bgPanel || !bookImg) return;

    const images = {
        japan:{bg:"https://images.unsplash.com/photo-1506744038136-46273834b3fb",book:"https://cdn.shopify.com/s/files/1/0507/4658/5843/products/JP_TG_1.jpg"},
        thailand:{bg:"https://images.unsplash.com/photo-1507537297725-24a1c029d3ca",book:"https://cdn.shopify.com/s/files/1/0507/4658/5843/products/TH_TG.jpg"},
        china:{bg:"https://images.unsplash.com/photo-1505842465776-3d90f6163101",book:"https://cdn.shopify.com/s/files/1/0507/4658/5843/products/CN_TG.jpg"},
        italy:{bg:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34",book:"https://cdn.shopify.com/s/files/1/0507/4658/5843/products/IT_TG.jpg"}
    };

    document.querySelectorAll(".destination-item").forEach(item => {
        item.onclick = () => {
            document.querySelector(".destination-item.active")?.classList.remove("active");
            item.classList.add("active");
            const key = item.dataset.img;
            if (images[key]) {
                bgPanel.style.backgroundImage = `url('${images[key].bg}')`;
                bookImg.src = images[key].book;
            }
        };
    });
})();

/* ======================================================
   COLLECTION SLIDER
====================================================== */
const slider = document.getElementById('cardSlider');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');

if (slider && leftBtn && rightBtn) {
    let currentIndex = 0;
    const gap = 20;

    function visibleCount() {
        if (window.innerWidth < 650) return 1;
        if (window.innerWidth < 1000) return 2;
        return 3;
    }

    function updateLayout() {
        const cards = slider.children.length;
        const cardWidth = slider.children[0].offsetWidth + gap;
        const max = Math.max(0, cards - visibleCount());
        currentIndex = Math.min(currentIndex, max);
        slider.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
        leftBtn.style.display = currentIndex === 0 ? "none" : "grid";
        rightBtn.style.display = currentIndex >= max ? "none" : "grid";
    }

    rightBtn.onclick = () => { currentIndex++; updateLayout(); };
    leftBtn.onclick = () => { currentIndex--; updateLayout(); };

    window.addEventListener("resize", updateLayout);
    window.addEventListener("load", updateLayout);
}

/* ======================================================
   GIFT CAROUSEL
====================================================== */
const giftCarousel = document.getElementById("giftCarousel");
const giftLeft = document.getElementById("giftLeft");
const giftRight = document.getElementById("giftRight");

if (giftCarousel && giftLeft && giftRight) {
    giftRight.onclick = () => giftCarousel.scrollBy({ left: 300, behavior: "smooth" });
    giftLeft.onclick = () => giftCarousel.scrollBy({ left: -300, behavior: "smooth" });
}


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
    updateNavbar();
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

