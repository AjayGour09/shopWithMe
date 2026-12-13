
const collectionContainer = document.getElementById("productContainer");

const collectionTitle = document.getElementById("collectionTitle");

const productCount = document.getElementById("productCount");

const sortProducts = document.getElementById("sortProducts");

const searchInput = document.getElementById("searchInput");

const saleFilter = document.getElementById("saleFilter");

let selectedCategory = "All";


// URL PARAMETERS

const params = new URLSearchParams(window.location.search);

const urlCategory = params.get("category");

const saleParam = params.get("sale");


// CATEGORY FROM URL

if (urlCategory) {
    selectedCategory = urlCategory;
}


// SALE FROM URL

if (saleParam === "true" && saleFilter) {
    saleFilter.checked = true;
}


// CATEGORY RADIO BUTTONS

document.querySelectorAll('input[name="category"]').forEach(input => {

    if (input.value === selectedCategory) {
        input.checked = true;
    }

    input.addEventListener("change", () => {

        selectedCategory = input.value;

        renderCollection();

    });

});


// MAIN FUNCTION

function renderCollection() {

    let filteredProducts = [...products];


    // CATEGORY FILTER

    if (selectedCategory !== "All") {

        filteredProducts = filteredProducts.filter(product =>

            product.category.toLowerCase() ===
            selectedCategory.toLowerCase()

        );

    }


    // SALE FILTER

    if (saleFilter && saleFilter.checked) {

        filteredProducts = filteredProducts.filter(product =>

            product.badge.toLowerCase() === "sale"

        );

    }


    // SEARCH FILTER

    const searchValue = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    if (searchValue) {

        filteredProducts = filteredProducts.filter(product =>

            product.name.toLowerCase().includes(searchValue) ||

            product.category.toLowerCase().includes(searchValue)

        );

    }


    // SORT PRODUCTS

    if (sortProducts) {

        if (sortProducts.value === "low") {

            filteredProducts.sort((a, b) =>
                a.price - b.price
            );

        }

        if (sortProducts.value === "high") {

            filteredProducts.sort((a, b) =>
                b.price - a.price
            );

        }

        if (sortProducts.value === "name") {

            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        }

    }


    // UPDATE HEADING

    if (collectionTitle) {

        collectionTitle.textContent =
            selectedCategory === "All"
                ? "All Products"
                : selectedCategory;

    }


    // PRODUCT COUNT

    if (productCount) {

        productCount.textContent =
            `${filteredProducts.length} Products Found`;

    }


    // DISPLAY PRODUCTS

    displayProducts(filteredProducts, collectionContainer);

}


// SEARCH EVENT

if (searchInput) {

    searchInput.addEventListener("input", renderCollection);

}


// SORT EVENT

if (sortProducts) {

    sortProducts.addEventListener("change", renderCollection);

}


// SALE EVENT

if (saleFilter) {

    saleFilter.addEventListener("change", renderCollection);

}


// INITIAL LOAD

renderCollection();
