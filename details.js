/* =====================================================
   AUTH + NAVBAR (SAME AS HOME)
===================================================== */

function openSignin() {
    alert("Sign in panel can be added here");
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


/* =====================================================
   NAV SEARCH (NO NAVBAR WIDTH EXPANSION)
===================================================== */

const navSearchIcon = document.getElementById("navSearchIcon");
const navSearchInput = document.getElementById("navSearchInput");

navSearchIcon.onclick = () => {
    navSearchInput.classList.toggle("active");
    navSearchInput.focus();
};

document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-search")) {
        navSearchInput.classList.remove("active");
    }
});

/* =====================================================
   TRIP DATA
===================================================== */

const destinations = [
    "Japan Golden Route","Peru & Machu Picchu","Thailand Island Escape",
    "Portugal Azores","Mexico City Culture","Iceland Ring Road",
    "South Africa Safari","Italy Amalfi Coast","Morocco Desert Tour",
    "Vietnam Mekong Delta","Spain Andalucia","Norway Fjords",
    "Scotland Highlands","Indonesia Bali","New Zealand Adventure"
];

const durations = [
    "7 DAYS / 6 NIGHTS","8 DAYS / 7 NIGHTS","9 DAYS / 8 NIGHTS",
    "10 DAYS / 9 NIGHTS","12 DAYS / 11 NIGHTS",
    "14 DAYS / 13 NIGHTS","15 DAYS / 14 NIGHTS"
];

const prices = [2200,2600,3100,3600,4200,4800,5500,6200,7500];

const images = [
    "https://picsum.photos/400/300?random=1",
    "https://picsum.photos/400/300?random=2",
    "https://picsum.photos/400/300?random=3",
    "https://picsum.photos/400/300?random=4",
    "https://picsum.photos/400/300?random=5",
    "https://picsum.photos/400/300?random=6",
    "https://picsum.photos/400/300?random=7",
    "https://picsum.photos/400/300?random=8"
];

/* =====================================================
   AUTO GENERATE TRIP CARDS
===================================================== */

const cardScroll = document.getElementById("cardScroll");

for (let i = 0; i < 30; i++) {
    cardScroll.innerHTML += `
        <div class="card">
            <div class="card-top">LONELY PLANET JOURNEYS</div>
            <img src="${images[i % images.length]}">
            <div class="card-body">
                <div class="days">${durations[Math.floor(Math.random()*durations.length)]}</div>
                <div class="title">${destinations[Math.floor(Math.random()*destinations.length)]}</div>
                <div class="price">
                    FROM $${prices[Math.floor(Math.random()*prices.length)]}
                    <span>per person</span>
                </div>
                <button>ADD TO CART</button>
            </div>
        </div>
    `;
}

/* =====================================================
   TRIP SLIDER (HOME STYLE)
===================================================== */

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let tripIndex = 0;
let visibleTrips = 4;
const gap = 20;

function getVisibleTrips() {
    if (window.innerWidth < 650) return 1;
    if (window.innerWidth < 900) return 2;
    if (window.innerWidth < 1200) return 3;
    return 4;
}

function updateTripSlider() {
    visibleTrips = getVisibleTrips();
    const cardWidth = cardScroll.children[0].offsetWidth + gap;
    const maxIndex = Math.max(0, cardScroll.children.length - visibleTrips);

    tripIndex = Math.min(tripIndex, maxIndex);
    cardScroll.style.transform = `translateX(-${tripIndex * cardWidth}px)`;

    leftBtn.style.display = tripIndex === 0 ? "none" : "grid";
    rightBtn.style.display = tripIndex >= maxIndex ? "none" : "grid";
}

rightBtn.onclick = () => {
    tripIndex++;
    updateTripSlider();
};

leftBtn.onclick = () => {
    tripIndex--;
    updateTripSlider();
};

window.addEventListener("resize", updateTripSlider);
window.addEventListener("load", () => setTimeout(updateTripSlider, 50));

/* =====================================================
   EXPLORE PLACES SLIDER
===================================================== */

const track = document.querySelector(".cards-track");
const placeCards = document.querySelectorAll(".place-card");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

let placeIndex = 0;
const placePerView = 5;
const placeWidth = placeCards[0].offsetWidth + 20;

next.onclick = () => {
    if (placeIndex < placeCards.length - placePerView) {
        placeIndex++;
        track.style.transform = `translateX(-${placeIndex * placeWidth}px)`;
    }
};

prev.onclick = () => {
    if (placeIndex > 0) {
        placeIndex--;
        track.style.transform = `translateX(-${placeIndex * placeWidth}px)`;
    }
};
