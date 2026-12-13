
(() => {
  const STORAGE_KEY = "shopWithMeCart";
  const FREE_DELIVERY_LIMIT = 1999;

  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  };

  const save = cart => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    render();
    document.dispatchEvent(new CustomEvent("shopcart:updated", {detail:{cart}}));
  };

  const get = () => read();

  const count = () => read().reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = () => read().reduce((sum, item) => sum + item.price * item.quantity, 0);

  const add = (id, quantity = 1, options = {}) => {
    const product = getProductById(id);
    if (!product) return;

    const size = options.size || product.sizes[0];
    const color = options.color || product.colors[0];
    const cart = read();

    const existing = cart.find(item =>
      item.id === product.id &&
      item.size === size &&
      item.color === color
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        id:product.id,
        name:product.name,
        price:product.price,
        image:product.image,
        quantity,
        size,
        color
      });
    }

    save(cart);
    openDrawer();
  };

  const update = (key, delta) => {
    const cart = read();
    const item = cart.find(entry =>
      `${entry.id}-${entry.size}-${entry.color}` === key
    );

    if (!item) return;

    item.quantity = Math.max(1, item.quantity + delta);
    save(cart);
  };

  const remove = key => {
    save(read().filter(item =>
      `${item.id}-${item.size}-${item.color}` !== key
    ));
  };

  const clear = () => save([]);

  function openDrawer() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");

    if (!drawer || !overlay) return;

    drawer.classList.add("open");
    overlay.classList.add("show");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("cartOverlay")?.classList.remove("show");
    document.getElementById("cartDrawer")?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function render() {
    const cart = read();

    document.querySelectorAll(".cartCount").forEach(el => {
      el.textContent = count();
    });

    const drawerItems = document.getElementById("drawerItems");

    if (drawerItems) {
      drawerItems.innerHTML = cart.length
        ? cart.map(item => {
            const key = `${item.id}-${item.size}-${item.color}`;

            return `
              <article class="drawer-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="drawer-item-info">
                  <h3>${item.name}</h3>
                  <p class="muted tiny">Size: ${item.size} · Colour: ${item.color}</p>
                  <strong>${formatPrice(item.price)}</strong>

                  <div class="quantity-stepper compact">
                    <button data-cart-action="minus" data-key="${key}">−</button>
                    <span>${item.quantity}</span>
                    <button data-cart-action="plus" data-key="${key}">+</button>
                  </div>

                  <button class="remove-link" data-cart-action="remove" data-key="${key}">Remove</button>
                </div>
              </article>`;
          }).join("")
        : `
          <div class="empty-state compact-empty">
            <div class="empty-bag">♡</div>
            <h3>Your cart is empty</h3>
            <p class="muted">Add something you love.</p>
            <a href="collection.html" class="btn btn-dark btn-small">Start shopping</a>
          </div>`;

      drawerItems.querySelectorAll("[data-cart-action]").forEach(button => {
        button.addEventListener("click", () => {
          const action = button.dataset.cartAction;
          const key = button.dataset.key;

          if (action === "remove") remove(key);
          else update(key, action === "plus" ? 1 : -1);
        });
      });
    }

    const drawerSubtotal = document.getElementById("drawerSubtotal");
    if (drawerSubtotal) drawerSubtotal.textContent = formatPrice(subtotal());

    const drawerCount = document.getElementById("drawerItemCount");
    if (drawerCount) {
      drawerCount.textContent = `${count()} item${count() === 1 ? "" : "s"}`;
    }

    const progress = document.getElementById("shippingProgress");
    const shippingMessage = document.getElementById("shippingMessage");

    if (progress) {
      progress.style.width = `${Math.min(100, subtotal() / FREE_DELIVERY_LIMIT * 100)}%`;
    }

    if (shippingMessage) {
      shippingMessage.textContent = subtotal() >= FREE_DELIVERY_LIMIT
        ? "Great! Your order qualifies for free delivery."
        : `Add ${formatPrice(FREE_DELIVERY_LIMIT - subtotal())} more for free delivery.`;
    }
  }

  window.ShopCart = {
    get, count, subtotal, add, update, remove, clear,
    openDrawer, closeDrawer, render
  };

  document.addEventListener("DOMContentLoaded", () => {
    render();

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeDrawer();
    });
  });
})();
