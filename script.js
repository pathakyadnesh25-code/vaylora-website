
"use strict";

/*
  VAYLORA — PREMIUM FASHION WEBSITE
  Supports:
  1. index.html — Homepage
  2. shop.html — Shopping page

  Features:
  - Product catalogue
  - Search and category filters
  - Product sorting
  - Size selection
  - Shopping bag
  - WhatsApp checkout
  - Continuous scroll reveal animations
  - Shared cart using localStorage

  IMPORTANT:
  Replace the WhatsApp number before accepting orders.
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

const $ = id => document.getElementById(id);

const productGrid = $("productGrid");
const filters = $("filters");
const cartPanel = $("cartPanel");
const overlay = $("overlay");
const cartItems = $("cartItems");
const sizeOverlay = $("sizeOverlay");

const searchInput = $("shopSearch") || $("productSearch");
const sortSelect = $("shopSort") || $("sortProducts");

let cart = loadCart();
let selectedProduct = null;
let selectedSize = null;

let activeFilter = "All";
let activeSearch = "";
let activeSort = "featured";

// ==========================================
// SAFE HTML TEXT
// ==========================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// ==========================================
// CART STORAGE
// ==========================================

function loadCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("vaylora_cart")
    );

    if (!Array.isArray(saved)) return [];

    return saved.filter(item =>
      Number.isFinite(Number(item.id)) &&
      Number.isFinite(Number(item.price)) &&
      Number.isFinite(Number(item.quantity)) &&
      Number(item.quantity) > 0 &&
      typeof item.name === "string" &&
      typeof item.size === "string"
    );

  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(
      "vaylora_cart",
      JSON.stringify(cart)
    );
  } catch (error) {
    console.warn("Cart could not be saved.");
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
// PRODUCT FILTERING AND SORTING
// ==========================================

function getVisibleProducts() {

  let result = [...products];

  // Category filter
  if (activeFilter !== "All") {
    result = result.filter(product =>
      product.category === activeFilter
    );
  }

  // Search
  if (activeSearch.trim()) {

    const search = activeSearch
      .trim()
      .toLowerCase();

    result = result.filter(product =>
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.tag.toLowerCase().includes(search)
    );
  }

  // Sorting
  switch (activeSort) {

    case "price-low":
      result.sort((a, b) => a.price - b.price);
      break;

    case "price-high":
      result.sort((a, b) => b.price - a.price);
      break;

    case "newest":
      result.sort((a, b) => b.id - a.id);
      break;

    case "featured":
    default:
      result.sort((a, b) => a.id - b.id);
      break;
  }

  return result;
}

// ==========================================
// PRODUCT DISPLAY
// ==========================================

function renderProducts() {

  if (!productGrid) return;

  const visibleProducts = getVisibleProducts();

  if (visibleProducts.length === 0) {

    productGrid.innerHTML = `
      <div class="no-products">
        <h3>No products found.</h3>
        <p>Try another search or category.</p>

        <button type="button" id="clearShopFilters">
          CLEAR FILTERS
        </button>
      </div>
    `;

  } else {

    productGrid.innerHTML = visibleProducts.map(
      (product, index) => `

      <article class="product-card"
        style="animation-delay:${index * 65}ms">

        <div class="product-image">

          <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
            loading="lazy"
          >

          <span class="product-tag">
            ${escapeHTML(product.tag)}
          </span>

          <button
            class="quick-add"
            type="button"
            data-add="${product.id}"
          >
            QUICK ADD +
          </button>

        </div>

        <div class="product-info">

          <p class="product-category">
            ${escapeHTML(product.category)}
          </p>

          <h3 class="product-name">
            ${escapeHTML(product.name)}
          </h3>

          <p class="product-price">
            ${formatPrice(product.price)}
          </p>

        </div>

      </article>

    `).join("");

  }

  // Product count
  const count = $("productCount");

  if (count) {
    count.textContent =
      `${String(visibleProducts.length).padStart(2, "0")} PRODUCTS`;
  }

  // Result count for optional Shop page
  const resultCount = $("shopResultCount");

  if (resultCount) {
    resultCount.textContent =
      `${visibleProducts.length} products found`;
  }

}

// ==========================================
// CLEAR SHOP FILTERS
// ==========================================

function clearShopFilters() {

  activeFilter = "All";
  activeSearch = "";
  activeSort = "featured";

  if (searchInput) searchInput.value = "";
  if (sortSelect) sortSelect.value = "featured";

  updateFilterButtons();
  renderProducts();
}

// ==========================================
// UPDATE CATEGORY BUTTONS
// ==========================================

function updateFilterButtons() {

  document.querySelectorAll("[data-filter]").forEach(
    button => {

      const isActive =
        button.dataset.filter === activeFilter;

      button.classList.toggle("active", isActive);

      if (button.classList.contains("filter")) {
        button.setAttribute(
          "aria-pressed",
          String(isActive)
        );
      }

    }
  );

}

// ==========================================
// SIZE SELECTION
// ==========================================

function openSizeSelector(productId) {

  selectedProduct = products.find(
    product => product.id === productId
  );

  selectedSize = null;

  if (!selectedProduct || !sizeOverlay) return;

  const productName = $("selectedProductName");
  const sizeList = $("sizeList");

  if (productName) {
    productName.textContent =
      `${selectedProduct.name} — ${formatPrice(selectedProduct.price)}`;
  }

  if (sizeList) {

    sizeList.innerHTML = [
      "XS", "S", "M", "L", "XL", "XXL"
    ].map(size => `

      <button
        class="size-option"
        data-size="${size}"
        type="button"
        aria-pressed="false"
      >
        ${size}
      </button>

    `).join("");

  }

  sizeOverlay.classList.add("active");
  document.body.classList.add("no-scroll");

}

function closeSizeSelector() {

  if (!sizeOverlay) return;

  sizeOverlay.classList.remove("active");

  if (!cartPanel || !cartPanel.classList.contains("active")) {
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

  const countElement = $("cartCount");

  if (countElement) {
    countElement.textContent = totalItems;
  }

  if (cartItems) {

    if (cart.length === 0) {

      cartItems.innerHTML = `
        <p class="empty-cart">
          Your bag is waiting for something special.
        </p>
      `;

    } else {

      cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

          <img
            src="${escapeHTML(item.image)}"
            alt="${escapeHTML(item.name)}"
          >

          <div>

            <h4>${escapeHTML(item.name)}</h4>

            <p>SIZE: ${escapeHTML(item.size)}</p>

            <p>QTY: ${item.quantity}</p>

            <p>
              ${formatPrice(item.price * item.quantity)}
            </p>

            <button
              class="remove-item"
              data-remove="${item.id}"
              data-size="${escapeHTML(item.size)}"
              type="button"
            >
              REMOVE
            </button>

          </div>

        </div>

      `).join("");

    }

  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const subtotalElement = $("subtotal");

  if (subtotalElement) {
    subtotalElement.textContent = formatPrice(subtotal);
  }

}

// ==========================================
// OPEN AND CLOSE CART
// ==========================================

function openCart() {

  if (!cartPanel) return;

  cartPanel.classList.add("active");

  if (overlay) {
    overlay.classList.add("active");
  }

  document.body.classList.add("no-scroll");

}

function closeCart() {

  if (cartPanel) {
    cartPanel.classList.remove("active");
  }

  if (overlay) {
    overlay.classList.remove("active");
  }

  if (!sizeOverlay || !sizeOverlay.classList.contains("active")) {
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

  if (filters) {

    filters.addEventListener("click", event => {

      const button = event.target.closest("[data-filter]");

      if (!button) return;

      activeFilter = button.dataset.filter || "All";

      updateFilterButtons();
      renderProducts();

    });

  }

  // Homepage collection cards
  document.querySelectorAll(
    ".collection-card[data-filter]"
  ).forEach(card => {

    card.addEventListener("click", () => {

      activeFilter = card.dataset.filter || "All";

      updateFilterButtons();
      renderProducts();

    });

  });

  // Optional category controls outside the filters container
  document.querySelectorAll(
    "[data-shop-filter]"
  ).forEach(button => {

    button.addEventListener("click", () => {

      activeFilter =
        button.dataset.shopFilter || "All";

      updateFilterButtons();
      renderProducts();

    });

  });

}

// ==========================================
// SHOP SEARCH
// ==========================================

function setupShopSearch() {

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {

    activeSearch = searchInput.value;

    renderProducts();

  });

}

// ==========================================
// SHOP SORTING
// ==========================================

function setupShopSorting() {

  if (!sortSelect) return;

  sortSelect.addEventListener("change", () => {

    activeSort = sortSelect.value || "featured";

    renderProducts();

  });

}

// ==========================================
// SHOP PAGE URL CATEGORY
// Example: shop.html?category=T-Shirts
// ==========================================

function readShopURL() {

  const params = new URLSearchParams(
    window.location.search
  );

  const category = params.get("category");

  const validCategories = [
    "All",
    "T-Shirts",
    "Shirts",
    "Hoodies"
  ];

  if (validCategories.includes(category)) {
    activeFilter = category;
  }

  if (searchInput) {
    const search = params.get("search");

    if (search) {
      activeSearch = search;
      searchInput.value = search;
    }
  }

}

// ==========================================
// CLEAR FILTER BUTTON
// ==========================================

function setupClearFilters() {

  if (!productGrid) return;

  productGrid.addEventListener("click", event => {

    if (event.target.closest("#clearShopFilters")) {
      clearShopFilters();
    }

  });

}

// ==========================================
// CONTINUOUS SCROLL REVEAL ANIMATIONS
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
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

        } else {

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
// NAVIGATION
// ==========================================

function setupNavigation() {

  const menuToggle = $("menuToggle");
  const navigation = $("navigation");

  if (menuToggle && navigation) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

      const isOpen =
        navigation.classList.toggle("active");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.textContent =
        isOpen ? "×" : "☰";

    });

    navigation.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

        menuToggle.textContent = "☰";

      });

    });

  }

  const header = document.querySelector(".header");

  if (header) {

    const updateHeader = () => {

      header.classList.toggle(
        "scrolled",
        window.scrollY > 30
      );

    };

    window.addEventListener(
      "scroll",
      updateHeader,
      { passive: true }
    );

    updateHeader();

  }

}

// ==========================================
// WEBSITE INTERACTIONS
// ==========================================

function setupEvents() {

  const openCartButton = $("openCart");
  const closeCartButton = $("closeCart");
  const closeSizeButton = $("closeSize");
  const addToBagButton = $("addToBag");
  const checkoutButton = $("checkout");
  const sizeList = $("sizeList");

  if (openCartButton) {
    openCartButton.addEventListener("click", openCart);
  }

  if (closeCartButton) {
    closeCartButton.addEventListener("click", closeCart);
  }

  if (overlay) {
    overlay.addEventListener("click", closeCart);
  }

  if (closeSizeButton) {
    closeSizeButton.addEventListener(
      "click",
      closeSizeSelector
    );
  }

  if (sizeOverlay) {

    sizeOverlay.addEventListener("click", event => {

      if (event.target === sizeOverlay) {
        closeSizeSelector();
      }

    });

  }

  if (addToBagButton) {
    addToBagButton.addEventListener(
      "click",
      addToCart
    );
  }

  if (checkoutButton) {
    checkoutButton.addEventListener(
      "click",
      checkoutWhatsApp
    );
  }

  if (productGrid) {

    productGrid.addEventListener("click", event => {

      const button = event.target.closest("[data-add]");

      if (!button) return;

      openSizeSelector(
        Number(button.dataset.add)
      );

    });

  }

  if (sizeList) {

    sizeList.addEventListener("click", event => {

      const button = event.target.closest("[data-size]");

      if (!button) return;

      selectedSize = button.dataset.size;

      sizeList.querySelectorAll(".size-option").forEach(
        option => {

          const isSelected = option === button;

          option.classList.toggle(
            "selected",
            isSelected
          );

          option.setAttribute(
            "aria-pressed",
            String(isSelected)
          );

        }
      );

    });

  }

  if (cartItems) {

    cartItems.addEventListener("click", event => {

      const button = event.target.closest("[data-remove]");

      if (!button) return;

      removeFromCart(
        Number(button.dataset.remove),
        button.dataset.size
      );

    });

  }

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

  const year = $("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  readShopURL();

  updateFilterButtons();

  renderProducts();

  renderCart();

  setupFilters();

  setupShopSearch();

  setupShopSorting();

  setupClearFilters();

  setupNavigation();

  setupRevealAnimations();

  setupEvents();

  console.log(
    "VAYLORA website loaded successfully."
  );

}

// START WEBSITE

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initialiseWebsite
  );

} else {

  initialiseWebsite();

}
