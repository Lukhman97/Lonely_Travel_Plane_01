/* ===================== AUTH PANEL ===================== */

function openSignin() {
    document.getElementById("signinPanel").classList.add("active");
}

function closeSignin() {
    document.getElementById("signinPanel").classList.remove("active");
}

/* ===================== SIGNUP ===================== */
function handleSignup() {
    const name = document.querySelector('input[placeholder="Enter your name"]').value.trim();
    const email = document.querySelector('input[placeholder="Enter your email"]').value.trim();
    const password = document.querySelector('input[placeholder="Enter password"]').value.trim();

    if (!name || !email || !password) {
        alert("All fields are required");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Enter a valid email");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.email === email)) {
        alert("Email already registered. Please login.");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", email);

    alert("Account created successfully!");
    closeSignin();
    updateNavbar();
}

/* ===================== LOGIN ===================== */
function handleLogin() {
    const email = document.querySelector('input[placeholder="Enter your email"]').value.trim();
    const password = document.querySelector('input[placeholder="Enter password"]').value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid email or password");
        return;
    }

    localStorage.setItem("loggedInUser", email);
    alert("Login successful!");
    closeSignin();
    updateNavbar();
}

/* ===================== LOGOUT ===================== */
function logout() {
    localStorage.removeItem("loggedInUser");
    updateNavbar();
    alert("Logged out successfully");
}

/* ===================== NAVBAR UPDATE ===================== */
function updateNavbar() {
    const email = localStorage.getItem("loggedInUser");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email);

    const welcomeUser = document.getElementById("welcomeUser");
    const signInBtn = document.getElementById("signInBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const showCart = document.getElementById("showCart");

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

    showCart.style.display = "inline";
}

updateNavbar();

/* ===================== CART ===================== */
const showCartBtn = document.getElementById("showCart");
if (showCartBtn) {
    showCartBtn.onclick = () => {
        window.location.href = "cart.html";
    };
}


/* ===================== DESTINATION DATA ===================== */
const places = [
    { name: "Trans-Siberian Railway", type: "region", image: "https://picsum.photos/id/1018/400" },
    { name: "Wadi Mujib", type: "region", image: "https://picsum.photos/id/1025/400" },
    { name: "Khao Sok National Park", type: "region", image: "https://picsum.photos/id/1040/400" },
    { name: "Agafay Desert", type: "city", image: "https://picsum.photos/id/1041/400" },
    { name: "France", type: "country", image: "https://picsum.photos/id/1050/400" },
    { name: "Japan", type: "country", image: "https://picsum.photos/id/1051/400" },
    { name: "Canada", type: "country", image: "https://picsum.photos/id/1052/400" },
    { name: "Brazil", type: "country", image: "https://picsum.photos/id/1060/400" },
    { name: "Kenya", type: "country", image: "https://picsum.photos/id/1070/400" },
    { name: "Nepal", type: "country", image: "https://picsum.photos/id/1080/400" },
    { name: "Swiss Alps", type: "region", image: "https://picsum.photos/id/1015/400" },
    { name: "Sahara Dunes", type: "region", image: "https://picsum.photos/id/1048/400" },
    { name: "New York City", type: "city", image: "https://picsum.photos/id/1011/400" },
    { name: "London", type: "city", image: "https://picsum.photos/id/1012/400" },
    { name: "Barcelona", type: "city", image: "https://picsum.photos/id/1013/400" },
    { name: "Rome", type: "city", image: "https://picsum.photos/id/1014/400" }
];

let itemsPerPage = 9;
let currentPage = 1;
let filteredPlaces = [...places];

/* ===================== RENDER PLACES ===================== */
function renderPlaces(list) {
    const grid = document.getElementById("placesGrid");
    grid.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    list.slice(start, end).forEach(place => {
        grid.innerHTML += `
            <div class="card">
                <img src="${place.image}">
                <div class="card-content">
                    <div class="type">${place.type}</div>
                    <div class="name">${place.name}</div>
                </div>
            </div>
        `;
    });

    renderPagination(list.length);
}

/* ===================== PAGINATION ===================== */
function renderPagination(total) {
    const container = document.getElementById("pagination");
    container.innerHTML = "";

    const totalPages = Math.ceil(total / itemsPerPage);

    container.innerHTML += `
        <button class="page-btn ${currentPage === 1 ? "disabled" : ""}"
        onclick="goToPage(${currentPage - 1})">‹</button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        container.innerHTML += `
            <button class="page-btn ${i === currentPage ? "active" : ""}"
            onclick="goToPage(${i})">${i}</button>
        `;
    }

    container.innerHTML += `
        <button class="page-btn ${currentPage === totalPages ? "disabled" : ""}"
        onclick="goToPage(${currentPage + 1})">›</button>
    `;
}

function goToPage(page) {
    currentPage = page;
    renderPlaces(filteredPlaces);
}

/* ===================== FILTER + SORT ===================== */
function applyFilters() {
    const filter = document.getElementById("filterSelect").value;
    const sort = document.getElementById("sortSelect").value;

    filteredPlaces = [...places];

    if (filter !== "all") {
        filteredPlaces = filteredPlaces.filter(p => p.type === filter);
    }

    if (sort === "az") filteredPlaces.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") filteredPlaces.sort((a, b) => b.name.localeCompare(a.name));

    currentPage = 1;
    renderPlaces(filteredPlaces);
}

document.getElementById("filterSelect").addEventListener("change", applyFilters);
document.getElementById("sortSelect").addEventListener("change", applyFilters);

renderPlaces(filteredPlaces);


/* ================= NAV SEARCH (DESTINATION PAGE) ================= */

const navSearchIcon = document.getElementById("navSearchIcon");
const navSearchInput = document.getElementById("navSearchInput");

if (navSearchIcon && navSearchInput) {

    navSearchIcon.onclick = () => {
        navSearchInput.style.display =
            navSearchInput.style.display === "none" ? "block" : "none";
        navSearchInput.focus();
    };

    navSearchInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            const query = navSearchInput.value.trim().toLowerCase();

            if (!query) {
                alert("Please enter something to search");
                return;
            }

            // ✅ REAL SEARCH
            filteredPlaces = places.filter(place =>
                place.name.toLowerCase().includes(query) ||
                place.type.toLowerCase().includes(query)
            );

            if (filteredPlaces.length === 0) {
                alert("No results found for: " + query);
            } else {
                currentPage = 1;
                renderPlaces(filteredPlaces);
                document.getElementById("placesGrid")
                    .scrollIntoView({ behavior: "smooth" });
            }

            navSearchInput.value = "";
            navSearchInput.style.display = "none";
        }
    });
}

