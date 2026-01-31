/* ===================== AUTH PANEL ===================== */

function openSignin() {
    alert("Signin popup not added yet");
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


/* ===================== CART ===================== */
document.getElementById("showCart").onclick = () => {
    window.location.href = "cart.html";
};

/* ===================== NAV SEARCH ===================== */

const navSearchIcon = document.getElementById("navSearchIcon");
const navSearchInput = document.getElementById("navSearchInput");

if (navSearchIcon && navSearchInput) {
    navSearchIcon.onclick = () => {
        navSearchInput.style.display =
            navSearchInput.style.display === "block" ? "none" : "block";
        navSearchInput.focus();
    };

    navSearchInput.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            const q = navSearchInput.value.trim();
            if (!q) {
                alert("Please enter something to search");
                return;
            }
            alert("Searching stories for: " + q);
            navSearchInput.value = "";
            navSearchInput.style.display = "none";
        }
    });
}

/* ===================== HERO SLIDER ===================== */

let slideIndex = 0;

function moveSlide(dir) {
    const slider = document.getElementById("slider");
    const totalSlides = slider.children.length;

    slideIndex += dir;
    if (slideIndex < 0) slideIndex = totalSlides - 1;
    if (slideIndex >= totalSlides) slideIndex = 0;

    slider.style.transform = `translateX(-${slideIndex * 100}%)`;
}

/* ===================== ADS + PAGINATION ===================== */

const adsContainer = document.getElementById("adsContainer");
const pagination = document.getElementById("pagination");

const totalAds = 30;
const adsPerPage = 10;

const images = [
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1533631979416-1edc72d0b9bd"
];

const ads = [];

for (let i = 1; i <= totalAds; i++) {
    ads.push({
        title: `Sponsored Travel Ad #${i}`,
        img: images[Math.floor(Math.random() * images.length)]
    });
}

function loadAds(page) {
    adsContainer.innerHTML = "";

    const start = (page - 1) * adsPerPage;
    const pageAds = ads.slice(start, start + adsPerPage);

    pageAds.forEach(ad => {
        adsContainer.innerHTML += `
            <div class="card">
                <img src="${ad.img}">
                <div class="card-info">
                    <div class="card-category">ADVERTISEMENT</div>
                    <div class="card-title">${ad.title}</div>
                    <div class="card-meta">Dec 12, 2024 • 2 min read</div>
                    <div class="card-desc">Promotional travel recommendation.</div>
                </div>
            </div>
        `;
    });

    renderPagination(page);
}

function renderPagination(page) {
    pagination.innerHTML = "";
    const totalPages = Math.ceil(totalAds / adsPerPage);

    pagination.innerHTML += `
        <button ${page === 1 ? "disabled" : ""} onclick="loadAds(${page - 1})">
            Prev
        </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        pagination.innerHTML += `
            <button class="${i === page ? "active" : ""}"
                    onclick="loadAds(${i})">
                ${i}
            </button>
        `;
    }

    pagination.innerHTML += `
        <button ${page === totalPages ? "disabled" : ""} onclick="loadAds(${page + 1})">
            Next
        </button>
    `;
}

loadAds(1);
