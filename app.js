/* =========================================
   1. PRODUCTS DATA
   Naya product add karna ho to yahan ek aur object daal dein.
   ========================================= */
const products = [
  { id: 1, name: "The Sculpted Blazer",  category: "Fashion",     price: 18500, tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85",
    desc: "A refined silhouette for every occasion." },// id 1 (Blazer) aur id 7 (Dress)
    sizes: ["S", "M", "L", "XL"],
  { id: 2, name: "Everyday Luxe Tote",   category: "Accessories", price: 12500, tag: "NEW",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
    desc: "Your everyday essential, beautifully made." },
  { id: 3, name: "The Glow Ritual Set",  category: "Beauty",      price: 8900,  tag: "AURELIA PICK",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85",
    desc: "A little ritual for your natural glow." },
  { id: 4, name: "Sun Glasses",    category: "Fashion",     price: 5000, tag: "",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85",
    desc: "Stylish Round Metal Sunglasses." },
  { id: 5, name: "Golden Hour Hoops",    category: "Accessories", price: 6500,  tag: "",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85",
    desc: "The finishing touch you'll reach for." },
  { id: 6, name: "Velvet Matte Lip",     category: "Beauty",      price: 4200,  tag: "NEW",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=85",
    desc: "A rich, comfortable statement colour." },
   // id 6 (Lip)
   colors: ["Rose", "Nude", "Berry"],
  { id: 7, name: "The Weekend Dress",    category: "Fashion",     price: 16900, tag: "",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85",
    desc: "An effortless piece for slow days." },
  { id: 8, name: "Rose Edit Fragrance",  category: "Beauty",      price: 11200, tag: "LIMITED",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=85",
    desc: "A soft, warm signature scent." },
  { id: 9, name: "Laptop Bag",  category: "Backpack",      price: 2500, tag: "LIMITED",
   image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",
    desc: "Durable everyday casual backpack bag." },
  { id: 10, name: "Foundation",  category: "Makeup",      price: 5000, tag: "LIMITED",
   image: "https://images.unsplash.com/photo-1627885793933-584e53987c14?auto=format&fit=crop&w=800&q=85",
    desc: "Flawless White Black Liquid Foundation." },
];

/* =========================================
   2. HELPERS (price format + cart storage)
   ========================================= */

// 18500 -> "PKR 18,500"
const money = n => "PKR " + Number(n).toLocaleString("en-PK");

// Cart browser ke localStorage se parhna
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("aureliaCart") || "[]");
  } catch (e) {
    return [];   // agar data kharab ho to khali cart
  }
}

// Cart save karna aur header ka count update karna
function saveCart(cart) {
  localStorage.setItem("aureliaCart", JSON.stringify(cart));
  updateCount();
}

// Wishlist
function getWish() {
  try { return JSON.parse(localStorage.getItem("aureliaWish") || "[]"); }
  catch (e) { return []; }
}

function toggleWish(id) {
  const w = getWish();
  const i = w.indexOf(id);
  if (i > -1) w.splice(i, 1); else w.push(id);
  localStorage.setItem("aureliaWish", JSON.stringify(w));
}

// Header mein "Bag 3" wala number
function updateCount() {
  const total = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = total);
}

function showToast(text) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = text;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
}

/* =========================================
   3. ADD TO BAG
   ========================================= */
function addToCart(id, opt) {
  if (products.find(x => x.id === id)?.soldOut) return showToast("Sorry, this item is sold out");
  if (opt === undefined) {
    const p = products.find(x => x.id === id);
    if (p.sizes || p.colors) return openQuickView(id); // pehle option chunein
    opt = "";
  }
  const cart = getCart();
  const item = cart.find(x => x.id === id && (x.opt || "") === opt);

  if (item) item.qty++;
  else cart.push({ id, qty: 1, opt });
  showToast("Added to your bag ✓");
  saveCart(cart);

  // Button par thori der "ADDED ✓" dikhana
  const btn = document.querySelector(`[data-add="${id}"]`);
  if (btn) {
    const oldText = btn.textContent;
    btn.textContent = "ADDED ✓";
    setTimeout(() => btn.textContent = oldText, 1000);
  }
}

function openQuickView(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  let m = document.getElementById("qv");
  if (!m) {
    m = document.createElement("div");
    m.id = "qv";
    m.className = "qv";
    document.body.appendChild(m);
    m.addEventListener("click", e => {
      if (e.target === m || e.target.classList.contains("qv-close")) m.classList.remove("show");
    });
  }
  m.innerHTML = `
    <div class="qv-box">
      <button class="qv-close" aria-label="Close">×</button>
      <img src="${p.image}" alt="${p.name}">
      <div class="qv-info">
        <p class="eyebrow">${p.category.toUpperCase()}</p>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-price" style="font-size:16px;margin-bottom:22px">${money(p.price)}</div>
        ${[p.sizes, p.colors].filter(Boolean).map(list =>
        `<select class="qv-option">${list.map(v => `<option>${v}</option>`).join("")}</select>`
        ).join("")}
        <button class="btn btn-dark" id="qvAdd">ADD TO BAG +</button>
      </div>
    </div>`;
  m.classList.add("show");
   document.getElementById("qvAdd").onclick = () => {
    const opt = [...m.querySelectorAll(".qv-option")].map(s => s.value).join(", ");
    m.classList.remove("show");
    addToCart(p.id, opt);
  };
}
/* =========================================
   4. PRODUCT CARDS BANANA
   ========================================= */

