
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (
      !name ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message
    ) {
      document.getElementById("contactStatus").textContent =
        "Please enter a name, valid email and message.";
      return;
    }

    const messages = JSON.parse(
      localStorage.getItem("shopWithMeMessages") || "[]"
    );

    messages.push({
      name,
      email,
      subject:document.getElementById("contactSubject").value.trim(),
      message,
      date:new Date().toISOString()
    });

    localStorage.setItem("shopWithMeMessages", JSON.stringify(messages));

    document.getElementById("contactStatus").textContent =
      "Message saved in this browser demo. It has not been emailed.";

    form.reset();
  });
});
