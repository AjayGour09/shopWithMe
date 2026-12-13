
const productContainer = document.getElementById("productContainer");

function displayProducts(productList, container) {

    if (!container) return;

    if (productList.length === 0) {

        container.innerHTML = "<p>No products found.</p>";

        return;

    }

    container.innerHTML = productList.map(product => `

        <div class="product-card">

            <a href="product.html?id=${product.id}">

                <div class="product-image">

                    <span class="sale-badge">
                        ${product.badge}
                    </span>

                    <img src="${product.image}" alt="${product.name}">

                </div>

            </a>

            <div class="product-info">

                <h3>${product.name}</h3>

                <div class="rating">

                    ${"★".repeat(product.rating)}
                    ${"☆".repeat(5 - product.rating)}

                    <span>(${product.rating}.0)</span>

                </div>

                <div class="price">

                    <strong>₹${product.price}</strong>

                    <del>₹${product.oldPrice}</del>

                </div>

                <button class="addCart" data-id="${product.id}">
                    Add To Cart
                </button>

            </div>

        </div>

    `).join("");


    // ADD TO CART BUTTON

    container.querySelectorAll(".addCart").forEach(button => {

        button.addEventListener("click", () => {

            addToCart(Number(button.dataset.id), 1);

        });

    });

}


// DISPLAY FEATURED PRODUCTS

displayProducts(products, productContainer);
