
"use strict";

/*
  VAYLORA — PREMIUM FASHION WEBSITE
  Continuous animations + shopping bag + WhatsApp ordering.

  IMPORTANT:
  Replace the WhatsApp number before accepting real orders.
  Format: country code + mobile number, without + or spaces.
*/

const VAYLORA = {
  whatsapp: "919999999999",
  currency: "INR"
};

// ==========================================
// PRODUCT COLLECTION
// ==========================================

const products = [
  {
    id: 1,
    name: "Essential White Tee",
    category: "T-Shirts",
    price: 549,
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "Classic Black Tee",
    category: "T-Shirts",
    price: 599,
    tag: "EVERYDAY",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "Relaxed Beige Tee",
    category: "T-Shirts",
    price: 649,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "Everyday Graphic Tee",
    category: "T-Shirts",
    price: 699,
    tag: "VAYLORA EDIT",
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "Modern Casual Shirt",
    category: "Shirts",
    price: 999,
    tag: "REFINED",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "Minimal Everyday Shirt",
    category: "Shirts",
    price: 1099,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    name: "Relaxed Comfort Hoodie",
    category: "Hoodies",
    price: 1299,
    tag: "COMFORT",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    name: "Classic Everyday Hoodie",
    category: "Hoodies",
    price: 1399,
    tag: "VAYLORA EDIT",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85"
  }
];

// ==========================================
// WEBSITE ELEMENTS
// ==========================================

const $ = (id) => document.getElementById(id);

const productGrid = $("productGrid");
const filters = $("filters");
const cartPanel = $("cartPanel");
const overlay = $("overlay");
const cartItems = $("cartItems");
const sizeOverlay = $("sizeOverlay");

let cart = loadCart();
let selectedProduct = null;
let selectedSize = null;
let activeFilter = "All";

// ==========================================
// CART STORAGE
// ==========================================

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("vaylora_cart"));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("vaylora_cart", JSON.stringify(cart));
  } catch (error) {
    console.warn("Cart could not be saved in this browser.");
  }
}

// ==========================================
// PRICE FORMAT
// ==========================================

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: VAYLORA.currency,
    maximumFractionDigits: 0
  }).format(amount);
}

// ==========================================
// PREMIUM NOTIFICATION
// ==========================================

