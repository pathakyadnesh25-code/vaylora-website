/* =========================================
   VAYLORA — WEBSITE CONFIGURATION
========================================= */

const VAYLORA_CONFIG = {
  // Replace with your WhatsApp number:
  // India example: 919876543210
  // Do not include +, spaces or hyphens.
  whatsappNumber: "919999999999",

  // Replace with your real Instagram profile.
  instagramUrl: "https://www.instagram.com/",

  currency: "INR"
};


/* =========================================
   SAMPLE PRODUCT CATALOGUE
   Replace these products with your real stock.
========================================= */

const products = [
  {
    id: 1,
    name: "The Essential White Tee",
    category: "T-Shirts",
    price: 599,
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    colours: [
      { name: "White", hex: "#f5f3ed" },
      { name: "Black", hex: "#242424" },
      { name: "Beige", hex: "#c9bba8" }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "The Everyday Black Tee",
    category: "T-Shirts",
    price: 649,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85",
    colours: [
      { name: "Black", hex: "#242424" },
      { name: "White", hex: "#f5f3ed" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "The Refined Casual Shirt",
    category: "Shirts",
    price: 999,
    badge: "NEW ARRIVAL",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",
    colours: [
      { name: "Ivory", hex: "#eee8dc" },
      { name: "Blue", hex: "#637b91" }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 4,
    name: "The Relaxed Fit Hoodie",
    category: "Hoodies",
    price: 1299,
    badge: "LIMITED",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    colours: [
      { name: "Grey", hex: "#898989" },
      { name: "Black", hex: "#242424" }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 5,
    name: "The Minimal Everyday Tee",
    category: "T-Shirts",
    price: 549,
    badge: "",
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=85",
    colours: [
      { name: "Cream", hex: "#e7dfcf" },
      { name: "Black", hex: "#242424" }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 6,
    name: "The Modern Overshirt",
    category: "Shirts",
    price: 1199,
    badge: "",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
    colours: [
      { name: "Sand", hex: "#c9bba8" },
      { name: "Olive", hex: "#62664d" }
    ],
    sizes: ["M", "L", "XL"]
  },
  {
    id: 7,
    name: "The Signature Hoodie",
    category: "Hoodies",
    price: 1399,
    badge: "SIGNATURE",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85",
    colours: [
      { name: "Charcoal", hex: "#424242" },
      { name: "Cream", hex: "#e7dfcf" }
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 8,
    name: "The Classic Cotton Tee",
    category: "T-Shirts",
    price: 699,
    badge: "",
    image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?auto=format&fit=crop&w=900&q=85",
    colours: [
      { name: "White", hex: "#f5f3ed" },
      { name: "Brown", hex: "#795d4a" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"]
  }
];


/* =========================================
   APPLICATION STATE
========================================= */

let activeFilter = "All";
let cart = loadCart();
let selectedProduct = null;
let selectedSize = null;


/* =========================================
   DOM ELEMENTS
========================================= */

const productGrid = document.getElementById("productGrid");
const filterBar = document.getElementById("filterBar");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const cartSubtotal = document.getElementById("cartSubtotal");

const sizeModal = document.getElementById("sizeModal");
const sizeOptions = document.getElementById("sizeOptions");
const modalProductName = document.getElementById("modalProductName");

const toast = document.getElementById("toast");


/* =========================================
   HELPERS
========================================= */

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: VAYLORA_CONFIG.currency,
    maximumFractionDigits: 0
  }).format(amount);
}

function saveCart() {
  try {
    localStorage.setItem("vaylora_cart", JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save the shopping bag.", error);
  }
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("vaylora_cart") || "[]");

    if (!Array.isArray(saved)) return [];

    return saved.filter(item => {
      return item &&
        Number.isInteger(Number(item.productId)) &&
        typeof item.size === "string" &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0;
    });
  } catch (error) {
    return [];
  }
}

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeout);

  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function getProduct(productId) {
  return products.find(product => product.id === Number(productId));
}


/* =========================================
   PRODUCT DISPLAY
========================================= */

function renderProducts() {
  if (!productGrid) return;

  const filteredProducts = activeFilter === "All"
    ? products
    : products.filter(product => product.category === activeFilter);

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = "<p>No products found in this collection.</p>";
    return;
  }

  productGrid.innerHTML = filteredProducts.map(product => {
    const colourDots = product.colours.map(colour => `
      <span
        class="colour-dot"
        title="${colour.name}"
        aria-label="${colour.name}"
        style="background:${colour.hex}">
      </span>
    `).join("");

    return `
      <article class="product-card">
        <div class="product-image-wrap">
          ${product.badge
            ? `<span class="product-badge">${product.badge}</span>`
            : ""
          }

          <img
            class="product-image"
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >

          <button
            class="quick-add"
            type="button"
            data-add-product="${product.id}">
            QUICK ADD +
          </button>
        </div>

        <div class="product-info">
          <p class="product-category">${product.category.toUpperCase()}</p>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
          <div class="product-colours">${colourDots}</div>
        </div>
      </article>
    `;
  }).join("");
}


/* =========================================
   FILTERS
========================================= */

if (filterBar) {
  filterBar.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");

    if (!button) return;

    activeFilter = button.dataset.filter;

    filterBar.querySelectorAll(".filter-button").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderProducts();
  });
}


/* =========================================
   SIZE SELECTION
========================================= */

function openSizeModal(productId) {
  const product = getProduct(productId);

  if (!product) return;

  selectedProduct = product;
  selectedSize = null;

  modalProductName.textContent =
    `${product.name} — ${formatPrice(product.price)}`;

  sizeOptions.innerHTML = product.sizes.map(size => `
    <button
      type="button"
      class="size-option"
      data-size="${size}">
      ${size}
    </button>
  `).join("");

  sizeModal.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeSizeModal() {
  sizeModal.classList.remove("open");

  if (!cartDrawer.classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
}

if (productGrid) {
  productGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add-product]");

    if (!button) return;

    openSizeModal(button.dataset.addProduct);
  });
}

