/* =========================================
   1. PRODUCTS DATA
   Sale:     oldPrice: 21000,   (product ke andar)
   Sold out: soldOut: true,     (product ke andar)
   ========================================= */
const unsplash = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=85`;

const products = [
  { id: 1, name: "The Sculpted Blazer", category: "Fashion", price: 18500, tag: "BESTSELLER", sizes: ["S", "M", "L", "XL"],
    image: unsplash("1591047139829-d91aecb6caea"), desc: "A refined silhouette for every occasion." },
  { id: 2, name: "Everyday Luxe Tote", category: "Accessories", price: 12500, tag: "NEW",
    image: unsplash("1584917865442-de89df76afd3"), desc: "Your everyday essential, beautifully made." },
  { id: 3, name: "The Glow Ritual Set", category: "Beauty", price: 8900, tag: "AURELIA PICK",
    image: unsplash("1608248543803-ba4f8c70ae0b"), desc: "A little ritual for your natural glow." },
  { id: 4, name: "Sun Glasses", category: "Fashion", price: 5000, tag: "",
    image: unsplash("1511499767150-a48a237f0083"), desc: "Stylish Round Metal Sunglasses." },
  { id: 5, name: "Golden Hour Hoops", category: "Accessories", price: 6500, tag: "",
    image: unsplash("1535632066927-ab7c9ab60908"), desc: "The finishing touch you'll reach for." },
  { id: 6, name: "Velvet Matte Lip", category: "Beauty", price: 4200, tag: "NEW", colors: ["Rose", "Nude", "Berry"],
    image: unsplash("1586495777744-4413f21062fa"), desc: "A rich, comfortable statement colour." },
  { id: 7, name: "The Weekend Dress", category: "Fashion", price: 16900, tag: "", sizes: ["S", "M", "L", "XL"],
    image: unsplash("1539008835657-9e8e9680c956"), desc: "An effortless piece for slow days." },
  { id: 8, name: "Rose Edit Fragrance", category: "Beauty", price: 11200, tag: "LIMITED",
    image: unsplash("1594035910387-fea47794261f"), desc: "A soft, warm signature scent." },
  { id: 9, name: "Laptop Bag", category: "Backpack", price: 2500, tag: "LIMITED",
    image: unsplash("1553062407-98eeb64c6a62"), desc: "Durable everyday casual backpack bag." },
  { id: 10, name: "Foundation", category: "Makeup", price: 5000, tag: "LIMITED",
    image: unsplash("1627885793933-584e53987c14"), desc: "Flawless White Black Liquid Foundation." },
];

/* 2. HELPERS */
const money = n => "PKR " + Number(n).toLocaleString("en-PK");

function readList(key) {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); }
  catch (e) { return []; }
}
const getCart = () => readList("aureliaCart");
const getWish = () => readList("aureliaWish");

function saveCart(cart) {
  localStorage.setItem("aureliaCart", JSON.stringify(cart));
  updateCount();
}

function toggleWish(id) {
  const w = getWish();
  const i = w.indexOf(id);
  if (i > -1) w.splice(i, 1); else w.push(id);
  localStorage.setItem("aureliaWish", JSON.stringify(w));
}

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

/* 3. ADD TO BAG + QUICK VIEW */
function addToCart(id, opt) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  if (p.soldOut) return showToast("Sorry, this item is sold out");
  if (opt === undefined) {
    if (p.sizes || p.colors) return openQuickView(id); // pehle option chunein
    opt = "";
  }
  const cart = getCart();
  const item = cart.find(x => x.id === id && (x.opt || "") === opt);
  if (item) item.qty++;
  else cart.push({ id, qty: 1, opt });
  saveCart(cart);
  showToast("Added to your bag ✓");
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

/* 4. PRODUCT CARDS */
const heart = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.500C21 14.5 12 20 12 20z"/></svg>';
function card(p) {
  const wished = getWish().includes(p.id);
  const tag = p.soldOut ? "SOLD OUT" : p.oldPrice ? "SALE" : p.tag;
  const heart = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 14.5 12 20 12 20z"/></svg>';
  return `
    <article class="product-card">
      <div class="product-image">
        <button class="wish-btn ${wished ? "active" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">${heart}</button>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${tag ? `<span class="product-tag">${tag}</span>` : ""}
        <button class="quick-add" data-add="${p.id}" ${p.soldOut ? "disabled" : ""}>${p.soldOut ? "SOLD OUT" : "ADD TO BAG +"}</button>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.category} · ${p.desc}</p>
        <div class="product-price">${p.oldPrice ? `<s>${money(p.oldPrice)}</s> ` : ""}${money(p.price)}</div>
      </div>
    </article>`;
}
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
    })
  );
}

/* 5. SHOP PAGE */
function initShop() {
  const category = document.getElementById("categoryFilter");
  const sort = document.getElementById("sortFilter");
  const search = document.getElementById("productSearch");
  if (!category) return;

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
    if (sort.value === "low") list.sort((a, b) => a.price - b.price);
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

/* 6. CART PAGE */
function renderCart() {
  const el = document.getElementById("cartContents");
  if (!el) return;

  const cart = getCart();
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
  const lines = [];
  const rows = cart.map((row, i) => {
    const p = products.find(x => x.id === row.id);
    if (!p) return "";
    total += p.price * row.qty;
    lines.push(`• ${p.name}${row.opt ? ` (${row.opt})` : ""} x${row.qty} = ${money(p.price * row.qty)}`);
    return `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <h3>${p.name}</h3>
          <p>${money(p.price)} · ${p.category} ${row.opt || ""}</p>
          <button class="remove-item" data-remove="${i}">Remove</button>
        </div>
        <div class="qty-controls">
          <button data-minus="${i}" aria-label="Decrease quantity">−</button>
          <span>${row.qty}</span>
          <button data-plus="${i}" aria-label="Increase quantity">+</button>
        </div>
        <strong class="line-total">${money(p.price * row.qty)}</strong>
      </div>`;
  }).join("");

  const left = 15000 - total;
  el.innerHTML = rows + `
    <div class="cart-summary">
      <p>Subtotal</p>
      <h3>${money(total)}</h3>
      <p class="cart-note">${left > 0 ? `Add ${money(left)} more for free shipping` : "You've unlocked free shipping ✦"}</p>
      <p class="cart-note">Shipping and taxes calculated at checkout.</p>
      <button class="btn btn-dark" id="checkoutBtn">PROCEED TO CHECKOUT ↗</button>
    </div>`;

  el.querySelectorAll("[data-plus]").forEach(b => b.onclick = () => changeQty(+b.dataset.plus, 1));
  el.querySelectorAll("[data-minus]").forEach(b => b.onclick = () => changeQty(+b.dataset.minus, -1));
  el.querySelectorAll("[data-remove]").forEach(b => b.onclick = () => {
    saveCart(getCart().filter((x, i) => i !== +b.dataset.remove));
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
      const msg = `Hi Aurelia, I want to order:\n${lines.join("\n")}\n\nTotal: ${money(total)}\n\nName: ${d.get("customer")}\nPhone: ${d.get("phone")}\nAddress: ${d.get("address")}\nCity: ${d.get("city")}`;
      window.open("https://wa.me/923341851097?text=" + encodeURIComponent(msg), "_blank");
    };
  };
}

function changeQty(index, change) {
  const cart = getCart();
  if (cart[index]) cart[index].qty += change;
  saveCart(cart.filter(x => x.qty > 0));
  renderCart();
}

/* 7. HEADER */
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

/* 8. NEWSLETTER, BACK TO TOP, REVIEWS */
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
  if (!el || !reviews.length) return;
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

/* 9. PAGE LOAD */
renderProducts("featuredProducts", products.slice(0, 4));
initShop();
renderCart();
updateCount();
renderReviews();

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section, .feature-banner, .trust, .values, .story-layout").forEach(el => {
  el.classList.add("fade");
  io.observe(el);
});


// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        navigation.classList.toggle("active");
    });
}

// Search panel
const searchToggle = document.getElementById("searchToggle");
const searchPanel = document.querySelector(".search-panel");

if (searchToggle && searchPanel) {
    searchToggle.addEventListener("click", () => {
        searchPanel.classList.toggle("show");
    });
}

// Fashion page
renderProducts("fashionProducts", products.filter(p => p.category === "Fashion"));

/* ===== ANIMATIONS ===== */
(function () {
  const selector = ".trust > div, .section-heading, .category-card, .feature-banner > *, .product-card, .nl-wrap > *, .au-cols > *";

  const seen = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      const el = e.target;
      seen.unobserve(el);
      el.style.animationDelay = i * 0.1 + "s";
      el.classList.add("ax-in");
      el.addEventListener("animationend", function done(ev) {
        if (ev.target !== el) return;
        el.classList.remove("ax", "ax-in");
        el.style.animationDelay = "";
        el.removeEventListener("animationend", done);
      });
    });
  });

  function prepare(root) {
    root.querySelectorAll(selector).forEach(el => {
      el.classList.add("ax");
      seen.observe(el);
    });
  }
  prepare(document);

  // Shop page par filter badalne se naye cards par bhi animation
  document.querySelectorAll(".product-grid, #shopProducts").forEach(grid =>
    new MutationObserver(() => prepare(grid)).observe(grid, { childList: true })
  );

  // Header par shadow
  const header = document.querySelector(".site-header");
  if (header) window.addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 20));

  // Bag ka number uchhle
  document.querySelectorAll(".cart-count").forEach(count =>
    new MutationObserver(() => {
      count.classList.remove("bump");
      void count.offsetWidth;
      count.classList.add("bump");
    }).observe(count, { childList: true })
  );

  // Search icon se search panel khule
  document.querySelector(".header-actions > svg")?.addEventListener("click", () =>
    document.querySelector(".search-panel")?.classList.toggle("show")
  );
})();
