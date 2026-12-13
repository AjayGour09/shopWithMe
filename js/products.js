
// Complete product data
const products = [
  {id:1,name:"Everyday Cotton T-Shirt",category:"Men",price:499,oldPrice:799,rating:4.3,badge:"Sale",date:"2026-12-10",sizes:["S","M","L","XL"],colors:["Black","White","Blue"],description:"A soft and comfortable cotton T-shirt for everyday wear.",specification:"100% cotton | Regular fit | Machine wash",image:"images/mens.webp"},
  {id:2,name:"Classic Casual Shirt",category:"Men",price:899,oldPrice:1299,rating:4.5,badge:"Popular",date:"2026-12-09",sizes:["S","M","L","XL"],colors:["Blue","White","Green"],description:"A versatile casual shirt designed for all-day comfort.",specification:"Cotton blend | Full sleeves | Regular fit",image:"images/product-2-1.svg"},
  {id:3,name:"Floral Summer Dress",category:"Women",price:1199,oldPrice:1599,rating:4.6,badge:"Sale",date:"2026-12-08",sizes:["S","M","L","XL"],colors:["Pink","Yellow","Black"],description:"A light floral dress for brunches, holidays and everyday outings.",specification:"Rayon blend | Printed | Midi length",image:"images/product-3-1.svg"},
  {id:4,name:"Elegant Daily Kurti",category:"Women",price:799,oldPrice:1099,rating:4.2,badge:"New",date:"2026-12-12",sizes:["S","M","L","XL"],colors:["Pink","Blue","White"],description:"An easy-to-style kurti with a comfortable everyday fit.",specification:"Cotton | Straight fit | Hand wash",image:"images/product-4-1.svg"},
  {id:5,name:"Girls Party Frock",category:"Girls",price:699,oldPrice:999,rating:4.4,badge:"Sale",date:"2026-12-07",sizes:["S","M","L"],colors:["Pink","Purple"],description:"A pretty party frock made for special little moments.",specification:"Soft fabric | Knee length | Gentle wash",image:"images/product-5-1.svg"},
  {id:6,name:"Kids Printed T-Shirt",category:"Kids",price:349,oldPrice:499,rating:4.1,badge:"Popular",date:"2026-12-06",sizes:["S","M","L"],colors:["Yellow","Blue","Green"],description:"A colourful printed T-shirt for active kids.",specification:"Cotton | Short sleeves | Machine wash",image:"images/product-6-1.svg"},
  {id:7,name:"Everyday Sneakers",category:"Shoes",price:1499,oldPrice:1999,rating:4.5,badge:"Sale",date:"2026-12-11",sizes:["S","M","L","XL"],colors:["White","Black"],description:"Lightweight sneakers for daily walks and casual outfits.",specification:"Synthetic upper | Rubber sole | Lace-up",image:"images/product-7-1.svg"},
  {id:8,name:"Comfort Running Shoes",category:"Shoes",price:1899,oldPrice:2499,rating:4.7,badge:"Popular",date:"2026-12-05",sizes:["S","M","L","XL"],colors:["Black","Blue"],description:"Comfort-focused shoes for training and everyday movement.",specification:"Breathable mesh | Cushioned sole",image:"images/product-8-1.svg"},
  {id:9,name:"Minimal Dial Watch",category:"Watches",price:1299,oldPrice:1799,rating:4.3,badge:"New",date:"2026-12-13",sizes:["Standard"],colors:["Black","Brown","Silver"],description:"A minimal everyday watch with a clean, timeless look.",specification:"Quartz movement | Adjustable strap",image:"images/product-9-1.svg"},
  {id:10,name:"Rose Gold Watch",category:"Watches",price:2199,oldPrice:2999,rating:4.6,badge:"Sale",date:"2026-12-04",sizes:["Standard"],colors:["Rose Gold","Silver"],description:"A polished rose-gold finish for workdays and occasions.",specification:"Quartz movement | Metal strap",image:"images/product-10-1.svg"},
  {id:11,name:"Everyday Tote Bag",category:"Bags",price:899,oldPrice:1299,rating:4.2,badge:"Popular",date:"2026-12-03",sizes:["Standard"],colors:["Beige","Black","Brown"],description:"A roomy tote bag for daily essentials.",specification:"Synthetic material | Zip closure",image:"images/product-11-1.svg"},
  {id:12,name:"Mini Sling Bag",category:"Bags",price:699,oldPrice:999,rating:4.1,badge:"Sale",date:"2026-12-02",sizes:["Standard"],colors:["Pink","Black","Tan"],description:"A compact sling bag for hands-free everyday styling.",specification:"Adjustable strap | Zip closure",image:"images/product-12-1.svg"},
  {id:13,name:"Gentle Face Wash",category:"Skin Care",price:249,oldPrice:349,rating:4.4,badge:"Sale",date:"2026-12-01",sizes:["Standard"],colors:["Standard"],description:"A gentle daily cleanser for a fresh, clean feel.",specification:"100 ml | For daily use",image:"images/product-13-1.svg"},
  {id:14,name:"Herbal Bath Soap Set",category:"Bath",price:199,oldPrice:299,rating:4.0,badge:"Popular",date:"2026-11-29",sizes:["Standard"],colors:["Standard"],description:"A set of everyday bath soaps with a refreshing fragrance.",specification:"Pack of 3 | Store in a dry place",image:"images/product-14-1.svg"},
  {id:15,name:"Floral Eau de Parfum",category:"Fragrance",price:999,oldPrice:1399,rating:4.5,badge:"New",date:"2026-11-28",sizes:["Standard"],colors:["Standard"],description:"A soft floral fragrance for day-to-evening wear.",specification:"50 ml | Spray bottle",image:"images/product-15-1.svg"},
  {id:16,name:"Printed Ethnic Kurta",category:"Women",price:1399,oldPrice:1899,rating:4.6,badge:"Sale",date:"2026-11-27",sizes:["S","M","L","XL"],colors:["Blue","Maroon","Green"],description:"A printed ethnic kurta for festive and everyday styling.",specification:"Cotton blend | Straight fit",image:"images/product-16-1.svg"},
  {id:17,name:"Boys Denim Shorts",category:"Kids",price:549,oldPrice:749,rating:4.2,badge:"New",date:"2026-11-26",sizes:["S","M","L"],colors:["Blue","Black"],description:"Easy-to-wear denim shorts for active days.",specification:"Denim | Elasticated waist",image:"images/product-17-1.svg"},
  {id:18,name:"Classic Leather Wallet",category:"Men",price:599,oldPrice:899,rating:4.3,badge:"Sale",date:"2026-11-25",sizes:["Standard"],colors:["Brown","Black"],description:"A compact wallet with practical everyday compartments.",specification:"Faux leather | Multiple card slots",image:"images/product-18-1.svg"}
];


