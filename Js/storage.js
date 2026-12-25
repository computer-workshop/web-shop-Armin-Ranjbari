
const CART_KEY = "cart";
const ORDERS_KEY = "orders";

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product) {
    const cart = getCart();

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            qty: 1
        });
    }

    saveCart(cart);
}

function getOrders() {
    try {
        return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    } catch {
        return [];
    }
}

function saveOrder(order) {
    const orders = getOrders();
    orders.push(order);

    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce((sum, product) => {
        return sum + (Number(product.qty) || 0);
    }, 0);

    document.querySelectorAll("#cart-count").forEach(element => {
        element.textContent = count.toLocaleString("en-US");
    });
}

document.addEventListener("DOMContentLoaded", function() {
    updateCartCount();
});