// Ek product ka HTML card
function card(p) {
  return `
    <article class="product-card">
      <div class="product-image">
   <button class="wish-btn ${getWish().includes(p.id) ? "active" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">${getWish().includes(p.id) ? "♥" : "♡"}</button>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.soldOut ? `<span class="product-tag">SOLD OUT</span>`
          : p.oldPrice ? `<span class="product-tag">SALE</span>`
          : p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
         <div class="product-price">${p.oldPrice ? `<s>${money(p.oldPrice)}</s> ` : ""}${money(p.price)}</div>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.category} · ${p.desc}</p>
        <div class="product-price">${money(p.price)}</div>
      </div>
    </article>`;
}

// Products ki list ko kisi element (id) mein dikhana
// Products ki list ko kisi element (id) mein dikhana
function renderProducts(targetId, list) {
  const el = document.getElementById(targetId);
  if (!el) return;

  el.innerHTML = list.length
    ? list.map(card).join("")
    : '<p class="muted">No pieces found. Try another search.</p>';

  el.querySelectorAll(".product-card").forEach((c, i) => {
    [c.querySelector("img"), c.querySelector("h3")].forEach(x =>
      x.addEventListener("click", () => openQuickView(list[i].id))
    );
  });

  el.querySelectorAll("[data-add]").forEach(btn =>
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.add)))
  );

  el.querySelectorAll("[data-wish]").forEach(b =>
    b.addEventListener("click", () => {
      const id = Number(b.dataset.wish);
      toggleWish(id);
      const on = getWish().includes(id);
      b.classList.toggle("active", on);
      b.textContent = on ? "♥" : "♡";
    })
  );
}
/* =========================================
   5. SHOP PAGE: filter, sort, search
   ========================================= */
