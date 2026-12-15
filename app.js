const categories = [
  { name: "Home & living", short: "Home", icon: "⌂", tone: "sage" },
  { name: "Fashion", short: "Fashion", icon: "◈", tone: "rose" },
  { name: "Electronics", short: "Electronics", icon: "⌁", tone: "blue" },
  { name: "Beauty & wellness", short: "Beauty", icon: "✿", tone: "peach" },
  { name: "Sports & outdoors", short: "Outdoors", icon: "↟", tone: "green" },
  { name: "Kids & baby", short: "Kids", icon: "☼", tone: "yellow" },
  { name: "Books & media", short: "Books", icon: "▤", tone: "lavender" },
  { name: "Food & drink", short: "Food", icon: "◉", tone: "orange" },
  { name: "Jewelry", short: "Jewelry", icon: "◇", tone: "pink" },
  { name: "Art & collectibles", short: "Art", icon: "✳", tone: "blue" },
  { name: "Pets", short: "Pets", icon: "♡", tone: "peach" },
  { name: "Handmade & vintage", short: "Handmade", icon: "✧", tone: "sage" },
];

const products = [
  { id: "stoneware-mug", name: "Sunday stoneware mug", shop: "Morrow Studio", category: "Home & living", price: 32, rating: 4.9, reviews: 28, badge: "Bestseller", handmade: true, image: "assets/stoneware-mug.svg", alt: "Handmade ceramic mug on a light table", description: "A favorite for slow mornings. Wheel-thrown stoneware with a soft, tactile glaze; each piece has its own little character.", location: "Portland, Oregon" },
  { id: "everyday-tote", name: "Everyday market tote", shop: "Field Notes Supply", category: "Fashion", price: 38, rating: 4.8, reviews: 16, badge: "Just in", image: "assets/everyday-tote.svg", alt: "Natural canvas tote bag", description: "A sturdy, everyday carry-all cut from natural cotton canvas, with plenty of room for market runs and little adventures.", location: "Brooklyn, New York" },
  { id: "portable-speaker", name: "Mini wireless speaker", shop: "Good Form Audio", category: "Electronics", price: 64, rating: 4.9, reviews: 42, badge: "Bestseller", image: "assets/portable-speaker.svg", alt: "Compact wireless speaker", description: "Pocket-sized sound with a warm finish and an easy-to-carry shape. Pair it with your phone and take your playlist anywhere.", location: "Austin, Texas" },
  { id: "linen-throw", name: "Soft-knit linen throw", shop: "Common Thread", category: "Home & living", price: 88, rating: 5.0, reviews: 12, badge: "", image: "assets/linen-throw.svg", alt: "Textured throw blanket in a warm living room", description: "An airy, naturally textured layer for a sofa, a reading chair, or a cool evening outside.", location: "Hudson Valley, New York" },
  { id: "field-bottle", name: "Field day water bottle", shop: "Outside Together", category: "Sports & outdoors", price: 29, rating: 4.7, reviews: 31, badge: "Bestseller", image: "assets/field-bottle.svg", alt: "Reusable water bottle", description: "A reusable companion for the long way home. The double-wall design keeps drinks cold while you explore.", location: "Boulder, Colorado" },
  { id: "sunny-print", name: "A little sunshine print", shop: "June House Press", category: "Art & collectibles", price: 24, rating: 4.9, reviews: 21, badge: "Just in", image: "assets/sunny-print.svg", alt: "Colorful abstract art print", description: "A small-batch art print to bring a brighter note to your wall. Printed on archival, responsibly sourced paper.", location: "Chicago, Illinois" },
  { id: "leather-wallet", name: "Everyday leather wallet", shop: "Oak & Hide", category: "Fashion", price: 48, rating: 4.8, reviews: 19, badge: "", image: "assets/leather-wallet.svg", alt: "Leather wallet crafted by an independent maker", description: "A slim, thoughtfully stitched wallet made to soften and develop character with everyday use.", location: "Nashville, Tennessee" },
  { id: "plant-pot", name: "Little green ceramic pot", shop: "Morrow Studio", category: "Home & living", price: 42, rating: 4.9, reviews: 14, badge: "Handmade", handmade: true, image: "assets/plant-pot.svg", alt: "Small houseplant in a ceramic pot", description: "A handmade ceramic home for a favorite little plant. Includes a drainage hole and a matching saucer.", location: "Portland, Oregon" },
  { id: "glow-balm", name: "Everyday glow balm", shop: "Soft Ritual", category: "Beauty & wellness", price: 26, rating: 4.8, reviews: 37, badge: "Just in", image: "assets/beauty-balm.svg", alt: "Natural skincare balm in a glass jar", description: "A simple, fragrance-light balm for dry hands and little patches that need extra care. Made in small batches.", location: "Santa Fe, New Mexico" },
  { id: "botanical-soap", name: "Garden-side soap trio", shop: "Soft Ritual", category: "Beauty & wellness", price: 22, rating: 4.9, reviews: 24, badge: "Handmade", handmade: true, image: "assets/beauty-balm.svg", alt: "Small-batch botanical bath and body care", description: "Three gentle plant-oil soaps, poured and cut by hand. A lovely little reset for the sink or shower.", location: "Santa Fe, New Mexico" },
  { id: "trail-sneakers", name: "Weekend trail runners", shop: "Outside Together", category: "Sports & outdoors", price: 96, rating: 4.8, reviews: 17, badge: "Just in", image: "assets/trail-shoes.svg", alt: "Lightweight trail running shoes", description: "A lightweight, grippy pair for forest paths and neighborhood loops. Built for everyday miles, not just race day.", location: "Boulder, Colorado" },
  { id: "camp-mug", name: "Enamel camp cup", shop: "Juniper Works", category: "Sports & outdoors", price: 19, rating: 4.7, reviews: 52, badge: "Bestseller", image: "assets/stoneware-mug.svg", alt: "A reusable cup for camping and everyday use", description: "A durable, easy-to-pack cup that belongs by the campfire just as much as it does on your kitchen shelf.", location: "Bend, Oregon" },
  { id: "wooden-rainbow", name: "Stacking rainbow set", shop: "Small Wonder Co.", category: "Kids & baby", price: 36, rating: 5.0, reviews: 18, badge: "Handmade", handmade: true, image: "assets/kids-rainbow.svg", alt: "Colorful wooden stacking toy", description: "A cheerful wooden stacking set for open-ended play. Smoothly sanded and finished with child-safe colors.", location: "Madison, Wisconsin" },
  { id: "soft-rattle", name: "Little cloud rattle", shop: "Small Wonder Co.", category: "Kids & baby", price: 18, rating: 4.9, reviews: 33, badge: "Just in", image: "assets/kids-rainbow.svg", alt: "Soft handmade baby toy", description: "A soft, lightweight first rattle stitched from gentle cotton fabric. Made in a tiny studio with lots of care.", location: "Madison, Wisconsin" },
  { id: "slow-living-book", name: "The art of a slower day", shop: "Paper Trail Books", category: "Books & media", price: 28, rating: 4.8, reviews: 11, badge: "Bestseller", image: "assets/book-cover.svg", alt: "A thoughtfully designed hardcover book", description: "A beautifully illustrated collection of small rituals and creative prompts for making room in a busy day.", location: "Seattle, Washington" },
  { id: "field-journal", name: "Pocket field journal", shop: "Paper Trail Books", category: "Books & media", price: 16, rating: 4.9, reviews: 26, badge: "Just in", image: "assets/book-cover.svg", alt: "Pocket-sized notebook for writing and drawing", description: "A pocket-sized, lay-flat notebook for lists, sketches, plans, and the ideas that show up on the way.", location: "Seattle, Washington" },
  { id: "honey-duo", name: "Wildflower honey duo", shop: "Golden Hour Pantry", category: "Food & drink", price: 25, rating: 5.0, reviews: 22, badge: "Bestseller", image: "assets/pantry-honey.svg", alt: "Small-batch honey jars", description: "Two small-batch honeys with floral notes from local hives. Lovely in tea, on toast, or straight from a spoon.", location: "Asheville, North Carolina" },
  { id: "chai-concentrate", name: "Cozy chai concentrate", shop: "Golden Hour Pantry", category: "Food & drink", price: 18, rating: 4.8, reviews: 30, badge: "Just in", image: "assets/pantry-honey.svg", alt: "Small-batch pantry goods", description: "A warming, small-batch chai blend with real spices. Pour over milk or your favorite alternative for an easy cup.", location: "Asheville, North Carolina" },
  { id: "tiny-hoops", name: "Everyday gold hoops", shop: "Tiny Orbit", category: "Jewelry", price: 44, rating: 4.9, reviews: 45, badge: "Bestseller", image: "assets/jewelry-hoops.svg", alt: "Minimal gold hoop earrings", description: "Lightweight hoops with an easy everyday shape. Designed by an independent jeweler and made to be worn on repeat.", location: "Los Angeles, California" },
  { id: "river-stone-necklace", name: "River stone necklace", shop: "Tiny Orbit", category: "Jewelry", price: 58, rating: 4.8, reviews: 13, badge: "Handmade", handmade: true, image: "assets/jewelry-hoops.svg", alt: "Handmade pendant necklace", description: "A small, hand-finished pendant inspired by the colors and shapes of found river stones.", location: "Los Angeles, California" },
  { id: "sunny-print-small", name: "Sunroom mini print", shop: "June House Press", category: "Art & collectibles", price: 18, rating: 4.8, reviews: 15, badge: "Under $50", image: "assets/sunny-print.svg", alt: "Small colorful art print", description: "A little color for a bookshelf, gallery wall, or desk. Printed in a limited run by an independent artist.", location: "Chicago, Illinois" },
  { id: "vintage-lamp", name: "Found-light table lamp", shop: "Second Sunday Finds", category: "Home & living", price: 112, rating: 4.9, reviews: 8, badge: "Vintage", handmade: true, image: "assets/vintage-lamp.svg", alt: "Vintage-inspired table lamp", description: "A one-of-a-kind vintage find, checked and carefully cleaned before it gets a new home. Light bulb not included.", location: "Philadelphia, Pennsylvania" },
  { id: "pet-bed", name: "Cloud nap pet cushion", shop: "Good Dog Goods", category: "Pets", price: 54, rating: 4.9, reviews: 29, badge: "Bestseller", image: "assets/pet-bed.svg", alt: "Comfortable cushion for a pet", description: "A soft, washable cushion for serious loungers. The neutral cover slips off for an easy refresh.", location: "Minneapolis, Minnesota" },
  { id: "walk-kit", name: "Neighborhood walk kit", shop: "Good Dog Goods", category: "Pets", price: 32, rating: 4.8, reviews: 20, badge: "Just in", image: "assets/pet-bed.svg", alt: "Pet walking accessories", description: "A handy set for the daily loop: a sturdy lead, treat pouch, and clip-on waste bag holder.", location: "Minneapolis, Minnesota" },
  { id: "hand-thrown-vase", name: "Sunday bud vase", shop: "Morrow Studio", category: "Handmade & vintage", price: 39, rating: 5.0, reviews: 17, badge: "Handmade", handmade: true, image: "assets/plant-pot.svg", alt: "Hand-thrown ceramic bud vase", description: "A hand-thrown bud vase with a softly uneven silhouette. Just right for one stem from the garden or the corner shop.", location: "Portland, Oregon" },
  { id: "woven-wall-hanging", name: "Woven wall hanging", shop: "Common Thread", category: "Handmade & vintage", price: 72, rating: 4.9, reviews: 9, badge: "Handmade", handmade: true, image: "assets/linen-throw.svg", alt: "Textural handmade woven wall hanging", description: "A one-off woven piece made slowly on a small loom with natural cotton and salvaged yarn.", location: "Hudson Valley, New York" },
  { id: "soft-scarf", name: "Cloud-soft cotton scarf", shop: "Field Notes Supply", category: "Fashion", price: 46, rating: 4.8, reviews: 23, badge: "Under $50", image: "assets/linen-throw.svg", alt: "Soft woven cotton scarf", description: "A lightweight layer in a lovely, easy-to-wear texture. Woven in small batches from breathable cotton.", location: "Brooklyn, New York" },
  { id: "desk-speaker", name: "Pocket radio speaker", shop: "Good Form Audio", category: "Electronics", price: 78, rating: 4.7, reviews: 19, badge: "Just in", image: "assets/portable-speaker.svg", alt: "Compact speaker for a desk or shelf", description: "A simple, portable speaker with tactile controls and an understated look for your desk or bedside.", location: "Austin, Texas" },
  { id: "daily-face-oil", name: "Daily botanical face oil", shop: "Soft Ritual", category: "Beauty & wellness", price: 34, rating: 4.9, reviews: 18, badge: "Under $50", image: "assets/beauty-balm.svg", alt: "Botanical personal care product", description: "A lightweight blend of plant oils made in small batches. A few drops go a long way in your evening routine.", location: "Santa Fe, New Mexico" },
  { id: "wooden-puzzle", name: "Little forest puzzle", shop: "Small Wonder Co.", category: "Kids & baby", price: 24, rating: 4.8, reviews: 14, badge: "Under $50", image: "assets/kids-rainbow.svg", alt: "Wooden puzzle for young children", description: "A chunky first puzzle inspired by forest friends. Easy for little hands to hold and made to last.", location: "Madison, Wisconsin" },
  { id: "reading-lamp-book", name: "Clip-on reading light", shop: "Paper Trail Books", category: "Books & media", price: 21, rating: 4.7, reviews: 31, badge: "Under $50", image: "assets/vintage-lamp.svg", alt: "Compact reading light for books", description: "A little warm light for late chapters and early mornings. Clips onto a book or shelf and packs easily.", location: "Seattle, Washington" },
  { id: "pantry-spice-set", name: "Sunday supper spice set", shop: "Golden Hour Pantry", category: "Food & drink", price: 30, rating: 4.9, reviews: 16, badge: "Just in", image: "assets/pantry-honey.svg", alt: "Small-batch cooking spice set", description: "Three small-batch spice blends for making weeknight suppers feel a little more special.", location: "Asheville, North Carolina" },
  { id: "silver-studs", name: "Little silver pebble studs", shop: "Tiny Orbit", category: "Jewelry", price: 36, rating: 4.9, reviews: 27, badge: "Under $50", image: "assets/jewelry-hoops.svg", alt: "Minimal handmade silver stud earrings", description: "Tiny, hand-finished sterling silver studs with a softly organic shape. Made for everyday wear.", location: "Los Angeles, California" },
  { id: "pet-bandana", name: "Sunday-best pet bandana", shop: "Good Dog Goods", category: "Pets", price: 17, rating: 4.8, reviews: 12, badge: "Under $50", image: "assets/everyday-tote.svg", alt: "Cotton bandana for a pet", description: "A washable cotton bandana for the four-legged member of the family. Available in an easy-tie shape.", location: "Minneapolis, Minnesota" },
];

