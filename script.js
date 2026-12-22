
"use strict";

/* =========================================================
   VAYLORA — WEBSITE EXPERIENCE
   Frontend version: Premium storefront
   Cart storage: Browser localStorage
   Orders: WhatsApp enquiry (not verified online payment)
========================================================= */

const VAYLORA = {
  whatsapp: "919999999999", // Replace with your real WhatsApp number
  instagram: "#",            // Replace with your Instagram profile URL
  currency: "INR",
  cartKey: "vaylora_cart"
};

const products = [
  {
    id: "v001",
    name: "Essential White Tee",
    price: 549,
    category: "T-Shirts",
    tag: "BESTSELLER",
    description: "A versatile everyday essential with a clean, minimal look.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    colours: ["White", "Black"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "v002",
    name: "Classic Black Tee",
    price: 599,
    category: "T-Shirts",
    tag: "ESSENTIAL",
    description: "A timeless black tee designed for effortless styling.",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85",
    colours: ["Black"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "v003",
    name: "Relaxed Beige Tee",
    price: 649,
    category: "T-Shirts",
    tag: "NEW",
    description: "A relaxed neutral piece for a simple contemporary wardrobe.",
    image: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=900&q=85",
    colours: ["Beige", "White"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "v004",
    name: "Everyday Graphic Tee",
    price: 699,
    category: "T-Shirts",
    tag: "FEATURED",
    description: "An expressive everyday T-shirt for a confident casual look.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85",
    colours: ["Black", "White"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "v005",
    name: "Modern Casual Shirt",
    price: 999,
    category: "Shirts",
    tag: "NEW",
    description: "A versatile shirt that moves between casual and smart styling.",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
    colours: ["White", "Blue"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "v006",
    name: "Minimal Everyday Shirt",
    price: 1099,
    category: "Shirts",
    tag: "ESSENTIAL",
    description: "Clean lines and easy styling for everyday occasions.",
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=900&q=85",
    colours: ["Beige", "Black"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "v007",
    name: "Relaxed Comfort Hoodie",
    price: 1299,
    category: "Hoodies",
    tag: "COMFORT",
    description: "A relaxed layer for comfortable everyday dressing.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    colours: ["Grey", "Black"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "v008",
    name: "Classic Everyday Hoodie",
    price: 1399,
    category: "Hoodies",
    tag: "FEATURED",
    description: "A versatile wardrobe layer with a timeless silhouette.",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85",
    colours: ["Black", "Beige"],
    sizes: ["S", "M", "L", "XL"]
  }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function money(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: VAYLORA.currency,
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function getCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(VAYLORA.cartKey) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(VAYLORA.cartKey, JSON.stringify(cart));
  updateCartCount();
}

function findProduct(id) {
  return products.find(product => product.id === String(id));
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const element = $("#cartCount");
  if (element) element.textContent = count;
}

/* PRODUCT CARD */

function productCard(product) {
  return `
    <article class="product-card" data-product-id="${escapeHTML(product.id)}">
      <a href="./product.html?id=${encodeURIComponent(product.id)}" class="product-image-wrap">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
        ${product.tag ? `<span class="product-tag">${escapeHTML(product.tag)}</span>` : ""}
      </a>
      <div class="product-image-wrap-action">
        <button class="product-add" type="button" data-add-product="${escapeHTML(product.id)}">
          QUICK ADD
        </button>
      </div>
      <div class="product-info">
        <a href="./product.html?id=${encodeURIComponent(product.id)}">
          <h3>${escapeHTML(product.name)}</h3>
        </a>
        <div class="product-meta">
          <span class="product-price">${money(product.price)}</span>
          <span class="product-category">${escapeHTML(product.category)}</span>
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

/* QUICK ADD */

function addToCart(productId, size = "M", colour = "") {
  const product = findProduct(productId);
  if (!product) {
    showToast("Product could not be found.");
    return;
  }

  const selectedColour = colour || product.colours[0] || "Default";
  const cart = getCart();

  const existing = cart.find(item =>
    item.id === product.id &&
    item.size === size &&
    item.colour === selectedColour
  );

  if (existing) {
    existing.quantity = Math.min(20, (Number(existing.quantity) || 0) + 1);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      colour: selectedColour,
      quantity: 1
    });
  }

  saveCart(cart);
  showToast(`${product.name} added to your bag.`);
}

/* QUICK ADD SIZE CHOICE */

function openSizeSelector(productId) {
  const product = findProduct(productId);
  if (!product) return;

  const overlay = $("#sizeOverlay");

  if (!overlay) {
    addToCart(productId, product.sizes[0] || "M");
    return;
  }

  overlay.dataset.productId = productId;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");

  const options = $(".size-options", overlay);
  if (options) {
    options.innerHTML = product.sizes.map((size, index) => `
      <button type="button" class="${index === 0 ? "selected" : ""}" data-size="${escapeHTML(size)}">
        ${escapeHTML(size)}
      </button>
    `).join("");
  }
}

function closeSizeSelector() {
  const overlay = $("#sizeOverlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
}

/* CART PAGE */

function renderCartPage() {
  const container = $("#cartItems");
  if (!container) return;

  const cart = getCart();

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-cart">
        <h2>Your bag is waiting.</h2>
        <p>Explore the collection and find something you love.</p>
        <a class="button button-dark" href="./shop.html">EXPLORE SHOP</a>
      </div>
    `;
    const total = $("#cartTotal");
    if (total) total.textContent = money(0);
    return;
  }

  container.innerHTML = cart.map((item, index) => `
    <article class="cart-item" data-cart-index="${index}">
      <img src="${escapeHTML(item.image || "")}" alt="${escapeHTML(item.name)}">
      <div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>Size: ${escapeHTML(item.size || "M")} · Colour: ${escapeHTML(item.colour || "Default")}</p>
        <p>${money(item.price)}</p>
        <div class="cart-quantity">
          <button type="button" data-cart-action="decrease" data-index="${index}" aria-label="Decrease quantity">−</button>
          <span>${Number(item.quantity) || 1}</span>
          <button type="button" data-cart-action="increase" data-index="${index}" aria-label="Increase quantity">+</button>
          <button type="button" data-cart-action="remove" data-index="${index}">REMOVE</button>
        </div>
      </div>
    </article>
  `).join("");

  const totalAmount = cart.reduce((sum, item) =>
    sum + (Number(item.price) * (Number(item.quantity) || 1)), 0
  );

  const total = $("#cartTotal");
  if (total) total.textContent = money(totalAmount);
}

function handleCartClick(event) {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  const index = Number(button.dataset.index);
  const action = button.dataset.cartAction;
  const cart = getCart();

  if (!cart[index]) return;

  if (action === "increase") {
    cart[index].quantity = Math.min(20, (Number(cart[index].quantity) || 1) + 1);
  } else if (action === "decrease") {
    cart[index].quantity = (Number(cart[index].quantity) || 1) - 1;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
  } else if (action === "remove") {
    cart.splice(index, 1);
  }

  saveCart(cart);
  renderCartPage();
}

/* WHATSAPP ORDER ENQUIRY */

function createWhatsAppOrder() {
  const cart = getCart();

  if (!cart.length) {
    showToast("Your shopping bag is empty.");
    return;
  }

  const lines = cart.map((item, index) => {
    const quantity = Number(item.quantity) || 1;
    return `${index + 1}. ${item.name}\nSize: ${item.size}\nColour: ${item.colour}\nQty: ${quantity}\nPrice: ${money(item.price * quantity)}`;
  });

  const total = cart.reduce((sum, item) =>
    sum + Number(item.price) * (Number(item.quantity) || 1), 0
  );

  const message = [
    "Hello VAYLORA!",
    "",
    "I would like to enquire about placing this order:",
    "",
    ...lines,
    "",
    `Estimated product total: ${money(total)}`,
    "",
    "Please confirm availability, delivery charges and payment options."
  ].join("\n");

  const number = VAYLORA.whatsapp.replace(/\D/g, "");
  if (!number || number === "919999999999") {
    showToast("Please configure your real WhatsApp number in script.js.");
    return;
  }

  window.open(
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

/* SHOP PAGE */

function setupShop() {
  const grid = $("#productGrid");
  if (!grid) return;

  const filterContainer = $("#filters");
  const searchInput = $("#shopSearch") || $("#searchInput");
  const sortSelect = $("#shopSort") || $("#sortSelect");

  let activeCategory = "All";
  let searchTerm = "";
  let sortMode = "featured";

  const categories = ["All", ...new Set(products.map(product => product.category))];

  if (filterContainer) {
    filterContainer.innerHTML = categories.map(category => `
      <button type="button" class="${category === "All" ? "active" : ""}" data-category="${escapeHTML(category)}">
        ${escapeHTML(category)}
      </button>
    `).join("");
  }

  function drawProducts() {
    let visible = products.filter(product => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = `${product.name} ${product.category} ${product.description}`
        .toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortMode === "price-low") visible.sort((a, b) => a.price - b.price);
    if (sortMode === "price-high") visible.sort((a, b) => b.price - a.price);
    if (sortMode === "name") visible.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = visible.length
      ? visible.map(productCard).join("")
      : `<p class="empty-results">No products found. Try another search.</p>`;
  }

  filterContainer?.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;
    $$("button[data-category]", filterContainer).forEach(item =>
      item.classList.toggle("active", item === button)
    );
    drawProducts();
  });

  searchInput?.addEventListener("input", event => {
    searchTerm = event.target.value.trim();
    drawProducts();
  });

  sortSelect?.addEventListener("change", event => {
    sortMode = event.target.value;
    drawProducts();
  });

  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category");
  if (requestedCategory && categories.includes(requestedCategory)) {
    activeCategory = requestedCategory;
    $$("button[data-category]", filterContainer || document).forEach(button =>
      button.classList.toggle("active", button.dataset.category === activeCategory)
    );
  }

  drawProducts();
}

/* PRODUCT DETAIL PAGE */

function renderProductDetail() {
  const container = $("#productDetail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const product = findProduct(params.get("id"));

  if (!product) {
    container.innerHTML = `
      <div class="empty-results">
        <h2>Product not found</h2>
        <a class="button button-dark" href="./shop.html">RETURN TO SHOP</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="product-detail-image">
      <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
    </div>
    <div class="product-detail-info">
      <p class="eyebrow">${escapeHTML(product.category)}</p>
      <h1>${escapeHTML(product.name)}</h1>
      <p class="product-price">${money(product.price)}</p>
      <p>${escapeHTML(product.description)}</p>

      <label for="detailSize">SELECT SIZE</label>
      <select id="detailSize">
        ${product.sizes.map(size => `<option value="${escapeHTML(size)}">${escapeHTML(size)}</option>`).join("")}
      </select>

      <label for="detailColour">SELECT COLOUR</label>
      <select id="detailColour">
        ${product.colours.map(colour => `<option value="${escapeHTML(colour)}">${escapeHTML(colour)}</option>`).join("")}
      </select>

      <button type="button" id="detailAddToCart">ADD TO BAG — ${money(product.price)}</button>
    </div>
  `;

  $("#detailAddToCart")?.addEventListener("click", () => {
    addToCart(product.id, $("#detailSize").value, $("#detailColour").value);
  });
}

/* CONTACT FORM */

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(form);
    const name = data.get("name") || "";
    const email = data.get("email") || "";
    const message = data.get("message") || "";

    const number = VAYLORA.whatsapp.replace(/\D/g, "");
    if (!number || number === "919999999999") {
      showToast("Please configure your WhatsApp number first.");
      return;
    }

    const text = `Hello VAYLORA!\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });
}

/* NAVIGATION */

function setupNavigation() {
  const toggle = $("#menuToggle");
  const nav = $("#mainNav");

  toggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav?.addEventListener("click", event => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    }
  });
}

/* SCROLL REVEAL */

function setupRevealAnimations() {
  const elements = $$(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(element => observer.observe(element));
}

/* THREE.JS HERO VISUAL */

function setupHero3D() {
  const canvas = $("#hero3D");
  if (!canvas || !window.THREE) return;

  const THREE = window.THREE;
  let renderer;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = 7;

  const group = new THREE.Group();
  scene.add(group);

  const geometry = new THREE.TorusKnotGeometry(1.25, 0.035, 180, 12, 2, 5);
  const material = new THREE.MeshStandardMaterial({
    color: 0xc6ad82,
    metalness: 0.82,
    roughness: 0.24,
    transparent: true,
    opacity: 0.85
  });

  const object = new THREE.Mesh(geometry, material);
  group.add(object);

  const ringGeometry = new THREE.TorusGeometry(1.85, 0.008, 8, 150);
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xe2cfad,
    transparent: true,
    opacity: 0.5
  });
  const ring = new THREE.Mesh(ringGeometry, ringMaterial);
  ring.rotation.x = 1.1;
  group.add(ring);

  scene.add(new THREE.AmbientLight(0xffffff, 1.4));

  const light = new THREE.PointLight(0xe8c99a, 3, 20);
  light.position.set(3, 3, 5);
  scene.add(light);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    const width = canvas.clientWidth || 500;
    const height = canvas.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  resize();
  window.addEventListener("resize", resize);

  let frame = 0;
  function animate() {
    if (!document.hidden) {
      if (!reducedMotion) {
        group.rotation.y += 0.003;
        group.rotation.x = Math.sin(frame * 0.006) * 0.12;
        ring.rotation.z += 0.0015;
        frame++;
      }
      renderer.render(scene, camera);
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* FOOTER / SOCIAL */

function setupFooter() {
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const instagram = $("#instagramLink");
  if (instagram && VAYLORA.instagram !== "#") {
    instagram.href = VAYLORA.instagram;
  }
}

/* GLOBAL EVENTS */

function setupGlobalEvents() {
  document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add-product]");
    if (addButton) {
      openSizeSelector(addButton.dataset.addProduct);
    }

    const closeButton = event.target.closest("[data-close-size]");
    if (closeButton) closeSizeSelector();

    const sizeButton = event.target.closest("[data-size]");
    const overlay = $("#sizeOverlay");

    if (sizeButton && overlay?.classList.contains("open")) {
      $$(".size-options button", overlay).forEach(button =>
        button.classList.toggle("selected", button === sizeButton)
      );
    }

    if (event.target === overlay) closeSizeSelector();

    const confirmSize = event.target.closest("[data-confirm-size]");
    if (confirmSize && overlay) {
      const selected = $(".size-options button.selected", overlay);
      const productId = overlay.dataset.productId;
      if (selected && productId) {
        addToCart(productId, selected.dataset.size);
        closeSizeSelector();
      }
    }
  });

  $("#cartItems")?.addEventListener("click", handleCartClick);

  $("#whatsappCheckout")?.addEventListener("click", createWhatsAppOrder);
  $("#checkoutButton")?.addEventListener("click", createWhatsAppOrder);
}

/* INITIALISE */

function initialiseWebsite() {
  setupFooter();
  updateCartCount();
  setupNavigation();
  setupRevealAnimations();
  renderHomeProducts();
  setupShop();
  renderProductDetail();
  renderCartPage();
  setupContactForm();
  setupGlobalEvents();
  setupHero3D();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiseWebsite);
} else {
  initialiseWebsite();
}
