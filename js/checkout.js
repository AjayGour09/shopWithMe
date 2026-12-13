
document.addEventListener("DOMContentLoaded", () => {
  const cart = ShopCart.get();
  const layout = document.getElementById("checkoutLayout");
  const empty = document.getElementById("emptyCheckout");

  if (!cart.length) {
    layout.hidden = true;
    empty.hidden = false;
    return;
  }

  const sub = ShopCart.subtotal();
  const coupon = localStorage.getItem("shopWithMeCoupon") === "SAVE10";
  const discount = coupon ? Math.round(sub * 0.1) : 0;
  const delivery = sub >= 1999 ? 0 : 99;

  document.getElementById("checkoutItems").innerHTML = cart.map(item => `
    <div class="checkout-item">
      <span>
        ${item.name} × ${item.quantity}
        <small>${item.size} · ${item.color}</small>
      </span>
      <strong>${formatPrice(item.price * item.quantity)}</strong>
    </div>
  `).join("");

  document.getElementById("checkoutSubtotal").textContent = formatPrice(sub);
  document.getElementById("checkoutDiscount").textContent = `−${formatPrice(discount)}`;
  document.getElementById("checkoutDelivery").textContent =
    delivery === 0 ? "FREE" : formatPrice(delivery);

  document.getElementById("checkoutTotal").textContent =
    formatPrice(sub - discount + delivery);

  const form = document.getElementById("checkoutForm");

  form.addEventListener("submit", event => {
    event.preventDefault();

    let valid = true;

    form.querySelectorAll(".form-field").forEach(field => {
      const input = field.querySelector("input, textarea");
      const error = field.querySelector(".error-text");

      let message = "";
      const value = input.value.trim();

      if (input.required && !value) {
        message = "This field is required.";
      }

      if (
        input.id === "email" &&
        value &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ) {
        message = "Enter a valid email address.";
      }

      if (input.id === "mobile" && value && !/^\d{10}$/.test(value)) {
        message = "Mobile number must be 10 digits.";
      }

      if (input.id === "pincode" && value && !/^\d{6}$/.test(value)) {
        message = "Pincode must be 6 digits.";
      }

      error.textContent = message;
      input.classList.toggle("invalid", Boolean(message));

      if (message) valid = false;
    });

    if (!valid) {
      document.getElementById("checkoutMessage").textContent =
        "Please correct the highlighted fields.";
      return;
    }

    const selectedPayment = form.querySelector('input[name="payment"]:checked');

    if (!selectedPayment) {
      document.getElementById("checkoutMessage").textContent =
        "Please select a payment method.";
      return;
    }

    const orderId = "SWM" + Date.now().toString().slice(-8);

    const order = {
      id: orderId,
      date: new Date().toLocaleDateString("en-IN"),
      amount: sub - discount + delivery,
      status: "Processing",
      items: cart,
      customer: {
        name: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        pincode: document.getElementById("pincode").value.trim(),
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        state: document.getElementById("state").value.trim()
      },
      payment: selectedPayment.value
    };

    const orders = JSON.parse(localStorage.getItem("shopWithMeOrders") || "[]");

    orders.unshift(order);
    localStorage.setItem("shopWithMeOrders", JSON.stringify(orders));
    localStorage.setItem("shopWithMeLastAddress", JSON.stringify(order.customer));

    ShopCart.clear();
    localStorage.removeItem("shopWithMeCoupon");

    layout.hidden = true;
    document.getElementById("orderSuccess").hidden = false;
    document.getElementById("newOrderId").textContent = orderId;

    document.querySelectorAll(".step").forEach(step => {
      step.classList.add("complete");
    });
  });
});
