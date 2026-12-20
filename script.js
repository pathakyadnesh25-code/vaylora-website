
"use strict";

/* =====================================
   VAYLORA CONFIGURATION
===================================== */

const VAYLORA = {
  // Replace with your real Indian WhatsApp number.
  // Example: 919876543210
  whatsapp: "919999999999",

  currency: "INR"
};


/* =====================================
   PRODUCT CATALOGUE
===================================== */

const products = [
  {
    id: 1,
    name: "Essential White Tee",
    category: "T-Shirts",
    price: 599,
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Everyday Black Tee",
    category: "T-Shirts",
    price: 649,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=85",
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "Refined Casual Shirt",
    category: "Shirts",
    price: 999,
    badge: "NEW ARRIVAL",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 4,
    name: "Relaxed Fit Hoodie",
    category: "Hoodies",
    price: 1299,
    badge: "LIMITED",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 5,
    name: "Minimal Everyday Tee",
    category: "T-Shirts",
    price: 549,
    badge: "",
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=85",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 6,
    name: "Modern Overshirt",
    category: "Shirts",
    price: 1199,
    badge: "",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85",
    sizes: ["M", "L", "XL"]
  },
  {
    id: 7,
    name: "Signature Hoodie",
    category: "Hoodies",
    price: 1399,
    badge: "SIGNATURE",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=800&q=85",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 8,
    name: "Classic Cotton Tee",
    category: "T-Shirts",
    price: 699,
    badge: "",
    image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?auto=format&fit=crop&w=800&q=85",
    sizes: ["S", "M", "L", "XL", "XXL"]
  }
];


/* =====================================
   WEBSITE STATE
===================================== */

let activeFilter = "All";
let selectedProduct = null;
let selectedSize = null;
let cart = loadCart();


/* =====================================
   ELEMENT REFERENCES
===================================== */

const productGrid = document.getElementById("productGrid");
const filters = document.getElementById("filters");

const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotal = document.getElementById("subtotal");

const sizeOverlay = document.getElementById("sizeOverlay");
const sizeList = document.getElementById("sizeList");
const selectedProductName = document.getElementById("selectedProductName");

const toast = document.getElementById("toast");


/* =====================================
   HELPER FUNCTIONS
===================================== */

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: VAYLORA.currency,
    maximumFractionDigits: 0
  }).format(amount);
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


/* =====================================
   CART STORAGE
===================================== */

function loadCart() {
  try {
    const stored = JSON.parse(
      localStorage.getItem("vaylora_cart") || "[]"
    );

    if (!Array.isArray(stored)) return [];

    return stored.filter(item => {
      const product = products.find(
        product => product.id === Number(item.productId)
      );

      return product &&
        product.sizes.includes(item.size) &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0;
    }).map(item => ({
      productId: Number(item.productId),
      size: item.size,
      quantity: Number(item.quantity)
    }));
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("vaylora_cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Unable to save shopping bag:", error);
  }
}


/* =====================================
   DISPLAY PRODUCTS
===================================== */

function renderProducts() {
  if (!productGrid) return;

  const visibleProducts = activeFilter === "All"
    ? products
    : products.filter(product => product.category === activeFilter);

  productGrid.innerHTML = "";

  if (visibleProducts.length === 0) {
    productGrid.textContent = "No products available.";
    return;
  }

  visibleProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "product-image-wrap";

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "product-badge";
      badge.textContent = product.badge;
      imageWrap.appendChild(badge);
    }

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";
    imageWrap.appendChild(image);

    const addButton = document.createElement("button");
    addButton.className = "quick-add";
    addButton.type = "button";
    addButton.textContent = "QUICK ADD +";
    addButton.addEventListener("click", () => {
      openSizeSelector(product.id);
    });

    imageWrap.appendChild(addButton);

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category.toUpperCase();

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    info.append(category, name, price);
    card.append(imageWrap, info);
    productGrid.appendChild(card);
  });
}


/* =====================================
   FILTER PRODUCTS
===================================== */

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");

  if (!button) return;

  activeFilter = button.dataset.filter;

  filters.querySelectorAll(".filter").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  renderProducts();
});


/* =====================================
   COLLECTION SHORTCUTS
===================================== */

document.querySelectorAll(".collection-card").forEach(card => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;

    if (!category) return;

    activeFilter = category;

    filters.querySelectorAll(".filter").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === category
      );
    });

    renderProducts();
  });
});


/* =====================================
   SIZE SELECTOR
===================================== */