const shopCategories = [
  {
    name: "Men",
    image: "images/mens.webp"
  },
  {
    name: "Women",
    image: "images/women.webp"
  },
  {
    name: "Girls",
    image: "images/girls.webp"
  },
  {
    name: "Shoes",
    image: "images/shoes.webp"
  },
  {
    name: "Watches",
    image: "images/watche.webp"
  },
  {
    name: "Bags",
    image: "images/bags.webp"
  },
  {
    name: "Kids",
    image: "images/kids.webp"
  },
];


function getProductById(id) {
  return products.find(product => product.id === Number(id));
}

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style:"currency",
    currency:"INR",
    maximumFractionDigits:0
  }).format(amount);
}

function productCardHTML(product) {
  const discount = Math.max(0, Math.round((1 - product.price / product.oldPrice) * 100));

  return `
    <article class="product-card">
      <a class="product-card-link" href="product.html?id=${product.id}">
        <div class="product-card-image">
          <span class="product-badge">${product.badge}</span>
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <span class="quick-view">View details</span>
        </div>
      </a>
      <div class="product-card-info">
        <button class="wishlist-toggle" data-wishlist="${product.id}">♡</button>
        <p class="product-category">${product.category}</p>
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="stars">★ ${product.rating.toFixed(1)}</p>
        <div class="product-card-price">
          <strong>${formatPrice(product.price)}</strong>
          <del>${formatPrice(product.oldPrice)}</del>
          <small>${discount}% off</small>
        </div>
        <button class="btn btn-dark btn-small add-to-cart" data-id="${product.id}">Add to Cart</button>
      </div>
    </article>`;
}

function renderProductCards(target, list) {
  const container = typeof target === "string"
    ? document.querySelector(target)
    : target;

  if (!container) return;

  container.innerHTML = list.map(productCardHTML).join("");

  container.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
      const product = getProductById(button.dataset.id);
      window.ShopCart?.add(product.id, 1, {
        size:product.sizes[0],
        color:product.colors[0]
      });
    });
  });

  container.querySelectorAll(".wishlist-toggle").forEach(button => {
    const id = Number(button.dataset.wishlist);
    let saved = JSON.parse(localStorage.getItem("shopWithMeWishlist") || "[]");

    if (saved.includes(id)) {
      button.classList.add("saved");
      button.textContent = "♥";
    }

    button.addEventListener("click", () => {
      let ids = JSON.parse(localStorage.getItem("shopWithMeWishlist") || "[]");
      ids = ids.includes(id)
        ? ids.filter(item => item !== id)
        : [...ids, id];

      localStorage.setItem("shopWithMeWishlist", JSON.stringify(ids));
      button.classList.toggle("saved", ids.includes(id));
      button.textContent = ids.includes(id) ? "♥" : "♡";
    });
  });
}
