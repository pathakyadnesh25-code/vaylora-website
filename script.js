
"use strict";

/* ==========================================
   VAYLORA WEBSITE SETTINGS
   Replace this WhatsApp number before launch.
   Format: country code + number, no + or spaces.
========================================== */

const VAYLORA = {
  whatsapp: "919999999999",
  currency: "INR",
  cartKey: "vaylora_cart"
};

/* ==========================================
   DEMONSTRATION PRODUCT CATALOGUE
   Replace sample products, prices and photos
   with your actual inventory before launch.
========================================== */

const products = [
  {
    id: "essential-white-tee",
    name: "Essential White Tee",
    category: "T-Shirts",
    price: 549,
    tag: "BESTSELLER",
    description: "A versatile everyday essential with a clean, understated look. Designed to work effortlessly with your wardrobe.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
    colours: ["White", "Black", "Beige"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "classic-black-tee",
    name: "Classic Black Tee",
    category: "T-Shirts",
    price: 599,
    tag: "EVERYDAY",
    description: "A timeless black T-shirt that pairs easily with casual and smart-casual outfits.",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1000&q=85",
    colours: ["Black", "White"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "relaxed-beige-tee",
    name: "Relaxed Beige Tee",
    category: "T-Shirts",
    price: 649,
    tag: "NEW",
    description: "A relaxed everyday silhouette in a versatile neutral shade.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=85",
    colours: ["Beige", "White"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "graphic-everyday-tee",
    name: "Everyday Graphic Tee",
    category: "T-Shirts",
    price: 699,
    tag: "VAYLORA EDIT",
    description: "A casual statement piece for relaxed everyday styling.",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1000&q=85",
    colours: ["Black", "White"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "modern-casual-shirt",
    name: "Modern Casual Shirt",
    category: "Shirts",
    price: 999,
    tag: "REFINED",
    description: "A versatile shirt for days when you want a more polished look.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85",
    colours: ["White", "Blue", "Beige"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "minimal-everyday-shirt",
    name: "Minimal Everyday Shirt",
    category: "Shirts",
    price: 1099,
    tag: "NEW",
    description: "A clean, minimal shirt designed for easy everyday combinations.",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=85",
    colours: ["White", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "relaxed-comfort-hoodie",
    name: "Relaxed Comfort Hoodie",
    category: "Hoodies",
    price: 1299,
    tag: "COMFORT",
    description: "A relaxed layer for comfortable, casual styling.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=85",
    colours: ["Black", "Grey", "Beige"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "classic-everyday-hoodie",
    name: "Classic Everyday Hoodie",
    category: "Hoodies",
    price: 1399,
    tag: "VAYLORA EDIT",
    description: "A versatile hoodie for laid-back days and comfortable layering.",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=1000&q=85",
    colours: ["Black", "Grey"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  }
];

/* ==========================================
   HELPERS
========================================== */

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function money(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: VAYLORA.currency,
    maximumFractionDigits: 0
  }).format(value);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function getCart() {
  try {
    const data = JSON.parse(localStorage.getItem(VAYLORA.cartKey) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(VAYLORA.cartKey, JSON.stringify(cart));
  updateCartCount();
}

function findProduct(id) {
  return products.find(product => product.id === id);
}

function showToast(message) {
  let toast = $("#toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* ==========================================
   PRODUCT CARD
========================================== */

function productCard(product) {
  return `
    <article class="product-card">
      <a href="./product.html?id=${encodeURIComponent(product.id)}" class="product-image">
        <img src="${escapeHTML(product.image)}"
             alt="${escapeHTML(product.name)}"
             loading="lazy">
        <span class="product-tag">${escapeHTML(product.tag)}</span>
      </a>
      <div class="product-info">
        <span class="product-category">${escapeHTML(product.category)}</span>
        <h3 class="product-name">
          <a href="./product.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a>
        </h3>
        <div class="product-price">${money(product.price)}</div>
        <div class="product-actions">
          <a href="./product.html?id=${encodeURIComponent(product.id)}">VIEW DETAILS ↗</a>
        </div>
      </div>
    </article>
  `;
}

function renderHomeProducts() {
  const container = $("#homeProducts");
  if (!container) return;

  container.innerHTML = products.slice(0, 4).map(productCard).join("");
}

/* ==========================================
   SHOP SEARCH, FILTERS AND SORTING
========================================== */

let activeFilter = "All";
let activeSearch = "";
let activeSort = "featured";

function renderShopProducts() {
  const grid = $("#productGrid");
  if (!grid) return;

  let visible = products.filter(product => {
    const matchesCategory =
      activeFilter === "All" || product.category === activeFilter;

    const searchText =
      `${product.name} ${product.category} ${product.tag}`.toLowerCase();

    const matchesSearch = searchText.includes(activeSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (activeSort === "price-low") {
    visible.sort((a, b) => a.price - b.price);
  } else if (activeSort === "price-high") {
    visible.sort((a, b) => b.price - a.price);
  } else if (activeSort === "name") {
    visible.sort((a, b) => a.name.localeCompare(b.name));
  }

  const count = $("#productCount");
  if (count) count.textContent = `${visible.length} PRODUCTS`;

  grid.innerHTML = visible.length
    ? visible.map(productCard).join("")
    : `<div class="no-products">No products found. Try another search.</div>`;

  $$(".filter").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === activeFilter
    );
  });
}

function setupShop() {
  const search = $("#shopSearch");
  const sort = $("#shopSort");
  const filters = $("#filters");

  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const searchParam = params.get("search");

  if (category && ["T-Shirts", "Shirts", "Hoodies"].includes(category)) {
    activeFilter = category;
  }

  if (searchParam) {
    activeSearch = searchParam;
    if (search) search.value = searchParam;
  }

  if (search) {
    search.addEventListener("input", () => {
      activeSearch = search.value.trim();
      renderShopProducts();
    });
  }

  if (sort) {
    sort.addEventListener("change", () => {
      activeSort = sort.value;
      renderShopProducts();
    });
  }

  if (filters) {
    filters.addEventListener("click", event => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;

      activeFilter = button.dataset.filter;
      renderShopProducts();
    });
  }

  renderShopProducts();
}

/* ==========================================
   PRODUCT DETAIL PAGE
========================================== */

function renderProductDetail() {
  const container = $("#productDetail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const product = findProduct(params.get("id"));

  if (!product) {
    container.innerHTML = `
      <div class="empty-cart">
        <h2>Product not found.</h2>
        <p>This product may no longer be available.</p>
        <a class="button button-dark" href="./shop.html">BACK TO SHOP ↗</a>
      </div>
    `;
    return;
  }

  document.title = `${product.name} | VAYLORA`;

  container.innerHTML = `
    <div class="detail-image">
      <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
    </div>
    <div class="detail-info">
      <p class="breadcrumb"><a href="./shop.html">SHOP</a> / ${escapeHTML(product.category.toUpperCase())}</p>
      <p class="eyebrow">${escapeHTML(product.tag)}</p>
      <h1>${escapeHTML(product.name)}</h1>
      <div class="detail-price">${money(product.price)}</div>
      <p class="detail-description">${escapeHTML(product.description)}</p>

      <p class="option-label">SELECT COLOUR</p>
      <div class="option-list" id="colourOptions">
        ${product.colours.map((colour, index) => `
          <button type="button"
            class="option-button ${index === 0 ? "selected" : ""}"
            data-colour="${escapeHTML(colour)}">${escapeHTML(colour)}</button>
        `).join("")}
      </div>

      <p class="option-label">SELECT SIZE</p>
      <div class="option-list" id="sizeOptions">
        ${product.sizes.map(size => `
          <button type="button" class="option-button" data-size="${size}">${size}</button>
        `).join("")}
      </div>

      <p class="option-label">QUANTITY</p>
      <div class="quantity-control">
        <button type="button" id="qtyMinus" aria-label="Decrease quantity">−</button>
        <strong id="productQty">1</strong>
        <button type="button" id="qtyPlus" aria-label="Increase quantity">+</button>
      </div>

      <button class="button button-dark detail-add" id="addProductToCart">ADD TO BAG ↗</button>
      <p class="form-note">Delivery charges and availability will be confirmed separately.</p>
    </div>
  `;

  let selectedSize = "";
  let selectedColour = product.colours[0];
  let quantity = 1;

  $("#sizeOptions").addEventListener("click", event => {
    const button = event.target.closest("[data-size]");
    if (!button) return;

    selectedSize = button.dataset.size;

    $$("#sizeOptions .option-button").forEach(item => {
      item.classList.toggle("selected", item === button);
    });
  });

  $("#colourOptions").addEventListener("click", event => {
    const button = event.target.closest("[data-colour]");
    if (!button) return;

    selectedColour = button.dataset.colour;

    $$("#colourOptions .option-button").forEach(item => {
      item.classList.toggle("selected", item === button);
    });
  });

  $("#qtyMinus").addEventListener("click", () => {
    quantity = Math.max(1, quantity - 1);
    $("#productQty").textContent = quantity;
  });

  $("#qtyPlus").addEventListener("click", () => {
    quantity = Math.min(10, quantity + 1);
    $("#productQty").textContent = quantity;
  });

  $("#addProductToCart").addEventListener("click", () => {
    if (!selectedSize) {
      showToast("Please select a size first.");
      return;
    }

    addToCart(product.id, selectedSize, selectedColour, quantity);
    showToast("Added to your shopping bag.");
  });
}

/* ==========================================
   CART OPERATIONS
========================================== */

function addToCart(id, size, colour, quantity = 1) {
  const cart = getCart();

  const existing = cart.find(item =>
    item.id === id &&
    item.size === size &&
    item.colour === colour
  );

  if (existing) {
    existing.quantity = Math.min(20, existing.quantity + quantity);
  } else {
    cart.push({
      id,
      size,
      colour,
      quantity
    });
  }

  saveCart(cart);
}

function updateCartCount() {
  const count = getCart().reduce((total, item) => {
    return total + Number(item.quantity || 0);
  }, 0);

  $$("#cartCount").forEach(element => {
    element.textContent = count;
  });
}

function changeCartQuantity(index, change) {
  const cart = getCart();
  if (!cart[index]) return;

  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart(cart);
  renderCartPage();
}

function removeCartItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCartPage();
}

function getCartDetails() {
  return getCart().map(item => {
    const product = findProduct(item.id);
    if (!product) return null;

    return {
      ...item,
      product,
      lineTotal: product.price * item.quantity
    };
  }).filter(Boolean);
}

/* ==========================================
   CART PAGE
========================================== */

function renderCartPage() {
  const container = $("#cartPageContent");
  if (!container) return;

  const items = getCartDetails();

  if (!items.length) {
    container.innerHTML = `
      <div class="empty-cart">
        <p class="eyebrow">NOTHING HERE JUST YET</p>
        <h2>Your bag is waiting.</h2>
        <p>Discover pieces made for your everyday.</p>
        <a href="./shop.html" class="button button-dark">EXPLORE THE SHOP ↗</a>
      </div>
    `;
    return;
  }

  const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);

  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-list">
        ${items.map((item, index) => `
          <article class="cart-row">
            <a href="./product.html?id=${encodeURIComponent(item.id)}">
              <img src="${escapeHTML(item.product.image)}" alt="${escapeHTML(item.product.name)}">
            </a>
            <div>
              <h3>${escapeHTML(item.product.name)}</h3>
              <p>Colour: ${escapeHTML(item.colour)} · Size: ${escapeHTML(item.size)}</p>
              <p>${money(item.product.price)} each</p>
              <div class="quantity-control">
                <button type="button" data-minus="${index}" aria-label="Decrease quantity">−</button>
                <strong>${item.quantity}</strong>
                <button type="button" data-plus="${index}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" data-remove="${index}">REMOVE</button>
            </div>
            <strong>${money(item.lineTotal)}</strong>
          </article>
        `).join("")}
      </div>
      <aside class="cart-summary">
        <p class="eyebrow">ORDER SUMMARY</p>
        <h2>Your total.</h2>
        <div class="summary-line"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
        <div class="summary-line"><span>Delivery</span><span>To be confirmed</span></div>
        <div class="summary-line"><strong>Estimated product total</strong><strong>${money(subtotal)}</strong></div>
        <p class="form-note">Delivery charges and final availability will be confirmed before payment.</p>
        <button class="button button-dark" id="cartWhatsApp">CONTINUE VIA WHATSAPP ↗</button>
      </aside>
    </div>
  `;

  container.addEventListener("click", handleCartClick);
  $("#cartWhatsApp").addEventListener("click", startWhatsAppOrder);
}

function handleCartClick(event) {
  const minus = event.target.closest("[data-minus]");
  const plus = event.target.closest("[data-plus]");
  const remove = event.target.closest("[data-remove]");

  if (minus) changeCartQuantity(Number(minus.dataset.minus), -1);
  if (plus) changeCartQuantity(Number(plus.dataset.plus), 1);
  if (remove) removeCartItem(Number(remove.dataset.remove));
}

/* ==========================================
   WHATSAPP ORDER ENQUIRY
========================================== */

function startWhatsAppOrder() {
  if (!/^[0-9]{10,15}$/.test(VAYLORA.whatsapp) ||
      VAYLORA.whatsapp === "919999999999") {
    showToast("Please configure the business WhatsApp number first.");
    return;
  }

  const items = getCartDetails();

  if (!items.length) {
    showToast("Your shopping bag is empty.");
    return;
  }

  const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);

  const lines = items.map((item, index) =>
    `${index + 1}. ${item.product.name}\n   Size: ${item.size} | Colour: ${item.colour} | Qty: ${item.quantity}\n   Amount: ${money(item.lineTotal)}`
  );

  const message = [
    "Hello VAYLORA, I would like to enquire about placing this order.",
    "",
    ...lines,
    "",
    `Product subtotal: ${money(subtotal)}`,
    "Please confirm stock availability, delivery charges and the final order amount.",
    "",
    "I will share my name, phone number and delivery address after your confirmation."
  ].join("\n");

  const url = `https://wa.me/${VAYLORA.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/* ==========================================
   CONTACT FORM
========================================== */

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!/^[0-9]{10,15}$/.test(VAYLORA.whatsapp) ||
        VAYLORA.whatsapp === "919999999999") {
      showToast("Please configure the business WhatsApp number first.");
      return;
    }

    const data = new FormData(form);

    const message = [
      "Hello VAYLORA, I have an enquiry.",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Topic: ${data.get("topic")}`,
      `Message: ${data.get("message")}`
    ].join("\n");

    window.open(
      `https://wa.me/${VAYLORA.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
}

/* ==========================================
   CONTACT PAGE WHATSAPP LINK
========================================== */

function setupContactLink() {
  const link = $("#contactWhatsApp");
  if (!link) return;

  if (/^[0-9]{10,15}$/.test(VAYLORA.whatsapp) &&
      VAYLORA.whatsapp !== "919999999999") {
    link.href = `https://wa.me/${VAYLORA.whatsapp}`;
  } else {
    link.href = "./contact.html";
    link.addEventListener("click", event => {
      event.preventDefault();
      showToast("Business WhatsApp number is not configured yet.");
    });
  }
}

/* ==========================================
   MOBILE NAVIGATION
========================================== */

function setupNavigation() {
  const toggle = $("#menuToggle");
  const nav = $("#navigation");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.textContent = isOpen ? "×" : "☰";
  });

  nav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }
  });
}

/* ==========================================
   REAL SCROLL REVEAL ANIMATION
========================================== */

function setupRevealAnimations() {
  const elements = $$(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  elements.forEach(element => observer.observe(element));
}

/* ==========================================
   FOOTER YEAR AND GLOBAL INITIALISATION
========================================== */

function setupYear() {
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
}

function initialiseWebsite() {
  setupYear();
  updateCartCount();
  setupNavigation();
  setupRevealAnimations();
  renderHomeProducts();
  setupShop();
  renderProductDetail();
  renderCartPage();
  setupContactForm();
  setupContactLink();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiseWebsite);
} else {
  initialiseWebsite();
}