function openSizeSelector(productId) {
  selectedProduct = getProduct(productId);
  selectedSize = null;

  if (!selectedProduct) return;

  selectedProductName.textContent =
    `${selectedProduct.name} — ${formatPrice(selectedProduct.price)}`;

  sizeList.innerHTML = "";

  selectedProduct.sizes.forEach(size => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "size-option";
    button.textContent = size;

    button.addEventListener("click", () => {
      selectedSize = size;

      sizeList.querySelectorAll(".size-option").forEach(option => {
        option.classList.toggle("selected", option === button);
      });
    });

    sizeList.appendChild(button);
  });

  sizeOverlay.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeSizeSelector() {
  sizeOverlay.classList.remove("open");

  if (!cartPanel.classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
}

document.getElementById("closeSize").addEventListener(
  "click",
  closeSizeSelector
);

sizeOverlay.addEventListener("click", event => {
  if (event.target === sizeOverlay) {
    closeSizeSelector();
  }
});

document.getElementById("addToBag").addEventListener("click", () => {
  if (!selectedProduct) return;

  if (!selectedSize) {
    showToast("Please select your size.");
    return;
  }

  addToCart(selectedProduct.id, selectedSize);
  closeSizeSelector();
  openCart();
});


/* =====================================
   ADD AND REMOVE CART ITEMS
===================================== */

function addToCart(productId, size) {
  const existing = cart.find(item =>
    item.productId === productId && item.size === size
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      productId,
      size,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  showToast("Product added to your bag.");
}

function removeFromCart(productId, size) {
  cart = cart.filter(item =>
    !(item.productId === Number(productId) && item.size === size)
  );

  saveCart();
  renderCart();
}

function getSubtotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.productId);

    return product
      ? total + product.price * item.quantity
      : total;
  }, 0);
}


/* =====================================
   DISPLAY SHOPPING BAG
===================================== */

function renderCart() {
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCount.textContent = totalItems;
  subtotal.textContent = formatPrice(getSubtotal());

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    empty.textContent = "Your bag is currently empty.";
    cartItems.appendChild(empty);
    return;
  }

  cart.forEach(item => {
    const product = getProduct(item.productId);

    if (!product) return;

    const row = document.createElement("div");
    row.className = "cart-item";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;

    const details = document.createElement("div");

    const name = document.createElement("h3");
    name.textContent = product.name;

    const size = document.createElement("p");
    size.textContent = "Size: " + item.size;

    const quantity = document.createElement("p");
    quantity.textContent = "Quantity: " + item.quantity;

    const price = document.createElement("p");
    price.textContent = formatPrice(
      product.price * item.quantity
    );

    details.append(name, size, quantity, price);

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove product");

    remove.addEventListener("click", () => {
      removeFromCart(product.id, item.size);
      showToast("Product removed.");
    });

    row.append(image, details, remove);
    cartItems.appendChild(row);
  });
}


/* =====================================
   OPEN AND CLOSE SHOPPING BAG
===================================== */

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");

  if (!sizeOverlay.classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);


/* =====================================
   WHATSAPP ORDER
===================================== */

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your shopping bag is empty.");
    return;
  }

  const phone = VAYLORA.whatsapp.replace(/\D/g, "");

  if (!phone || phone === "919999999999") {
    showToast("Add your real WhatsApp number in script.js first.");
    return;
  }

  const lines = cart.map((item, index) => {
    const product = getProduct(item.productId);

    return [
      `${index + 1}. ${product.name}`,
      `Size: ${item.size}`,
      `Quantity: ${item.quantity}`,
      `Price: ${formatPrice(product.price * item.quantity)}`
    ].join("\n");
  });

  const message = [
    "Hello VAYLORA!",
    "",
    "I want to enquire about placing an order.",
    "",
    "MY SELECTED PRODUCTS:",
    ...lines,
    "",
    "Subtotal: " + formatPrice(getSubtotal()),
    "",
    "Please confirm product availability and delivery charges.",
    "",
    "I will share my delivery details after your confirmation.",
    "",
    "Thank you!"
  ].join("\n");

  const url = "https://wa.me/" + phone +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");
});


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});


/* =====================================
   FOOTER YEAR
===================================== */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* =====================================
   KEYBOARD SUPPORT
===================================== */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeSizeSelector();
    navigation.classList.remove("open");
  }
});


/* =====================================
   START WEBSITE
===================================== */

renderProducts();
renderCart();

console.log("VAYLORA website loaded successfully.");
