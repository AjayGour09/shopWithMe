
document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(location.search).get("id");
  const product = getProductById(id);
  const root = document.getElementById("productDetail");

  if (!product) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>Product not found</h2>
        <a class="btn btn-dark" href="collection.html">Back to collection</a>
      </div>`;
    return;
  }

  let quantity = 1;
  let selectedSize = "";
  let selectedColor = product.colors[0];

  const gallery = [1, 2, 3, 4].map(number =>
    `images/product-${product.id}-${number}.svg`
  );

  document.getElementById("detailCategory").textContent = product.category;
  document.getElementById("detailName").textContent = product.name;
  document.getElementById("detailRating").textContent =
    `★ ${product.rating.toFixed(1)} · Customer rating`;

  document.getElementById("detailPrice").textContent = formatPrice(product.price);
  document.getElementById("detailOldPrice").textContent = formatPrice(product.oldPrice);

  document.getElementById("detailDiscount").textContent =
    `${Math.round((1 - product.price / product.oldPrice) * 100)}% OFF`;

  document.getElementById("detailDescription").textContent = product.description;

  const mainImage = document.getElementById("mainProductImage");
  mainImage.src = gallery[0];
  mainImage.alt = product.name;

  document.getElementById("productThumbnails").innerHTML = gallery.map((src, index) => `
    <button class="thumbnail ${index === 0 ? "active" : ""}" data-src="${src}">
      <img src="${src}" alt="Product image ${index + 1}">
    </button>
  `).join("");

  document.querySelectorAll(".thumbnail").forEach(button => {
    button.addEventListener("click", () => {
      mainImage.src = button.dataset.src;

      document.querySelectorAll(".thumbnail").forEach(item => {
        item.classList.toggle("active", item === button);
      });
    });
  });

  document.getElementById("colorOptions").innerHTML = product.colors.map((color, index) => `
    <button class="swatch ${index === 0 ? "active" : ""}" data-color="${color}">
      ${color}
    </button>
  `).join("");

  document.querySelectorAll(".swatch").forEach(button => {
    button.addEventListener("click", () => {
      selectedColor = button.dataset.color;

      document.querySelectorAll(".swatch").forEach(item => {
        item.classList.toggle("active", item === button);
      });
    });
  });

  document.getElementById("sizeOptions").innerHTML = product.sizes.map(size => `
    <button class="size-option" data-size="${size}">${size}</button>
  `).join("");

  document.querySelectorAll(".size-option").forEach(button => {
    button.addEventListener("click", () => {
      selectedSize = button.dataset.size;

      document.querySelectorAll(".size-option").forEach(item => {
        item.classList.toggle("active", item === button);
      });

      document.getElementById("sizeError").textContent = "";
    });
  });

  const qty = document.getElementById("detailQty");

  document.getElementById("qtyMinus").addEventListener("click", () => {
    quantity = Math.max(1, quantity - 1);
    qty.textContent = quantity;
  });

  document.getElementById("qtyPlus").addEventListener("click", () => {
    quantity = Math.min(10, quantity + 1);
    qty.textContent = quantity;
  });

  function addProduct(goCheckout = false) {
    if (!selectedSize) {
      document.getElementById("sizeError").textContent =
        "Please select a size/option first.";
      return;
    }

    window.ShopCart.add(product.id, quantity, {
      size: selectedSize,
      color: selectedColor
    });

    if (goCheckout) {
      location.href = "checkout.html";
    }
  }

  document.getElementById("addDetailToCart").addEventListener("click", () => {
    addProduct(false);
  });

  document.getElementById("buyNow").addEventListener("click", () => {
    addProduct(true);
  });

  document.getElementById("checkPincode").addEventListener("click", () => {
    const code = document.getElementById("pincodeInput").value.trim();
    const message = document.getElementById("pincodeMessage");

    if (!/^\d{6}$/.test(code)) {
      message.textContent = "Please enter a valid 6-digit pincode.";
      message.className = "error-text";
    } else {
      message.textContent =
        "Demo check: delivery availability depends on your location.";
      message.className = "success-text";
    }
  });

  const tabs = {
    description: `<p>${product.description}</p>`,
    specification: `<p>${product.specification}</p><p>Category: ${product.category}</p>`,
    reviews: `<p>★ ${product.rating.toFixed(1)} out of 5</p><p>Demo customer reviews are represented by this sample rating.</p>`
  };

  document.getElementById("tabContent").innerHTML = tabs.description;

  document.querySelectorAll(".tab-button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab-button").forEach(tab => {
        tab.classList.toggle("active", tab === button);
      });

      document.getElementById("tabContent").innerHTML =
        tabs[button.dataset.tab];
    });
  });

  const related = products
    .filter(item => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  renderProductCards(
    "#relatedProducts",
    related.length ? related : products.filter(item => item.id !== product.id).slice(0, 4)
  );
});