const productPhotos = {
  "assets/stoneware-mug.svg": "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85",
  "assets/everyday-tote.svg": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
  "assets/portable-speaker.svg": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
  "assets/linen-throw.svg": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  "assets/field-bottle.svg": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85",
  "assets/sunny-print.svg": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85",
  "assets/leather-wallet.svg": "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
  "assets/plant-pot.svg": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85",
  "assets/beauty-balm.svg": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
  "assets/trail-shoes.svg": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
  "assets/kids-rainbow.svg": "https://images.unsplash.com/photo-1599623560574-39d485900c95?auto=format&fit=crop&w=900&q=85",
  "assets/book-cover.svg": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85",
  "assets/pantry-honey.svg": "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=900&q=85",
  "assets/jewelry-hoops.svg": "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
  "assets/vintage-lamp.svg": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
  "assets/pet-bed.svg": "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=900&q=85",
};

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
const shippingProgress = document.querySelector("#shipping-progress");
const toast = document.querySelector("#toast");
const productDialog = document.querySelector("#product-dialog");
const detailContent = document.querySelector("#detail-content");
const pageSize = 12;

let activeCategory = "All";
let activeFilter = "All";
let visibleLimit = pageSize;
let toastTimer;
let cart = loadMap("libcart-cart", products);
let favorites = new Set(loadList("libcart-favorites").filter((id) => products.some((product) => product.id === id)));