function initShop() {
  const category = document.getElementById("categoryFilter");
  const sort     = document.getElementById("sortFilter");
  const search   = document.getElementById("productSearch");
  if (!category) return;   // shop page nahi hai

  // URL se values lena: shop.html?category=Beauty  ya  shop.html?q=lip
  const params = new URLSearchParams(location.search);
  const onlyWish = params.get("wishlist") === "1";
  if (params.get("category")) category.value = params.get("category");
  if (params.get("q")) search.value = params.get("q");

  function apply() {
    const text = search.value.toLowerCase();

    const list = products.filter(p =>
      (!onlyWish || getWish().includes(p.id)) &&
      (category.value === "All" || p.category === category.value) &&
      `${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(text)
    );

    if (sort.value === "low")  list.sort((a, b) => a.price - b.price);
    if (sort.value === "high") list.sort((a, b) => b.price - a.price);

    document.getElementById("productCount").textContent = `${list.length} PIECES TO LOVE`;
    renderProducts("shopProducts", list);
  }

  [category, sort, search].forEach(el => el.addEventListener("input", apply));

  document.getElementById("clearFilters").addEventListener("click", () => {
    category.value = "All";
    sort.value = "featured";
    search.value = "";
    apply();
  });

  apply();
}

/* =========================================
   6. CART PAGE
   ========================================= */
function renderCart() {
  const el = document.getElementById("cartContents");
  if (!el) return;   // cart page nahi hai

  const cart = getCart();

  // Khali bag
  if (!cart.length) {
    el.innerHTML = `
      <div class="empty-cart">
        <h2>Your bag is waiting.</h2>
        <p>There is something lovely with your name on it.</p>
        <a class="btn btn-dark" href="shop.html">DISCOVER THE EDIT ↗</a>
      </div>`;
    return;
  }

  let total = 0;

  const rows = cart.map(row => {
    const p = products.find(x => x.id === row.id);
    if (!p) return "";
    total += p.price * row.qty;

    return `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <h3>${p.name}</h3>
          <p>${money(p.price)} · ${p.category}</p>
          <button class="remove-item" data-remove="${p.id}">Remove</button>
        </div>
        <div class="qty-controls">
          <button data-minus="${p.id}" aria-label="Decrease quantity">−</button>
          <span>${row.qty}</span>
          <button data-plus="${p.id}" aria-label="Increase quantity">+</button>
        </div>
        <strong class="line-total">${money(p.price * row.qty)}</strong>
      </div>`;
  }).join("");

   const left = 15000 - total;
const shipMsg = left > 0
  ? `Add ${money(left)} more for free shipping`
  : "You've unlocked free shipping ✦";
   
  const summary = `
    <div class="cart-summary">
      <p>Subtotal</p>
      <h3>${money(total)}</h3>
      <p class="cart-note">${shipMsg}</p>
      <p class="cart-note">Shipping and taxes calculated at checkout.</p>
      <button class="btn btn-dark" id="checkoutBtn">PROCEED TO CHECKOUT ↗</button>
      <p class="cart-note" id="checkoutMsg"></p>
    </div>`;

  el.innerHTML = rows + summary;

   // Buttons ke clicks
  el.querySelectorAll("[data-plus]").forEach(b => b.onclick = () => changeQty(+b.dataset.plus, 1));
  el.querySelectorAll("[data-minus]").forEach(b => b.onclick = () => changeQty(+b.dataset.minus, -1));
  el.querySelectorAll("[data-remove]").forEach(b => b.onclick = () => {
    saveCart(getCart().filter(x => x.id !== +b.dataset.remove));
    renderCart();
  });

  document.getElementById("checkoutBtn").onclick = e => {
    e.target.style.display = "none";
    e.target.insertAdjacentHTML("afterend", `
      <form id="orderForm" class="order-form">
        <input name="customer" placeholder="Full Name" required>
        <input name="phone" type="tel" placeholder="Phone (03XXXXXXXXX)" pattern="03[0-9]{9}" required>
        <textarea name="address" placeholder="Address" rows="3" required></textarea>
        <input name="city" placeholder="City" required>
        <button class="btn btn-dark" type="submit">ORDER ON WHATSAPP ↗</button>
      </form>`);

    document.getElementById("orderForm").onsubmit = ev => {
      ev.preventDefault();
      const d = new FormData(ev.target);
      const lines = cart.map(r => {
        const p = products.find(x => x.id === r.id);
        return p ? `• ${p.name} x${r.qty} = ${money(p.price * r.qty)}` : "";
      }).join("\n");

      const msg = `Hi Aurelia, I want to order:\n${lines}\n\nTotal: ${money(total)}\n\nName: ${d.get("customer")}\nPhone: ${d.get("phone")}\nAddress: ${d.get("address")}\nCity: ${d.get("city")}`;
      window.open("https://wa.me/923341851097?text=" + encodeURIComponent(msg), "_blank");
    };
  };
// Quantity + ya − karna (0 ho jaye to item hat jata hai)
function changeQty(id, change) {
  const cart = getCart();
  const item = cart.find(x => x.id === id);
  if (item) item.qty += change;
  saveCart(cart.filter(x => x.qty > 0));
  renderCart();
}
/* =========================================
   7. HEADER: mobile menu & search
   ========================================= */
document.querySelectorAll(".menu-toggle").forEach(btn =>
  btn.addEventListener("click", () => document.querySelector(".nav")?.classList.toggle("open"))
);

document.querySelectorAll(".search-toggle").forEach(btn =>
  btn.addEventListener("click", () => document.querySelector(".search-panel")?.classList.toggle("show"))
);

document.getElementById("searchGo")?.addEventListener("click", () => {
  const q = document.getElementById("siteSearch").value;
  location.href = "shop.html?q=" + encodeURIComponent(q);
});

document.getElementById("siteSearch")?.addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("searchGo").click();
});

/* =========================================
   8. FORMS (sirf demo message, data kahin nahi jata)
   ========================================= */
document.getElementById("newsletterForm")?.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("newsletterMsg").textContent = "You're on the list. Thanks for being here!";
  e.target.reset();
});

const toTop = document.getElementById("toTop");
if (toTop) {
  window.addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 600));
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

  // Sirf asli customers ke reviews yahan likhein
const reviews = [
  // { name: "Customer ka naam", stars: 5, text: "Un ka review" },
];

function renderReviews() {
  const el = document.getElementById("reviews");
  if (!el || !reviews.length) return;   // review na ho to kuch na dikhe

  el.innerHTML = `
    <h2>What our customers say</h2>
    <div class="review-grid">
      ${reviews.map(r => `
        <div class="review">
          <div class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
          <p>${r.text}</p>
          <strong>${r.name}</strong>
        </div>`).join("")}
    </div>`;
}

renderReviews(); 
/*====== document.getElementById("contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("contactMsg").textContent =
    "Thank you! Your message has been prepared. Connect a backend/email service to receive submissions.";
  e.target.reset();
});========*/

/* =========================================
   9. PAGE LOAD PAR SAB CHALANA
   ========================================= */
renderProducts("featuredProducts", products.slice(0, 4));  // homepage ke 4 products
initShop();
renderCart();
updateCount();

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section, .feature-banner, .trust, .values, .story-layout").forEach(el => {
  el.classList.add("fade");
  io.observe(el);
});

oldPrice: 21000,   // sale: price se zyada honi chahiye
soldOut: true,     // stock khatam