if (sizeOptions) {
  sizeOptions.addEventListener("click", event => {
    const button = event.target.closest("[data-size]");

    if (!button) return;

    selectedSize = button.dataset.size;

    sizeOptions.querySelectorAll(".size-option").forEach(item => {
      item.classList.toggle("selected", item === button);
    });
  });
}

document.getElementById("sizeModalClose").addEventListener("click", closeSizeModal);

sizeModal.addEventListener("click", event => {
  if (event.target === sizeModal) {
    closeSizeModal();
  }
});

document.getElementById("modalAddButton").addEventListener("click", () => {
  if (!selectedProduct) return;

  if (!selectedSize) {
    showToast("Please select a size first.");
    return;
  }

  addToCart(selectedProduct.id, selectedSize);
  closeSizeModal();
  openCart();
});


/* =========================================
   SHOPPING BAG
========================================= */

function addToCart(productId, size) {
  const product = getProduct(productId);

  if (!product) return;

  const existingItem = cart.find(item =>
    item.productId === product.id && item.size === size
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      productId: product.id,
      size: size,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} added to your bag.`);
}

function removeFromCart(productId, size) {
  cart = cart.filter(item =>
    !(item.productId === Number(productId) && item.size === size)
  );

  saveCart();
  renderCart();
}

function calculateSubtotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.productId);

    return product
      ? total + product.price * item.quantity
      : total;
  }, 0);
}

function renderCart() {
  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCount.textContent = totalQuantity;
  drawerCount.textContent = `(${totalQuantity})`;
  cartSubtotal.textContent = formatPrice(calculateSubtotal());

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <span>✳</span>
        <h3>Your bag is waiting.</h3>
        <p>Discover something that feels like you.</p>
        <button class="button button-dark" id="continueShopping">
          EXPLORE COLLECTION
        </button>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = getProduct(item.productId);

    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">

        <div>
          <h3>${product.name}</h3>
          <p>Size: ${item.size}</p>
          <p>Quantity: ${item.quantity}</p>
          <p class="cart-item-price">
            ${formatPrice(product.price * item.quantity)}
          </p>
        </div>

        <button
          class="remove-item"
          type="button"
          aria-label="Remove ${product.name}"
          data-remove-product="${product.id}"
          data-remove-size="${item.size}">
          ×
        </button>
      </div>
    `;
  }).join("");
}

cartItems.addEventListener("click", event => {
  const removeButton = event.target.closest("[data-remove-product]");

  if (removeButton) {
    removeFromCart(
      removeButton.dataset.removeProduct,
      removeButton.dataset.removeSize
    );
    showToast("Item removed from your bag.");
    return;
  }

  if (event.target.closest("#continueShopping")) {
    closeCart();

    document.getElementById("new-arrivals").scrollIntoView({
      behavior: "smooth"
    });
  }
});


/* =========================================
   OPEN AND CLOSE CART
========================================= */

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");

  if (!sizeModal.classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
}

document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);


/* =========================================
   WHATSAPP ORDER ENQUIRY
========================================= */

function checkoutOnWhatsApp() {
  if (cart.length === 0) {
    showToast("Your bag is empty. Add a product first.");
    return;
  }

  const phone = VAYLORA_CONFIG.whatsappNumber.replace(/\D/g, "");

  if (!phone || phone === "919999999999") {
    showToast("Please add your real WhatsApp number in script.js first.");
    return;
  }

  const orderLines = cart.map((item, index) => {
    const product = getProduct(item.productId);

    if (!product) return "";

    const lineTotal = product.price * item.quantity;

    return [
      `${index + 1}. ${product.name}`,
      `   Size: ${item.size}`,
      `   Quantity: ${item.quantity}`,
      `   Price: ${formatPrice(lineTotal)}`
    ].join("\n");
  }).filter(Boolean);

  const subtotal = calculateSubtotal();

  const message = [
    "Hello VAYLORA!",
    "",
    "I would like to place an order enquiry.",
    "",
    "MY SELECTED ITEMS:",
    ...orderLines,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    "",
    "Please confirm product availability, delivery charges and the final order amount.",
    "",
    "I will share my name, phone number and complete delivery address after your confirmation.",
    "",
    "Thank you!"
  ].join("\n");

  const whatsappURL =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

document.getElementById("checkoutButton").addEventListener(
  "click",
  checkoutOnWhatsApp
);


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


/* =========================================
   FOOTER LINKS AND YEAR
========================================= */

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("instagramLink").href =
  VAYLORA_CONFIG.instagramUrl;

document.getElementById("footerInstagram").href =
  VAYLORA_CONFIG.instagramUrl;

document.getElementById("footerWhatsapp").href =
  `https://wa.me/${VAYLORA_CONFIG.whatsappNumber}`;


/* =========================================
   KEYBOARD ACCESSIBILITY
========================================= */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeSizeModal();
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});


/* =========================================
   INITIALISE WEBSITE
========================================= */

renderProducts();
renderCart();

console.log("VAYLORA website initialised successfully.");
