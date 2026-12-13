
const productDetail = document.getElementById("productDetail");

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products.find(item => item.id === productId);

if (product) {

    let quantity = 1;

    productDetail.innerHTML = `
        <div>
            <a href="collection.html" class="back-link">
                ← Back to Shop
            </a>

            <div class="detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
        </div>

        <div class="detail-info">

            <span class="sale-badge">${product.badge}</span>

            <h1>${product.name}</h1>

            <div class="rating">
                ${"★".repeat(product.rating)}
                ${"☆".repeat(5 - product.rating)}
                <span>(${product.rating}.0)</span>
            </div>

            <div class="detail-price">
                <strong>₹${product.price}</strong>
                <del>₹${product.oldPrice}</del>
            </div>

            <p class="detail-description">
                Explore our ${product.name}.
                A great choice from our ${product.category} collection.
                Add this product to your cart and enjoy shopping with ShopWithMe.
            </p>

            <p class="detail-category">
                <strong>Category:</strong> ${product.category}
            </p>

            <div class="quantity-box">
                <strong>Quantity:</strong>
                <button id="decrease" type="button">−</button>
                <span id="quantity">1</span>
                <button id="increase" type="button">+</button>
            </div>

            <button class="detail-add-cart" id="addDetailCart" type="button">
                Add To Cart
            </button>

        </div>
    `;

    const quantityText = document.getElementById("quantity");

    document.getElementById("increase").addEventListener("click", () => {
        quantity++;
        quantityText.textContent = quantity;
    });

    document.getElementById("decrease").addEventListener("click", () => {
        if (quantity > 1) {
            quantity--;
        }

        quantityText.textContent = quantity;
    });

    document.getElementById("addDetailCart").addEventListener("click", () => {
        addToCart(product.id, quantity);
    });

} else {

    productDetail.innerHTML = `
        <div>
            <h2>Product not found!</h2>
            <a class="back-link" href="collection.html">
                Back to Shop
            </a>
        </div>
    `;
}
