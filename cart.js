// ================= CART STORAGE =================
const CART_KEY = "cartItems";

// Get cart
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// Save cart
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// ADD TO CART
function addToCart(id, title, price, image) {
    let cart = getCart();

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id,
            title,
            price,
            image,
            qty: 1
        });
    }

    saveCart(cart);
    alert("Added to cart");
}

// REMOVE ITEM
function removeFromCart(id) {
    let cart = getCart().filter(item => item.id !== id);
    saveCart(cart);
    renderCart();
}