function loadList(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function loadMap(key, validProducts) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(saved)) return new Map();
    return new Map(saved
      .filter((entry) => validProducts.some((product) => product.id === entry.id))
      .map((entry) => [entry.id, Math.min(99, Math.max(1, Math.floor(Number(entry.quantity) || 1)))]));
  } catch {
    return new Map();
  }
}

function saveCart() {
  try {
    localStorage.setItem("libcart-cart", JSON.stringify([...cart].map(([id, quantity]) => ({ id, quantity }))));
  } catch {
    showToast("Your bag is available for this visit only.");
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("libcart-favorites", JSON.stringify([...favorites]));
  } catch {
    showToast("Favorites are available for this visit only.");
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
}

function getProductPhoto(product) {
  return productPhotos[product.image] || product.image;
}

function renderCategories() {
  const nav = document.querySelector("#category-nav");
  const categoryGrid = document.querySelector("#category-grid");
  const categoriesWithAll = [{ name: "All", short: "Discover" }, ...categories];
  nav.replaceChildren(...categoriesWithAll.map((category) => {
    const button = document.createElement("button");
    button.className = `category-link${category.name === activeCategory ? " active" : ""}`;
    button.type = "button";
    button.dataset.category = category.name;
    button.textContent = category.short;
    button.setAttribute("aria-pressed", String(category.name === activeCategory));
    return button;
  }));
  categoryGrid.replaceChildren(...categories.map((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-tile tone-${category.tone}`;
    button.dataset.category = category.name;
    button.innerHTML = `<span class="category-icon" aria-hidden="true">${category.icon}</span><span class="category-tile-label">${category.name}</span><span class="category-arrow" aria-hidden="true">↗</span>`;
    return button;
  }));
}

function getVisibleProducts() {
  const search = searchInput.value.trim().toLowerCase();
  let visible = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesFilter = activeFilter === "All"
      || (activeFilter === "Bestseller" && product.badge === "Bestseller")
      || (activeFilter === "Just in" && product.badge === "Just in")
      || (activeFilter === "Under $50" && product.price < 50)
      || (activeFilter === "Handmade" && (product.handmade || product.badge === "Handmade"));
    const matchesSearch = `${product.name} ${product.shop} ${product.category} ${product.description}`.toLowerCase().includes(search);
    return matchesCategory && matchesFilter && matchesSearch;
  });

  if (sortSelect.value === "price-low") visible = visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visible = visible.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "rating") visible = visible.sort((a, b) => b.rating - a.rating);
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  const shown = visible.slice(0, visibleLimit);
  productGrid.replaceChildren(...shown.map((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image-wrap">
        <button class="product-image-trigger" type="button" data-details="${product.id}" aria-label="View ${product.name} details">
          <img class="product-image" src="${getProductPhoto(product)}" data-fallback="${product.image}" alt="${product.alt}" loading="lazy" referrerpolicy="no-referrer" />
        </button>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="favorite-button" type="button" aria-label="${favorites.has(product.id) ? "Remove" : "Add"} ${product.name} ${favorites.has(product.id) ? "from" : "to"} favorites" aria-pressed="${favorites.has(product.id)}" data-favorite="${product.id}">${favorites.has(product.id) ? "♥" : "♡"}</button>
        <button class="add-button" type="button" aria-label="Add ${product.name} to bag" data-add="${product.id}">+</button>
      </div>
      <div class="product-meta">
        <p class="product-shop">${product.shop}</p>
        <div class="product-name-row"><button type="button" class="product-name" data-details="${product.id}">${product.name}</button><span class="product-price">${formatPrice(product.price)}</span></div>
        <div class="product-rating"><span>★</span> ${product.rating.toFixed(1)} <span class="review-count">(${product.reviews})</span></div>
      </div>`;
    return card;
  }));
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
  document.querySelector("#results-count").textContent = `${visible.length} thoughtful finds${activeCategory === "All" ? "" : ` in ${activeCategory}`}`;
  document.querySelector("#show-more").hidden = visible.length <= visibleLimit;
  document.querySelector("#browse-more").hidden = visible.length === 0;
}

function renderCart() {
  const entries = [...cart].map(([id, quantity]) => ({ product: products.find((product) => product.id === id), quantity })).filter((entry) => entry.product);
  const totalItems = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const shippingGoal = 75;

  cartCount.textContent = totalItems > 99 ? "99+" : String(totalItems);
  cartTitleCount.textContent = `(${totalItems})`;
  cartEmpty.hidden = totalItems > 0;
  cartItems.hidden = totalItems === 0;
  cartSummary.hidden = totalItems === 0;
  shippingProgress.hidden = totalItems === 0;
  if (totalItems) {
    const remaining = Math.max(0, shippingGoal - subtotal);
    document.querySelector("#shipping-message").textContent = remaining
      ? `You're ${formatPrice(remaining)} away from free shipping`
      : "You've unlocked free shipping!";
    document.querySelector("#shipping-fill").style.width = `${Math.min(100, (subtotal / shippingGoal) * 100)}%`;
  }
  cartItems.replaceChildren(...entries.map(({ product, quantity }) => {
    const item = document.createElement("article");
    item.className = "cart-item";
    item.innerHTML = `
      <img src="${getProductPhoto(product)}" data-fallback="${product.image}" alt="" loading="lazy" referrerpolicy="no-referrer" />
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
  }));
  cartSubtotal.textContent = formatPrice(subtotal);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  cart.set(id, Math.min(99, (cart.get(id) || 0) + 1));
  saveCart();
  renderCart();
  showToast(`${product.name} added to your bag.`);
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

function selectCategory(category) {
  activeCategory = categories.some((item) => item.name === category) ? category : "All";
  visibleLimit = pageSize;
  document.querySelectorAll(".category-link").forEach((button) => {
    const active = button.dataset.category === activeCategory;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
  document.querySelector("#discover").scrollIntoView({ behavior: "smooth", block: "start" });
}

function openDetails(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  detailContent.innerHTML = `
    <div class="detail-image-wrap"><img src="${getProductPhoto(product)}" data-fallback="${product.image}" alt="${product.alt}" referrerpolicy="no-referrer" /></div>
    <div class="detail-copy">
      <p class="eyebrow">${product.category}</p>
      <p class="detail-shop">From <strong>${product.shop}</strong> · ${product.location}</p>
      <h2 id="detail-name">${product.name}</h2>
      <p class="detail-rating"><span>★</span> ${product.rating.toFixed(1)} · ${product.reviews} reviews</p>
      <p class="detail-price">${formatPrice(product.price)}</p>
      <p class="detail-description">${product.description}</p>
      <p class="detail-shipping"><span aria-hidden="true">↗</span> Ships from ${product.location}. Seller dispatches in 2–3 business days.</p>
      <div class="detail-actions">
        <button class="dark-button detail-add" type="button" data-detail-add="${product.id}">Add to bag <span>↗</span></button>
        <button class="detail-favorite" type="button" data-detail-favorite="${product.id}" aria-pressed="${favorites.has(product.id)}">${favorites.has(product.id) ? "♥ Saved" : "♡ Save"}</button>
      </div>
    </div>`;
  productDialog.showModal();
}

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  visibleLimit = pageSize;
  renderProducts();
  document.querySelector("#discover").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", () => { visibleLimit = pageSize; renderProducts(); });
sortSelect.addEventListener("change", () => { visibleLimit = pageSize; renderProducts(); });

document.querySelector("#category-nav").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) selectCategory(button.dataset.category);
});
document.querySelector("#category-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) selectCategory(button.dataset.category);
});
document.querySelector("#all-categories").addEventListener("click", () => selectCategory("All"));

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    visibleLimit = pageSize;
    document.querySelectorAll(".filter-chip").forEach((item) => item.classList.toggle("selected", item === button));
    renderProducts();
  });
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");
  if (addButton) addToCart(addButton.dataset.add);
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    saveFavorites();
    renderProducts();
    showToast(favorites.has(id) ? "Saved to your favorites." : "Removed from your favorites.");
  }
  if (detailsButton) openDetails(detailsButton.dataset.details);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quantity]");
  if (!button) return;
  const id = button.dataset.quantity;
  const next = (cart.get(id) || 0) + Number(button.dataset.change);
  if (next <= 0) cart.delete(id);
  else cart.set(id, Math.min(99, next));
  saveCart();
  renderCart();
});

detailContent.addEventListener("click", (event) => {
  const add = event.target.closest("[data-detail-add]");
  const favorite = event.target.closest("[data-detail-favorite]");
  if (add) {
    addToCart(add.dataset.detailAdd);
    productDialog.close();
  }
  if (favorite) {
    const id = favorite.dataset.detailFavorite;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    saveFavorites();
    favorite.setAttribute("aria-pressed", String(favorites.has(id)));
    favorite.textContent = favorites.has(id) ? "♥ Saved" : "♡ Save";
    renderProducts();
  }
});

document.querySelector("#cart-open").addEventListener("click", () => setCartOpen(true));
document.querySelector("#cart-close").addEventListener("click", () => setCartOpen(false));
document.querySelector("#continue-shopping").addEventListener("click", () => setCartOpen(false));
cartBackdrop.addEventListener("click", () => setCartOpen(false));
document.querySelector("#detail-close").addEventListener("click", () => productDialog.close());
productDialog.addEventListener("click", (event) => {
  if (event.target === productDialog) productDialog.close();
});
document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.dataset.fallback || image.dataset.fallbackLoaded) return;
  image.dataset.fallbackLoaded = "true";
  image.src = image.dataset.fallback;
}, true);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartPanel.classList.contains("open")) setCartOpen(false);
});
document.querySelector("#checkout-button").addEventListener("click", () => {
  showToast("Demo checkout only — connect a payment provider to take orders.");
});
document.querySelectorAll(".seller-link").forEach((button) => {
  button.addEventListener("click", () => showToast("Seller sign-up is coming soon."));
});
document.querySelector("#show-more").addEventListener("click", () => {
  visibleLimit += pageSize;
  renderProducts();
});
document.querySelector("#current-year").textContent = new Date().getFullYear();

renderCategories();
renderProducts();
renderCart();