function showToast(message) {
  const toast = $("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ==========================================
// PRODUCT DISPLAY
// ==========================================

function renderProducts(filter = "All") {
  if (!productGrid) return;

  activeFilter = filter;

  const visibleProducts = filter === "All"
    ? products
    : products.filter(product => product.category === filter);

  productGrid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card" style="animation-delay:${index * 65}ms">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <span class="product-tag">${product.tag}</span>

        <button class="quick-add" data-add="${product.id}">
          QUICK ADD +
        </button>
      </div>

      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
      </div>
    </article>
  `).join("");

  const count = $("productCount");

  if (count) {
    count.textContent =
      `${String(visibleProducts.length).padStart(2, "0")} PRODUCTS`;
  }
}

// ==========================================
// SIZE SELECTION
// ==========================================

function openSizeSelector(productId) {
  selectedProduct = products.find(
    product => product.id === productId
  );

  selectedSize = null;

  if (!selectedProduct) return;

  $("selectedProductName").textContent =
    `${selectedProduct.name} — ${formatPrice(selectedProduct.price)}`;

  $("sizeList").innerHTML = [
    "XS", "S", "M", "L", "XL", "XXL"
  ].map(size => `
    <button class="size-option" data-size="${size}" type="button">
      ${size}
    </button>
  `).join("");

  sizeOverlay.classList.add("active");
  document.body.classList.add("no-scroll");
}

function closeSizeSelector() {
  sizeOverlay.classList.remove("active");

  if (!cartPanel.classList.contains("active")) {
    document.body.classList.remove("no-scroll");
  }
}

// ==========================================
// ADD PRODUCT TO CART
// ==========================================

function addToCart() {
  if (!selectedProduct || !selectedSize) {
    showToast("PLEASE SELECT A SIZE FIRST");
    return;
  }

  const existing = cart.find(item =>
    item.id === selectedProduct.id &&
    item.size === selectedSize
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: selectedProduct.image,
      size: selectedSize,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  closeSizeSelector();

  showToast("ADDED TO YOUR BAG");
}

// ==========================================
// DISPLAY SHOPPING BAG
// ==========================================

function renderCart() {
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  $("cartCount").textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-cart">
        Your bag is waiting for something special.
      </p>
    `;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">

        <img src="${item.image}" alt="${item.name}">

        <div>
          <h4>${item.name}</h4>
          <p>SIZE: ${item.size}</p>
          <p>QTY: ${item.quantity}</p>

          <p>
            ${formatPrice(item.price * item.quantity)}
          </p>

          <button
            class="remove-item"
            data-remove="${item.id}"
            data-size="${item.size}"
          >
            REMOVE
          </button>
        </div>

      </div>
    `).join("");
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  $("subtotal").textContent = formatPrice(subtotal);
}

// ==========================================
// OPEN AND CLOSE CART
// ==========================================

function openCart() {
  cartPanel.classList.add("active");
  overlay.classList.add("active");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartPanel.classList.remove("active");
  overlay.classList.remove("active");

  if (!sizeOverlay.classList.contains("active")) {
    document.body.classList.remove("no-scroll");
  }
}

// ==========================================
// REMOVE PRODUCT
// ==========================================

function removeFromCart(id, size) {
  cart = cart.filter(item =>
    !(item.id === id && item.size === size)
  );

  saveCart();
  renderCart();

  showToast("ITEM REMOVED");
}

// ==========================================
// WHATSAPP ORDERING
// ==========================================

function checkoutWhatsApp() {
  if (cart.length === 0) {
    showToast("YOUR BAG IS EMPTY");
    return;
  }

  if (!/^[0-9]{10,15}$/.test(VAYLORA.whatsapp)) {
    showToast(
      "PLEASE ADD YOUR BUSINESS WHATSAPP NUMBER IN SCRIPT.JS"
    );
    return;
  }

  const lines = cart.map(item =>
    `${item.name} | Size: ${item.size} | Qty: ${item.quantity} | ${formatPrice(item.price * item.quantity)}`
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const message = [
    "Hello VAYLORA!",
    "",
    "I would like to enquire about placing this order:",
    "",
    ...lines,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    "",
    "Please confirm product availability, delivery charges and the final order amount.",
    "",
    "My details:",
    "Name:",
    "Phone:",
    "Full delivery address:",
    "PIN code:"
  ].join("\n");

  const url =
    `https://wa.me/${VAYLORA.whatsapp}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

// ==========================================
// PRODUCT FILTERS
// ==========================================

function setupFilters() {
  if (!filters) return;

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");

    if (!button) return;

    const filter = button.dataset.filter;

    filters.querySelectorAll(".filter").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderProducts(filter);
  });

  document.querySelectorAll(
    ".collection-card[data-filter]"
  ).forEach(card => {

    card.addEventListener("click", () => {
      const filter = card.dataset.filter;

      filters.querySelectorAll(".filter").forEach(item => {
        item.classList.toggle(
          "active",
          item.dataset.filter === filter
        );
      });

      renderProducts(filter);
    });
  });
}

// ==========================================
// CONTINUOUS SCROLL REVEAL ANIMATIONS
// Sections animate every time customers
// leave and revisit them.
// ==========================================

function setupRevealAnimations() {
  const revealElements =
    document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          // Animate when section enters the screen.
          entry.target.classList.add("visible");

        } else {

          // Reset when section leaves the screen.
          // It will animate again on the next visit.
          entry.target.classList.remove("visible");

        }

      });

    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });
}

// ==========================================
// NAVIGATION AND HEADER ANIMATIONS
// ==========================================

function setupNavigation() {
  const menuToggle = $("menuToggle");
  const navigation = $("navigation");

  if (!menuToggle || !navigation) return;

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.textContent = isOpen ? "×" : "☰";

  });

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navigation.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.textContent = "☰";

    });

  });

  const header = document.querySelector(".header");

  window.addEventListener("scroll", () => {

    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );

  }, { passive: true });
}

// ==========================================
// WEBSITE INTERACTIONS
// ==========================================

function setupEvents() {

  $("openCart").addEventListener("click", openCart);

  $("closeCart").addEventListener("click", closeCart);

  overlay.addEventListener("click", closeCart);

  $("closeSize").addEventListener(
    "click",
    closeSizeSelector
  );

  sizeOverlay.addEventListener("click", event => {

    if (event.target === sizeOverlay) {
      closeSizeSelector();
    }

  });

  $("addToBag").addEventListener(
    "click",
    addToCart
  );

  $("checkout").addEventListener(
    "click",
    checkoutWhatsApp
  );

  productGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    openSizeSelector(
      Number(button.dataset.add)
    );

  });

  $("sizeList").addEventListener("click", event => {

    const button = event.target.closest("[data-size]");

    if (!button) return;

    selectedSize = button.dataset.size;

    $("sizeList")
      .querySelectorAll(".size-option")
      .forEach(option => {

        option.classList.toggle(
          "selected",
          option === button
        );

      });

  });

  cartItems.addEventListener("click", event => {

    const button = event.target.closest("[data-remove]");

    if (!button) return;

    removeFromCart(
      Number(button.dataset.remove),
      button.dataset.size
    );

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeCart();
      closeSizeSelector();
    }

  });
}

// ==========================================
// WEBSITE INITIALISATION
// ==========================================

function initialiseWebsite() {

  $("year").textContent = new Date().getFullYear();

  renderProducts();

  renderCart();

  setupFilters();

  setupNavigation();

  setupRevealAnimations();

  setupEvents();

  console.log(
    "VAYLORA premium website loaded successfully."
  );

}

// START WEBSITE

initialiseWebsite();
