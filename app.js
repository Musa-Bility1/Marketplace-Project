const products = [
  {
    id: "stoneware-mug",
    name: "Sunday stoneware mug",
    shop: "Morrow Studio",
    category: "Home",
    price: 32,
    rating: "4.9",
    reviews: 28,
    badge: "Bestseller",
    image: "assets/stoneware-mug.svg",
    alt: "Handmade ceramic mug on a light table",
  },
  {
    id: "everyday-tote",
    name: "Everyday market tote",
    shop: "Field Notes Supply",
    category: "Style",
    price: 38,
    rating: "4.8",
    reviews: 16,
    badge: "Just in",
    image: "assets/everyday-tote.svg",
    alt: "Natural canvas tote bag",
  },
  {
    id: "portable-speaker",
    name: "Mini wireless speaker",
    shop: "Good Form Audio",
    category: "Tech",
    price: 64,
    rating: "4.9",
    reviews: 42,
    badge: "Bestseller",
    image: "assets/portable-speaker.svg",
    alt: "Compact wireless speaker",
  },
  {
    id: "linen-throw",
    name: "Soft-knit linen throw",
    shop: "Common Thread",
    category: "Home",
    price: 88,
    rating: "5.0",
    reviews: 12,
    badge: "",
    image: "assets/linen-throw.svg",
    alt: "Textured throw blanket in a warm living room",
  },
  {
    id: "field-bottle",
    name: "Field day water bottle",
    shop: "Outside Together",
    category: "Outdoors",
    price: 29,
    rating: "4.7",
    reviews: 31,
    badge: "Under $50",
    image: "assets/field-bottle.svg",
    alt: "Reusable water bottle",
  },
  {
    id: "sunny-print",
    name: "A little sunshine print",
    shop: "June House Press",
    category: "Art",
    price: 24,
    rating: "4.9",
    reviews: 21,
    badge: "Just in",
    image: "assets/sunny-print.svg",
    alt: "Colorful abstract art print",
  },
  {
    id: "leather-wallet",
    name: "Everyday leather wallet",
    shop: "Oak & Hide",
    category: "Style",
    price: 48,
    rating: "4.8",
    reviews: 19,
    badge: "",
    image: "assets/leather-wallet.svg",
    alt: "Leather wallet crafted by an independent maker",
  },
  {
    id: "plant-pot",
    name: "Little green ceramic pot",
    shop: "Morrow Studio",
    category: "Home",
    price: 42,
    rating: "4.9",
    reviews: 14,
    badge: "Under $50",
    image: "assets/plant-pot.svg",
    alt: "Small houseplant in a ceramic pot",
  },
];

const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const cartPanel = document.querySelector("#cart-panel");
const cartBackdrop = document.querySelector("#cart-backdrop");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTitleCount = document.querySelector("#cart-title-count");
const cartSubtotal = document.querySelector("#cart-subtotal");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const toast = document.querySelector("#toast");

let activeCategory = "All";
let activeFilter = "All";
let toastTimer;
let cart = loadCart();
const favorites = new Set();

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("libcart-cart") || "[]");
    if (!Array.isArray(saved)) return new Map();
    return new Map(
      saved
        .filter((entry) => products.some((product) => product.id === entry.id))
        .map((entry) => [entry.id, Math.max(1, Math.floor(Number(entry.quantity) || 1))]),
    );
  } catch {
    return new Map();
  }
}

