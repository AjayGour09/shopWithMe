
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  const initialCategory = params.get("category") || "All";
  const allowedCategories = ["All", ...new Set(products.map(product => product.category))];
  let selectedCategory = allowedCategories.includes(initialCategory)
    ? initialCategory
    : "All";

  let visibleLimit = 9;

  const grid = document.getElementById("collectionProducts");
  const categoryFilters = document.getElementById("categoryFilters");
  const searchQuery = (params.get("q") || "").toLowerCase();

  if (searchQuery) {
    document.getElementById("globalSearch")?.setAttribute("value", searchQuery);
  }

  categoryFilters.innerHTML = allowedCategories.map(category => `
    <label>
      <input type="radio" name="category" value="${category}"
        ${category === selectedCategory ? "checked" : ""}>
      ${category === "All" ? "All categories" : category}
    </label>
  `).join("");

  function selectedSizes() {
    return [...document.querySelectorAll('input[name="sizeFilter"]:checked')]
      .map(input => input.value);
  }

  function getFiltered() {
    let list = [...products];

    if (selectedCategory !== "All") {
      list = list.filter(product => product.category === selectedCategory);
    }

    const query = (
      document.getElementById("globalSearch")?.value || searchQuery
    ).trim().toLowerCase();

    if (query) {
      list = list.filter(product =>
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase().includes(query)
      );
    }

    const price = document.getElementById("priceFilter").value;

    if (price !== "all") {
      const [min, max] = price.split("-").map(Number);
      list = list.filter(product =>
        product.price >= min && product.price <= max
      );
    }

    const sizes = selectedSizes();

    if (sizes.length) {
      list = list.filter(product =>
        sizes.some(size => product.sizes.includes(size))
      );
    }

    const rating = Number(document.getElementById("ratingFilter").value);

    if (rating) {
      list = list.filter(product => product.rating >= rating);
    }

    if (document.getElementById("saleFilter").checked) {
      list = list.filter(product => product.badge.toLowerCase() === "sale");
    }

    const sort = document.getElementById("sortProducts").value;

    if (sort === "low") {
      list.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      list.sort((a, b) => b.price - a.price);
    }

    if (sort === "newest") {
      list.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return list;
  }

  function render() {
    const list = getFiltered();

    document.getElementById("collectionPageTitle").textContent =
      selectedCategory === "All" ? "All Products" : selectedCategory;

    document.getElementById("collectionHeading").textContent =
      selectedCategory === "All" ? "All Products" : selectedCategory;

    document.getElementById("breadcrumbCategory").textContent =
      selectedCategory === "All" ? "All Products" : selectedCategory;

    document.getElementById("productCount").textContent =
      `${list.length} product${list.length === 1 ? "" : "s"} found`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state grid-empty">
          <div class="empty-bag">⌕</div>
          <h2>No products found</h2>
          <p class="muted">Try changing or clearing your filters.</p>
          <button class="btn btn-dark btn-small" id="emptyClear">Clear filters</button>
        </div>`;
    } else {
      renderProductCards(grid, list.slice(0, visibleLimit));
    }

    const loadMore = document.getElementById("loadMore");
    loadMore.hidden = list.length <= visibleLimit;

    document.getElementById("emptyClear")?.addEventListener("click", clearFilters);
  }

  function clearFilters() {
    selectedCategory = "All";

    document.querySelector('input[name="category"][value="All"]').checked = true;

    document.querySelectorAll('input[name="sizeFilter"]').forEach(input => {
      input.checked = false;
    });

    document.getElementById("priceFilter").value = "all";
    document.getElementById("ratingFilter").value = "0";
    document.getElementById("saleFilter").checked = false;
    document.getElementById("sortProducts").value = "default";

    const search = document.getElementById("globalSearch");
    if (search) search.value = "";

    visibleLimit = 9;
    render();
  }

  categoryFilters.addEventListener("change", event => {
    if (event.target.name === "category") {
      selectedCategory = event.target.value;
      visibleLimit = 9;
      render();
    }
  });

  ["priceFilter", "ratingFilter", "saleFilter", "sortProducts"].forEach(id => {
    document.getElementById(id).addEventListener("change", () => {
      visibleLimit = 9;
      render();
    });
  });

  document.querySelectorAll('input[name="sizeFilter"]').forEach(input => {
    input.addEventListener("change", () => {
      visibleLimit = 9;
      render();
    });
  });

  document.getElementById("clearFilters").addEventListener("click", clearFilters);

  document.getElementById("loadMore").addEventListener("click", () => {
    visibleLimit += 6;
    render();
  });

  render();
});
