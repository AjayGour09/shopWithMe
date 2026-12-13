
document.addEventListener("DOMContentLoaded", () => {
  const slides = [
    {
      eyebrow:"THE EVERYDAY EDIT",
      title:"A fresh take on<br>everyday style.",
      text:"Discover pieces that make every day feel special.",
      cta:"Shop the collection",
      category:"Women",
      className:"slide-one"
    },
    {
      eyebrow:"NEW SEASON · NEW YOU",
      title:"Find your next<br>favourite.",
      text:"New arrivals and timeless essentials, all in one place.",
      cta:"Explore new arrivals",
      category:"Men",
      className:"slide-two"
    },
    {
      eyebrow:"LITTLE DETAILS, BIG STYLE",
      title:"The finishing<br>touches.",
      text:"Accessories and essentials to complete your look.",
      cta:"Discover more",
      category:"Bags",
      className:"slide-three"
    }
  ];

  let current = 0;

  const slideRoot = document.getElementById("heroSlides");
  const dots = document.getElementById("sliderDots");

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slideRoot.innerHTML = `
      <article class="hero-slide ${slides[current].className}">
        <div class="hero-copy">
          <p class="eyebrow">${slides[current].eyebrow}</p>
          <h1>${slides[current].title}</h1>
          <p>${slides[current].text}</p>
          <a class="btn btn-light" href="collection.html?category=${encodeURIComponent(slides[current].category)}">
            ${slides[current].cta} →
          </a>
        </div>
        <div class="hero-art">
          <span class="art-circle"></span>
          <span class="art-label">SHOP<br>YOUR<br>MOOD</span>
        </div>
      </article>`;

    dots.innerHTML = slides.map((_, i) => `
      <button class="slider-dot ${i === current ? "active" : ""}"
        data-slide="${i}" aria-label="Go to slide ${i + 1}">
      </button>
    `).join("");

    dots.querySelectorAll("button").forEach(button => {
      button.addEventListener("click", () => {
        showSlide(Number(button.dataset.slide));
      });
    });
  }

  showSlide(0);

  document.getElementById("prevSlide").addEventListener("click", () => {
    showSlide(current - 1);
  });

  document.getElementById("nextSlide").addEventListener("click", () => {
    showSlide(current + 1);
  });

  let timer = setInterval(() => showSlide(current + 1), 3000);

  const slider = document.querySelector(".hero");

  slider.addEventListener("mouseenter", () => clearInterval(timer));

  slider.addEventListener("mouseleave", () => {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 3000);
  });

  document.getElementById("homeCategories").innerHTML = shopCategories.map(category => `
    <a class="category-tile" href="collection.html?category=${encodeURIComponent(category.name)}">
      <span class="category-photo">
        <img src="${category.image}" alt="${category.name}">
      </span>
      <strong>${category.name}</strong>
    </a>
  `).join("");

  renderProductCards("#featuredProducts", products.slice(0, 4));
});
