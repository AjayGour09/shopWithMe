
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");

  if (header) {
    header.innerHTML = `
      <header class="site-header">
        <div class="header-inner container">
          <button class="hamburger" id="hamburger">☰</button>

          <a class="brand" href="index.html">
            <span class="brand-mark">S</span>
            <span>ShopWithMe<small>STYLE YOUR EVERYDAY</small></span>
          </a>

          <nav class="main-nav" id="mainNav">
            <a href="index.html">Home</a>
            <a href="collection.html">Collection</a>
            <a href="collection.html?category=Women">Women</a>
            <a href="collection.html?category=Men">Men</a>
            <a href="contact.html">Contact</a>
          </nav>

          <div class="header-tools">
            <form class="header-search" id="headerSearch">
              <input id="globalSearch" type="search" placeholder="Search products...">
              <button>⌕</button>
            </form>

            <a class="account-shortcut" href="account.html">♙</a>

            <button class="cart-shortcut" id="openCart">
              ♧ <span class="cart-count cartCount">0</span>
            </button>
          </div>
        </div>
      </header>`;

    const menuButton = document.getElementById("hamburger");
    const nav = document.getElementById("mainNav");

    menuButton?.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.textContent = opened ? "×" : "☰";
    });

    document.getElementById("headerSearch")?.addEventListener("submit", event => {
      event.preventDefault();
      const query = document.getElementById("globalSearch").value.trim();
      location.href = `collection.html?q=${encodeURIComponent(query)}`;
    });
  }

  const drawerRoot = document.getElementById("cartDrawerRoot");

  if (drawerRoot) {
    drawerRoot.innerHTML = `
      <div class="drawer-overlay" id="cartOverlay"></div>

      <aside class="cart-drawer" id="cartDrawer">
        <div class="drawer-header">
          <div>
            <h2>Your Cart</h2>
            <p id="drawerItemCount" class="muted tiny">0 items</p>
          </div>
          <button id="closeCart" class="icon-button">×</button>
        </div>

        <div class="shipping-progress">
          <p id="shippingMessage">Add products to get free delivery.</p>
          <div class="progress-track">
            <span id="shippingProgress"></span>
          </div>
        </div>

        <div class="drawer-items" id="drawerItems"></div>

        <div class="drawer-footer">
          <div class="summary-line">
            <span>Subtotal</span>
            <strong id="drawerSubtotal">₹0</strong>
          </div>
          <a href="checkout.html" class="btn btn-dark btn-block" id="drawerCheckout">Checkout</a>
          <a href="cart.html" class="btn btn-outline btn-block">View Cart</a>
        </div>
      </aside>`;

    document.getElementById("openCart")?.addEventListener("click", () => window.ShopCart?.openDrawer());
    document.getElementById("closeCart")?.addEventListener("click", () => window.ShopCart?.closeDrawer());
    document.getElementById("cartOverlay")?.addEventListener("click", () => window.ShopCart?.closeDrawer());
  }

  const footer = document.getElementById("siteFooter");

  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div>
            <a class="brand footer-brand" href="index.html">
              <span class="brand-mark">S</span>
              <span>ShopWithMe<small>STYLE YOUR EVERYDAY</small></span>
            </a>
            <p class="footer-copy">Discover styles and essentials you love.</p>
          </div>

          <div>
            <h3>About</h3>
            <a href="contact.html">Our Story</a>
            <a href="contact.html">Contact Us</a>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="index.html">Home</a>
            <a href="collection.html">Shop All</a>
            <a href="account.html">My Account</a>
            <a href="cart.html">Shopping Cart</a>
          </div>

          <div>
            <h3>Policies</h3>
            <a href="contact.html">Shipping Policy</a>
            <a href="contact.html">Returns & Refunds</a>
            <a href="contact.html">Privacy Policy</a>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="container">
            © <span id="currentYear"></span> ShopWithMe. Demo internship project.
          </div>
        </div>
      </footer>`;
  }

  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
});
