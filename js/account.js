
document.addEventListener("DOMContentLoaded", () => {
  const sections = ["profile", "orders", "addresses", "wishlist"];

  function switchSection(name) {
    sections.forEach(section => {
      document.getElementById(`section-${section}`)
        .classList.toggle("active", section === name);
    });

    document.querySelectorAll(".account-nav[data-section]").forEach(button => {
      button.classList.toggle("active", button.dataset.section === name);
    });

    if (name === "orders") renderOrders();
    if (name === "addresses") renderAddresses();
    if (name === "wishlist") renderWishlist();
  }

  document.querySelectorAll(".account-nav[data-section]").forEach(button => {
    button.addEventListener("click", () => {
      switchSection(button.dataset.section);
    });
  });

  const profileKey = "shopWithMeProfile";

  const profile = JSON.parse(
    localStorage.getItem(profileKey) ||
    '{"name":"Guest User","email":"guest@example.com","phone":""}'
  );

  const profileInputs = {
    name: document.getElementById("profileName"),
    email: document.getElementById("profileEmail"),
    phone: document.getElementById("profilePhone")
  };

  function loadProfile() {
    Object.keys(profileInputs).forEach(key => {
      profileInputs[key].value = profile[key] || "";
    });
  }

  loadProfile();

  document.getElementById("editProfile").addEventListener("click", () => {
    Object.values(profileInputs).forEach(input => input.disabled = false);
    document.getElementById("profileActions").hidden = false;
    document.getElementById("profileName").focus();
  });

  document.getElementById("cancelProfile").addEventListener("click", () => {
    loadProfile();
    Object.values(profileInputs).forEach(input => input.disabled = true);
    document.getElementById("profileActions").hidden = true;
  });

  document.getElementById("profileForm").addEventListener("submit", event => {
    event.preventDefault();

    const updated = {
      name: profileInputs.name.value.trim(),
      email: profileInputs.email.value.trim(),
      phone: profileInputs.phone.value.trim()
    };

    if (
      !updated.name ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updated.email)
    ) {
      document.getElementById("profileMessage").textContent =
        "Enter a name and valid email.";
      return;
    }

    localStorage.setItem(profileKey, JSON.stringify(updated));

    Object.values(profileInputs).forEach(input => input.disabled = true);
    document.getElementById("profileActions").hidden = true;
    document.getElementById("profileMessage").textContent =
      "Profile saved on this device.";
  });

  function renderOrders() {
    const orders = JSON.parse(localStorage.getItem("shopWithMeOrders") || "[]");

    document.getElementById("ordersList").innerHTML = orders.length
      ? orders.map(order => `
          <article class="order-card">
            <div>
              <strong>${order.id}</strong>
              <p class="muted tiny">${order.date} · ${order.items.length} item(s)</p>
            </div>

            <strong>${formatPrice(order.amount)}</strong>

            <span class="status-pill ${order.status.toLowerCase()}">
              ${order.status}
            </span>

            <button class="btn btn-outline btn-small" data-order="${order.id}">
              View
            </button>

            <p class="order-details" id="order-${order.id}" hidden>
              ${order.items.map(item => `${item.name} × ${item.quantity}`).join("<br>")}
              <br>Payment: ${order.payment}
            </p>
          </article>
        `).join("")
      : `
        <div class="empty-state">
          <h3>No orders yet</h3>
          <p class="muted">Your placed demo orders will appear here.</p>
          <a class="btn btn-dark btn-small" href="collection.html">Start shopping</a>
        </div>`;

    document.querySelectorAll("[data-order]").forEach(button => {
      button.addEventListener("click", () => {
        const detail = document.getElementById(`order-${button.dataset.order}`);
        detail.hidden = !detail.hidden;
      });
    });
  }

  function renderAddresses() {
    const address = JSON.parse(
      localStorage.getItem("shopWithMeLastAddress") || "null"
    );

    const addresses = JSON.parse(
      localStorage.getItem("shopWithMeAddresses") || "[]"
    );

    const all = [
      ...(address ? [{...address, id:"checkout"}] : []),
      ...addresses
    ];

    document.getElementById("addressesList").innerHTML = all.length
      ? all.map(item => `
          <article class="address-card">
            <strong>${item.name || "Saved address"}</strong>
            <p>${item.address}, ${item.city}, ${item.state} - ${item.pincode}</p>

            ${item.mobile ? `<p class="muted tiny">${item.mobile}</p>` : ""}

            ${item.id !== "checkout"
              ? `<button class="text-link" data-edit-address="${item.id}">Edit</button>
                 <button class="remove-link" data-delete-address="${item.id}">Delete</button>`
              : "<small class='muted'>Last checkout address</small>"}
          </article>
        `).join("")
      : `<div class="empty-state"><p>No saved addresses yet.</p></div>`;

    document.querySelectorAll("[data-delete-address]").forEach(button => {
      button.addEventListener("click", () => {
        const updated = JSON.parse(
          localStorage.getItem("shopWithMeAddresses") || "[]"
        ).filter(item => item.id !== button.dataset.deleteAddress);

        localStorage.setItem("shopWithMeAddresses", JSON.stringify(updated));
        renderAddresses();
      });
    });

    document.querySelectorAll("[data-edit-address]").forEach(button => {
      button.addEventListener("click", () => {
        const list = JSON.parse(
          localStorage.getItem("shopWithMeAddresses") || "[]"
        );

        const item = list.find(entry => entry.id === button.dataset.editAddress);
        if (!item) return;

        const name = prompt("Edit address name:", item.name);
        if (name === null) return;

        const address = prompt("Edit full address:", item.address);
        if (address === null) return;

        const city = prompt("Edit city:", item.city);
        if (city === null) return;

        const state = prompt("Edit state:", item.state);
        if (state === null) return;

        const pincode = prompt("Edit 6-digit pincode:", item.pincode);
        if (pincode === null) return;

        if (!/^\d{6}$/.test(pincode)) {
          alert("Pincode must be 6 digits.");
          return;
        }

        Object.assign(item, {name, address, city, state, pincode});

        localStorage.setItem("shopWithMeAddresses", JSON.stringify(list));
        renderAddresses();
      });
    });
  }

  document.getElementById("addAddress").addEventListener("click", () => {
    const name = prompt("Name for this address:");
    if (name === null) return;

    const address = prompt("Enter full address:");
    if (!address) return;

    const city = prompt("Enter city:") || "";
    const state = prompt("Enter state:") || "";
    const pincode = prompt("Enter 6-digit pincode:") || "";

    if (!/^\d{6}$/.test(pincode)) {
      alert("Pincode must be 6 digits.");
      return;
    }

    const list = JSON.parse(
      localStorage.getItem("shopWithMeAddresses") || "[]"
    );

    list.push({
      id:String(Date.now()),
      name,
      address,
      city,
      state,
      pincode
    });

    localStorage.setItem("shopWithMeAddresses", JSON.stringify(list));
    renderAddresses();
  });

  function renderWishlist() {
    const ids = JSON.parse(
      localStorage.getItem("shopWithMeWishlist") || "[]"
    );

    const list = products.filter(product => ids.includes(product.id));

    if (!list.length) {
      document.getElementById("wishlistProducts").innerHTML = `
        <div class="empty-state">
          <p>Your wishlist is empty.</p>
          <a href="collection.html" class="btn btn-dark btn-small">Browse products</a>
        </div>`;
    } else {
      renderProductCards("#wishlistProducts", list);
    }
  }

  document.getElementById("logoutButton").addEventListener("click", () => {
    if (confirm("Are you sure you want to log out of this demo account?")) {
      alert("You are logged out of the demo account.");
      location.href = "index.html";
    }
  });

  renderOrders();
});
