
document.addEventListener("DOMContentLoaded", () => {
  const couponKey = "shopWithMeCoupon";

  function getDiscount(subtotal) {
    return localStorage.getItem(couponKey) === "SAVE10"
      ? Math.round(subtotal * 0.10)
      : 0;
  }

  function renderCartPage() {
    const cart = ShopCart.get();
    const root = document.getElementById("fullCartItems");

    document.getElementById("cartPageCount").textContent =
      `${ShopCart.count()} item(s) in your cart`;

    if (!cart.length) {
      root.innerHTML = `
        <div class="empty-state">
          <div class="empty-bag">♡</div>
          <h2>Your cart is empty</h2>
          <p class="muted">You haven't added anything yet.</p>
          <a href="collection.html" class="btn btn-dark">Continue Shopping</a>
        </div>`;
    } else {
      root.innerHTML = cart.map(item => {
        const key = `${item.id}-${item.size}-${item.color}`;

        return `
          <article class="cart-page-item">
            <a href="product.html?id=${item.id}">
              <img src="${item.image}" alt="${item.name}">
            </a>

            <div class="cart-page-item-info">
              <h3><a href="product.html?id=${item.id}">${item.name}</a></h3>
              <p class="muted tiny">Size: ${item.size} · Colour: ${item.color}</p>
              <strong>${formatPrice(item.price)}</strong>

              <div class="quantity-stepper">
                <button data-action="minus" data-key="${key}">−</button>
                <span>${item.quantity}</span>
                <button data-action="plus" data-key="${key}">+</button>
              </div>

              <button class="remove-link" data-action="remove" data-key="${key}">
                Remove
              </button>
            </div>

            <strong class="item-total">
              ${formatPrice(item.price * item.quantity)}
            </strong>
          </article>`;
      }).join("");

      root.querySelectorAll("[data-action]").forEach(button => {
        button.addEventListener("click", () => {
          const action = button.dataset.action;
          const key = button.dataset.key;

          if (action === "remove") {
            ShopCart.remove(key);
          } else {
            ShopCart.update(key, action === "plus" ? 1 : -1);
          }

          renderCartPage();
        });
      });
    }

    const sub = ShopCart.subtotal();
    const discount = getDiscount(sub);
    const delivery = sub === 0 ? 0 : (sub >= 1999 ? 0 : 99);

    document.getElementById("cartSubtotal").textContent = formatPrice(sub);
    document.getElementById("cartDiscount").textContent = `−${formatPrice(discount)}`;
    document.getElementById("cartDelivery").textContent =
      delivery === 0 ? "FREE" : formatPrice(delivery);

    document.getElementById("cartTotal").textContent =
      formatPrice(sub - discount + delivery);

    document.getElementById("proceedCheckout").style.pointerEvents =
      cart.length ? "auto" : "none";

    document.getElementById("proceedCheckout").style.opacity =
      cart.length ? "1" : ".45";

    if (localStorage.getItem(couponKey) === "SAVE10") {
      document.getElementById("couponMessage").textContent =
        "SAVE10 applied: 10% discount.";
    }
  }

  document.getElementById("applyCoupon").addEventListener("click", () => {
    const value = document.getElementById("couponInput").value.trim().toUpperCase();
    const message = document.getElementById("couponMessage");

    if (value === "SAVE10" && ShopCart.subtotal() > 0) {
      localStorage.setItem(couponKey, value);
      message.textContent = "Coupon applied successfully! 10% off.";
      message.className = "form-message success-text";
    } else {
      localStorage.removeItem(couponKey);

      message.textContent = value === "SAVE10"
        ? "Add a product before applying the coupon."
        : "Invalid coupon code. Try SAVE10.";

      message.className = "form-message error-text";
    }

    renderCartPage();
  });

  document.addEventListener("shopcart:updated", renderCartPage);

  renderCartPage();
});
