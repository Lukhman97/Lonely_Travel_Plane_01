/* ===================== AUTH PANEL ===================== */

function openSignin() {
    alert("Signin popup not added yet");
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