function saveCart() {
  try {
    localStorage.setItem(
      "libcart-cart",
      JSON.stringify([...cart].map(([id, quantity]) => ({ id, quantity }))),
    );
  } catch {
    showToast("Your bag is available for this visit only.");
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
}

function getVisibleProducts() {
  const search = searchInput.value.trim().toLowerCase();
  let visible = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesFilter =
      activeFilter === "All" ||
      product.badge === activeFilter ||
      (activeFilter === "Under $50" && product.price < 50);
    const matchesSearch = `${product.name} ${product.shop} ${product.category}`.toLowerCase().includes(search);
    return matchesCategory && matchesFilter && matchesSearch;
  });

  if (sortSelect.value === "price-low") visible = visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visible = visible.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "rating") visible = visible.sort((a, b) => Number(b.rating) - Number(a.rating));
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  productGrid.replaceChildren(
    ...visible.map((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-image-wrap">
          <img class="product-image" src="${product.image}" alt="${product.alt}" loading="lazy" />
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          <button class="favorite-button" type="button" aria-label="Add ${product.name} to favorites" aria-pressed="${favorites.has(product.id)}" data-favorite="${product.id}">♡</button>
          <button class="add-button" type="button" aria-label="Add ${product.name} to bag" data-add="${product.id}">+</button>
        </div>
        <div class="product-meta">
          <p class="product-shop">${product.shop}</p>
          <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div>
          <div class="product-rating"><span>★</span> ${product.rating} (${product.reviews})</div>
        </div>`;
      return card;
    }),
  );
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
}

function renderCart() {
  const entries = [...cart].map(([id, quantity]) => ({
    product: products.find((product) => product.id === id),
    quantity,
  })).filter((entry) => entry.product);
  const totalItems = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  cartCount.textContent = totalItems > 99 ? "99+" : String(totalItems);
  cartTitleCount.textContent = `(${totalItems})`;
  cartEmpty.hidden = totalItems > 0;
  cartItems.hidden = totalItems === 0;
  cartSummary.hidden = totalItems === 0;
  cartItems.replaceChildren(
    ...entries.map(({ product, quantity }) => {
      const item = document.createElement("article");
      item.className = "cart-item";
      item.innerHTML = `
        <img src="${product.image}" alt="" />
        <div class="cart-item-info">
          <p>${product.shop}</p>
          <h3>${product.name}</h3>
          <div class="quantity-control" aria-label="Quantity">
            <button type="button" aria-label="Remove one ${product.name}" data-quantity="${product.id}" data-change="-1">−</button>
            <span>${quantity}</span>
            <button type="button" aria-label="Add one ${product.name}" data-quantity="${product.id}" data-change="1">+</button>
          </div>
        </div>
        <span class="cart-item-price">${formatPrice(product.price * quantity)}</span>`;
      return item;
    }),
  );
  cartSubtotal.textContent = formatPrice(subtotal);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function setCartOpen(open) {
  cartPanel.classList.toggle("open", open);
  cartPanel.setAttribute("aria-hidden", String(!open));
  document.querySelector("#cart-open").setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("cart-open", open);
  if (open) {
    cartBackdrop.hidden = false;
    requestAnimationFrame(() => cartBackdrop.classList.add("visible"));
    document.querySelector("#cart-close").focus();
  } else {
    cartBackdrop.classList.remove("visible");
    setTimeout(() => {
      if (!cartBackdrop.classList.contains("visible")) cartBackdrop.hidden = true;
    }, 250);
    document.querySelector("#cart-open").focus();
  }
}

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProducts();
  document.querySelector("#discover").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelectorAll(".category-link").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".category-link").forEach((item) => item.classList.toggle("active", item === button));
    renderProducts();
  });
});

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((item) => item.classList.toggle("selected", item === button));
    renderProducts();
  });
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");
  if (addButton) {
    const id = addButton.dataset.add;
    cart.set(id, (cart.get(id) || 0) + 1);
    saveCart();
    renderCart();
    showToast(`${products.find((product) => product.id === id).name} added to your bag.`);
  }
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    favoriteButton.setAttribute("aria-pressed", String(favorites.has(id)));
    favoriteButton.textContent = favorites.has(id) ? "♥" : "♡";
  }
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quantity]");
  if (!button) return;
  const id = button.dataset.quantity;
  const next = (cart.get(id) || 0) + Number(button.dataset.change);
  if (next <= 0) cart.delete(id);
  else cart.set(id, next);
  saveCart();
  renderCart();
});

document.querySelector("#cart-open").addEventListener("click", () => setCartOpen(true));
document.querySelector("#cart-close").addEventListener("click", () => setCartOpen(false));
document.querySelector("#continue-shopping").addEventListener("click", () => setCartOpen(false));
cartBackdrop.addEventListener("click", () => setCartOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartPanel.classList.contains("open")) setCartOpen(false);
});
document.querySelector("#checkout-button").addEventListener("click", () => {
  showToast("Checkout is a demo — connect a payment provider to start taking orders.");
});
document.querySelectorAll(".seller-link").forEach((button) => {
  button.addEventListener("click", () => showToast("Seller sign-up is coming soon."));
});
document.querySelector("#show-more").addEventListener("click", () => {
  showToast("More independent shops are on their way.");
});

renderProducts();
renderCart();
