
let cart = JSON.parse(localStorage.getItem("shopCart")) || [];

function saveCart() {
    localStorage.setItem("shopCart", JSON.stringify(cart));
}

function addToCart(productId, quantity = 1) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            quantity: quantity
        });
    }

    saveCart();
    updateCart();

    alert(`${product.name} added to cart!`);
}

function updateCart() {
    const cartCount = document.querySelectorAll(".cartCount");

    let totalQuantity = 0;

    cart.forEach(item => {
        totalQuantity += item.quantity;
    });

    cartCount.forEach(element => {
        element.textContent = totalQuantity;
    });

    renderDrawerCart();
    renderFullCart();
}

function getCartTotal() {
    let total = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (product) {
            total += product.price * item.quantity;
        }
    });

    return total;
}

function renderDrawerCart() {
    const cartItems = document.getElementById("cartItems");
    const cartSubtotal = document.getElementById("cartSubtotal");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
    } else {
        cartItems.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            if (!product) return "";

            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">

                    <div class="cart-item-info">
                        <h4>${product.name}</h4>
                        <p>₹${product.price}</p>

                        <div class="quantity-controls">
                            <button data-action="decrease" data-id="${product.id}">−</button>
                            <span>${item.quantity}</span>
                            <button data-action="increase" data-id="${product.id}">+</button>
                        </div>

                        <button class="remove-item" data-action="remove" data-id="${product.id}">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    if (cartSubtotal) {
        cartSubtotal.textContent = `₹${getCartTotal()}`;
    }
}

function renderFullCart() {
    const fullCartItems = document.getElementById("fullCartItems");
    const fullCartSubtotal = document.getElementById("fullCartSubtotal");

    if (!fullCartItems) return;

    if (cart.length === 0) {
        fullCartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty.</p>
            <a href="collection.html" class="continue-shopping">Start Shopping</a>
        `;
    } else {
        fullCartItems.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            if (!product) return "";

            return `
                <div class="full-cart-item">
                    <img src="${product.image}" alt="${product.name}">

                    <div>
                        <h3>${product.name}</h3>
                        <p>₹${product.price}</p>

                        <div class="quantity-controls">
                            <button data-action="decrease" data-id="${product.id}">−</button>
                            <span>${item.quantity}</span>
                            <button data-action="increase" data-id="${product.id}">+</button>
                        </div>

                        <button class="remove-item" data-action="remove" data-id="${product.id}">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    if (fullCartSubtotal) {
        fullCartSubtotal.textContent = `₹${getCartTotal()}`;
    }
}

// CART BUTTON ACTIONS
document.addEventListener("click", function(event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(p => p.id === productId);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== productId);
        }
    }

    if (action === "remove") {
        cart = cart.filter(p => p.id !== productId);
    }

    saveCart();
    updateCart();
});

// CART DRAWER
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
    if (!cartDrawer || !cartOverlay) return;

    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
}

function closeCart() {
    if (!cartDrawer || !cartOverlay) return;

    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
}

document.getElementById("openCart")?.addEventListener("click", openCart);
document.getElementById("closeCart")?.addEventListener("click", closeCart);
cartOverlay?.addEventListener("click", closeCart);

// HAMBURGER MENU
const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

hamburger?.addEventListener("click", () => {
    navbar?.classList.toggle("active");
});

// CHECKOUT PLACEHOLDER
document.getElementById("checkoutButton")?.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Checkout functionality is not connected yet.");
    }
});

// INITIAL CART LOAD
updateCart();
