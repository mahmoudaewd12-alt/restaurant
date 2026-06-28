/* ============================================================
   script.js — كنتاكي الذهبي | Golden Kentucky
   ============================================================ */

/* ============================================================
   🌐 مكان ربط Google Sheets API
   ------------------------------------------------------------
   الخطوات:
   1. افتح Google Sheet → File → Share → Publish to web → CSV
   2. أو استخدم Google Sheets API v4:
      https://sheets.googleapis.com/v4/spreadsheets/{SHEET_ID}/values/{RANGE}?key={API_KEY}
   3. ضع الرابط في المتغير GOOGLE_SHEET_URL أدناه
   ------------------------------------------------------------
   تنسيق الأعمدة في Google Sheet (بالترتيب):
   A: اسم_عربي | B: name_en | C: price | D: old_price
   E: has_discount (TRUE/FALSE) | F: ingredients_ar | G: ingredients_en
   H: image_url | I: category_ar | J: category_en | K: category_icon
   ============================================================ */

// ==============================
// 🔗 PASTE GOOGLE SHEET API HERE
// ==============================
const GOOGLE_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/gviz/tq?tqx=out:json";
// مثال بديل لـ CSV:
// "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv&gid=0"

// ==============================
// 📱 مكان تغيير رقم الواتساب
// ==============================
const WHATSAPP_NUMBER = "201002805132"; // رقم المطعم بدون + وبدون 00

// ==============================
// 🍗 اسم المطعم (للرسائل)
// ==============================
const RESTAURANT_NAME_AR = "كنتاكي الذهبي";
const RESTAURANT_NAME_EN = "Golden Kentucky";

// ==============================
// 🌍 إعدادات اللغة
// ==============================
let currentLang = "ar"; // القيمة الافتراضية: عربي

// ============================================================
// بيانات تجريبية — تُستبدل تلقائياً عند ربط Google Sheets
// ============================================================
const DEMO_PRODUCTS = [
  {
    name_ar: "كريسبي تشيكن كلاسيك",
    name_en: "Classic Crispy Chicken",
    price: 85,
    old_price: 110,
    has_discount: true,
    ingredients_ar: "دجاج مقرمش، توابل سرية، خس، طماطم، صلصة خاصة",
    ingredients_en: "Crispy chicken, secret spices, lettuce, tomato, special sauce",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&q=80",
    category_ar: "الأكلات الرئيسية",
    category_en: "Main Dishes",
    category_icon: "🍗"
  },
  {
    name_ar: "برجر الدجاج الملكي",
    name_en: "Royal Chicken Burger",
    price: 75,
    old_price: 95,
    has_discount: true,
    ingredients_ar: "فيليه دجاج، خبز بريوش، خيار مخلل، جبن شيدر، صلصة رانش",
    ingredients_en: "Chicken fillet, brioche bun, pickles, cheddar cheese, ranch sauce",
    image: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=500&q=80",
    category_ar: "البرجر",
    category_en: "Burgers",
    category_icon: "🍔"
  },
  {
    name_ar: "بوكس العيلة الكبير",
    name_en: "Family Big Box",
    price: 299,
    old_price: 0,
    has_discount: false,
    ingredients_ar: "8 قطع دجاج + 4 بطاطس كبيرة + 4 كول سلو + 4 عصير",
    ingredients_en: "8 chicken pieces + 4 large fries + 4 coleslaw + 4 drinks",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500&q=80",
    category_ar: "العروض والباكدجات",
    category_en: "Deals & Packages",
    category_icon: "📦"
  },
  {
    name_ar: "بطاطس كريسبي مقرمشة",
    name_en: "Crispy Fries",
    price: 30,
    old_price: 0,
    has_discount: false,
    ingredients_ar: "بطاطس طازجة مقلية بزيت نباتي مع توابل خاصة",
    ingredients_en: "Fresh potatoes fried in vegetable oil with special seasoning",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&q=80",
    category_ar: "المقبلات والإضافات",
    category_en: "Sides & Extras",
    category_icon: "🍟"
  },
  {
    name_ar: "تشيكن ستريبس",
    name_en: "Chicken Strips",
    price: 65,
    old_price: 80,
    has_discount: true,
    ingredients_ar: "شرائح دجاج فيليه مقرمشة مع صلصة بلو تشيز",
    ingredients_en: "Crispy fillet strips with blue cheese sauce",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80",
    category_ar: "الأكلات الرئيسية",
    category_en: "Main Dishes",
    category_icon: "🍗"
  },
  {
    name_ar: "ويلز البرجر الحار",
    name_en: "Spicy Chili Burger",
    price: 80,
    old_price: 0,
    has_discount: false,
    ingredients_ar: "برجر دجاج حار، فلفل حار، جبن هولندي، بصل مقلي",
    ingredients_en: "Spicy chicken burger, jalapeño, Dutch cheese, crispy onion",
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80",
    category_ar: "البرجر",
    category_en: "Burgers",
    category_icon: "🍔"
  },
  {
    name_ar: "عصير البرتقال الطازج",
    name_en: "Fresh Orange Juice",
    price: 25,
    old_price: 0,
    has_discount: false,
    ingredients_ar: "برتقال طازج معصور 100% بدون إضافات",
    ingredients_en: "100% fresh squeezed orange, no additives",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500&q=80",
    category_ar: "المشروبات",
    category_en: "Drinks",
    category_icon: "🥤"
  },
  {
    name_ar: "وجبة الأطفال المرحة",
    name_en: "Kids Happy Meal",
    price: 55,
    old_price: 70,
    has_discount: true,
    ingredients_ar: "2 قطعة دجاج + بطاطس صغيرة + عصير + لعبة مفاجأة",
    ingredients_en: "2 chicken pieces + small fries + juice + surprise toy",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
    category_ar: "العروض والباكدجات",
    category_en: "Deals & Packages",
    category_icon: "📦"
  }
];

// ============================================================
// متغيرات عامة
// ============================================================
let allProducts = [];
let cart = JSON.parse(localStorage.getItem("gk_cart") || "[]");

// ============================================================
// تحميل الصفحة
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavbar();
  initScrollReveal();
  loadProducts();
  updateCartBadge();
  renderCart();
});

// ============================================================
// LOADER
// ============================================================
function initLoader() {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hidden");
  }, 2200);
}

// ============================================================
// NAVBAR — تأثير عند التمرير
// ============================================================
function initNavbar() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
    // تفعيل الرابط النشط
    highlightActiveNavLink();
  });
}

function highlightActiveNavLink() {
  const sections = ["home", "categories", "products", "cart"];
  const links = document.querySelectorAll(".nav-links a");
  let current = "";
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  links.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
}

// ============================================================
// HAMBURGER MENU
// ============================================================
function toggleMenu() {
  const links = document.getElementById("navLinks");
  const burger = document.getElementById("hamburger");
  links.classList.toggle("open");
  burger.classList.toggle("active");
}

// ============================================================
// SCROLL REVEAL ANIMATION
// ============================================================
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// ============================================================
// تبديل اللغة
// ==============================
// مكان إضافة اللغات: أضف بيانات data-ar / data-en على العناصر في HTML
// ============================================================
function toggleLanguage() {
  currentLang = currentLang === "ar" ? "en" : "ar";
  const isEn = currentLang === "en";

  document.documentElement.setAttribute("lang", currentLang);
  document.documentElement.setAttribute("dir", isEn ? "ltr" : "rtl");
  document.body.classList.toggle("en", isEn);

  // تحديث نص زر اللغة
  document.getElementById("langLabel").textContent = isEn ? "AR" : "EN";

  // تبديل عناصر الاسم في اللوجو
  toggleElements(".logo-text-ar", ".logo-text-en", isEn);
  toggleElements(".hero-title-ar", ".hero-title-en", isEn);

  // تحديث النصوص data-ar / data-en
  document.querySelectorAll("[data-ar][data-en]").forEach(el => {
    el.textContent = isEn ? el.dataset.en : el.dataset.ar;
  });

  // إعادة رسم المنتجات والأقسام بالنص الجديد
  renderCategories();
  renderProducts(allProducts);
  renderCart();
  updateFilterButtons();
}

function toggleElements(arSel, enSel, isEn) {
  document.querySelectorAll(arSel).forEach(el => (el.style.display = isEn ? "none" : ""));
  document.querySelectorAll(enSel).forEach(el => (el.style.display = isEn ? "" : "none"));
}

function t(obj) {
  // ترجمة مساعدة: تعيد النص حسب اللغة الحالية
  return currentLang === "en" ? (obj.en || obj.ar) : obj.ar;
}

// ============================================================
// تحميل المنتجات من Google Sheets
// ============================================================
function loadProducts() {
  if (!GOOGLE_SHEET_URL.includes("YOUR_SHEET_ID")) {
    // ربط Google Sheets حقيقي
    fetchFromGoogleSheets();
  } else {
    // استخدام البيانات التجريبية
    console.info("📋 Using demo data. Paste your Google Sheet URL to connect real data.");
    setTimeout(() => {
      processProducts(DEMO_PRODUCTS);
    }, 1200);
  }
}

// ============================================================
// جلب البيانات من Google Sheets
// يدعم رابط gviz (JSON) أو CSV
// ============================================================
function fetchFromGoogleSheets() {
  const url = GOOGLE_SHEET_URL;

  if (url.includes("gviz")) {
    // رابط JSON من Google Visualization
    fetch(url)
      .then(r => r.text())
      .then(text => {
        // إزالة wrapper من Google
        const json = JSON.parse(text.replace(/^[^(]+\(/, "").replace(/\);?$/, ""));
        const rows = json.table.rows;
        const products = rows.map(row => ({
          name_ar:        getCellValue(row, 0),
          name_en:        getCellValue(row, 1),
          price:          parseFloat(getCellValue(row, 2)) || 0,
          old_price:      parseFloat(getCellValue(row, 3)) || 0,
          has_discount:   getCellValue(row, 4) === "TRUE",
          ingredients_ar: getCellValue(row, 5),
          ingredients_en: getCellValue(row, 6),
          image:          getCellValue(row, 7),
          category_ar:    getCellValue(row, 8),
          category_en:    getCellValue(row, 9),
          category_icon:  getCellValue(row, 10) || "🍽️"
        })).filter(p => p.name_ar);
        processProducts(products);
      })
      .catch(err => {
        console.error("Google Sheets error:", err);
        showError();
      });
  } else {
    // رابط CSV
    fetch(url)
      .then(r => r.text())
      .then(csv => {
        const products = parseCSV(csv);
        processProducts(products);
      })
      .catch(err => { console.error(err); showError(); });
  }
}

function getCellValue(row, index) {
  return row.c && row.c[index] && row.c[index].v != null ? String(row.c[index].v) : "";
}

function parseCSV(csv) {
  const lines = csv.split("\n").filter(l => l.trim());
  return lines.slice(1).map(line => {
    const cols = line.split(",").map(c => c.replace(/^"|"$/g, "").trim());
    return {
      name_ar:        cols[0] || "",
      name_en:        cols[1] || "",
      price:          parseFloat(cols[2]) || 0,
      old_price:      parseFloat(cols[3]) || 0,
      has_discount:   cols[4] === "TRUE",
      ingredients_ar: cols[5] || "",
      ingredients_en: cols[6] || "",
      image:          cols[7] || "",
      category_ar:    cols[8] || "",
      category_en:    cols[9] || "",
      category_icon:  cols[10] || "🍽️"
    };
  }).filter(p => p.name_ar);
}

function processProducts(products) {
  allProducts = products;
  document.getElementById("productsLoading").style.display = "none";
  renderCategories();
  renderFilterButtons();
  renderProducts(allProducts);
}

function showError() {
  document.getElementById("productsLoading").style.display = "none";
  document.getElementById("productsError").style.display = "block";
}

// ============================================================
// رسم الأقسام
// ============================================================
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  if (!grid) return;

  const categories = {};
  allProducts.forEach(p => {
    const key = p.category_ar;
    if (!categories[key]) {
      categories[key] = { ar: p.category_ar, en: p.category_en, icon: p.category_icon, count: 0 };
    }
    categories[key].count++;
  });

  grid.innerHTML = Object.values(categories).map(cat => `
    <div class="category-card" onclick="filterProducts('${cat.ar}', null)">
      <span class="category-icon">${cat.icon}</span>
      <div class="category-name">${currentLang === "en" ? cat.en : cat.ar}</div>
      <div class="category-count">${cat.count} ${currentLang === "en" ? "items" : "صنف"}</div>
    </div>
  `).join("");
}

// ============================================================
// أزرار الفلتر
// ============================================================
function renderFilterButtons() {
  const bar = document.getElementById("filterBar");
  const categories = [...new Set(allProducts.map(p => p.category_ar))];

  const allLabel = currentLang === "en" ? "All" : "الكل";
  bar.innerHTML = `<button class="filter-btn active" data-filter="all" onclick="filterProducts('all', this)">${allLabel}</button>`;
  categories.forEach(cat => {
    const p = allProducts.find(x => x.category_ar === cat);
    const label = currentLang === "en" ? p.category_en : cat;
    bar.innerHTML += `<button class="filter-btn" data-filter="${cat}" onclick="filterProducts('${cat}', this)">${label}</button>`;
  });
}

function updateFilterButtons() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    const filter = btn.dataset.filter;
    if (filter === "all") {
      btn.textContent = currentLang === "en" ? "All" : "الكل";
    } else {
      const p = allProducts.find(x => x.category_ar === filter);
      if (p) btn.textContent = currentLang === "en" ? p.category_en : p.category_ar;
    }
  });
}

// ============================================================
// تصفية المنتجات
// ============================================================
function filterProducts(filter, btn) {
  // تحديث الزر النشط
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  if (btn) {
    btn.classList.add("active");
  } else {
    // تنشيط الزر المطابق
    document.querySelectorAll(".filter-btn").forEach(b => {
      if (b.dataset.filter === filter) b.classList.add("active");
    });
  }
  const filtered = filter === "all" ? allProducts : allProducts.filter(p => p.category_ar === filter);
  renderProducts(filtered);

  // تمرير للمنتجات
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// ============================================================
// رسم كروت المنتجات
// ============================================================
function renderProducts(products) {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  if (!products.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--color-text-muted);">
      ${currentLang === "en" ? "No products found." : "لا توجد منتجات."}
    </div>`;
    return;
  }

  // نخزن المنتجات المعروضة حالياً عشان نقدر نرجع ليها بالـ index
  grid._renderedProducts = products;

  grid.innerHTML = products.map((p, i) => {
    const name        = currentLang === "en" ? p.name_en : p.name_ar;
    const ingredients = currentLang === "en" ? p.ingredients_en : p.ingredients_ar;
    const imgSrc      = p.image || "https://images.unsplash.com/photo-1626082927389-6cd097cee6d3?w=400&q=70";
    const addLabel    = currentLang === "en" ? "Add" : "أضف";
    const discLabel   = currentLang === "en" ? "Offer" : "خصم";
    const cur         = currentLang === "en" ? "EGP" : "ج.م";

    return `
      <div class="product-card" style="animation-delay:${i * 0.07}s">
        <div class="product-image-wrap">
          <img src="${imgSrc}" alt="${name}" loading="lazy"
               onerror="this.src='https://images.unsplash.com/photo-1626082927389-6cd097cee6d3?w=400&q=70'"/>
          ${p.has_discount ? `<span class="discount-badge">🔥 ${discLabel}</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-name">${name}</div>
          <div class="product-ingredients">${ingredients}</div>
          <div class="product-footer">
            <div class="price-block">
              <span class="price-current">${p.price} ${cur}</span>
              ${p.has_discount && p.old_price ? `<span class="price-old">${p.old_price} ${cur}</span>` : ""}
            </div>
            <button class="btn-add" data-product-index="${i}">
              <i class="fa-solid fa-plus"></i> ${addLabel}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // نربط الأحداث بعد رسم الـ HTML مباشرةً — بدل onclick inline
  grid.querySelectorAll(".btn-add").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.productIndex, 10);
      addToCart(grid._renderedProducts[idx]);
    });
  });
}

// ============================================================
// سلة التسوق
// ============================================================
function addToCart(product) {
  const existing = cart.find(i => i.name_ar === product.name_ar);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartBadge();
  renderCart();
  showToast(
    currentLang === "en"
      ? `✅ ${product.name_en} added to cart!`
      : `✅ تمت إضافة ${product.name_ar} للسلة!`
  );
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartBadge();
  renderCart();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) removeFromCart(index);
  else { saveCart(); updateCartBadge(); renderCart(); }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartBadge();
  renderCart();
}

function saveCart() {
  localStorage.setItem("gk_cart", JSON.stringify(cart));
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cartBadge").textContent = total;
}

function renderCart() {
  const itemsEl   = document.getElementById("cartItems");
  const emptyEl   = document.getElementById("cartEmpty");
  const summaryEl = document.getElementById("cartSummary");
  const subtotalEl= document.getElementById("cartSubtotal");
  const totalEl   = document.getElementById("cartTotal");
  const currency  = currentLang === "en" ? "EGP" : "ج.م";

  if (!cart.length) {
    // نظهر رسالة الفراغ ونخفي الملخص
    emptyEl.style.display  = "flex";
    summaryEl.style.display = "none";
    // نمسح فقط الـ cart items وليس emptyEl
    const oldItems = itemsEl.querySelectorAll(".cart-item");
    oldItems.forEach(el => el.remove());
    return;
  }

  emptyEl.style.display  = "none";
  summaryEl.style.display = "block";

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  subtotalEl.textContent = `${subtotal} ${currency}`;
  totalEl.textContent    = `${subtotal} ${currency}`;

  // نبني HTML للعناصر فقط
  const itemsHTML = cart.map((item, idx) => {
    const name = currentLang === "en" ? item.name_en : item.name_ar;
    const img  = item.image || "https://images.unsplash.com/photo-1626082927389-6cd097cee6d3?w=200&q=70";
    return `
      <div class="cart-item" data-idx="${idx}">
        <img class="cart-item-img" src="${img}" alt="${name}"
             onerror="this.src='https://images.unsplash.com/photo-1626082927389-6cd097cee6d3?w=200&q=70'"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${name}</div>
          <div class="cart-item-price">${item.price * item.qty} ${currency}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-action="minus" data-idx="${idx}">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" data-action="plus"  data-idx="${idx}">+</button>
        </div>
        <button class="remove-btn" data-action="remove" data-idx="${idx}" title="${currentLang === "en" ? "Remove" : "حذف"}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  }).join("");

  // نمسح العناصر القديمة فقط ونضيف الجديدة قبل emptyEl
  itemsEl.querySelectorAll(".cart-item").forEach(el => el.remove());
  emptyEl.insertAdjacentHTML("beforebegin", itemsHTML);

  // Event delegation — مرة واحدة على cartItems
  // (نشيل القديم أولاً عشان ما نكررش)
  itemsEl.replaceWith(itemsEl.cloneNode(true)); // يكسر كل listeners قديمة
  const freshEl = document.getElementById("cartItems");

  freshEl.addEventListener("click", e => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const idx    = parseInt(btn.dataset.idx, 10);
    const action = btn.dataset.action;
    if      (action === "remove") removeFromCart(idx);
    else if (action === "plus")   changeQty(idx, 1);
    else if (action === "minus")  changeQty(idx, -1);
  });
}

// ============================================================
// التنقل للـ Checkout
// ============================================================
function goToCheckout() {
  if (!cart.length) {
    showToast(currentLang === "en" ? "⚠️ Cart is empty!" : "⚠️ السلة فارغة!");
    return;
  }
  document.getElementById("cart").style.display = "none";
  const checkoutSection = document.getElementById("checkout");
  checkoutSection.style.display = "block";
  buildOrderPreview();
  checkoutSection.scrollIntoView({ behavior: "smooth" });
}

function backToCart() {
  document.getElementById("checkout").style.display = "none";
  document.getElementById("cart").style.display = "block";
  document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
}

function buildOrderPreview() {
  const preview = document.getElementById("orderPreview");
  const currency = currentLang === "en" ? "EGP" : "ج.م";
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const title = currentLang === "en" ? "Order Summary" : "ملخص طلبك";

  let html = `<strong style="color:var(--color-gold)">📋 ${title}</strong><br/><br/>`;
  cart.forEach(item => {
    const name = currentLang === "en" ? item.name_en : item.name_ar;
    html += `• ${name} × ${item.qty} — ${item.price * item.qty} ${currency}<br/>`;
  });
  html += `<br/><strong style="color:var(--color-gold)">${currentLang === "en" ? "Total" : "الإجمالي"}: ${subtotal} ${currency}</strong>`;
  preview.innerHTML = html;
}

// ============================================================
// إرسال الطلب عبر واتساب
// ==============================
// مكان تغيير رقم الواتساب: غيّر WHATSAPP_NUMBER في الأعلى
// ============================================================
function sendWhatsApp() {
  const name    = document.getElementById("custName").value.trim();
  const phone   = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const notes   = document.getElementById("custNotes").value.trim();

  if (!name || !phone || !address) {
    showToast(currentLang === "en" ? "⚠️ Please fill all required fields!" : "⚠️ من فضلك اكمل البيانات المطلوبة!");
    return;
  }

  const currency = currentLang === "en" ? "EGP" : "ج.م";
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // ==============================
  // تنسيق رسالة الواتساب
  // ==============================
  let msg = `🍗 *طلب جديد — ${RESTAURANT_NAME_AR}*\n`;
  msg += `${"─".repeat(30)}\n\n`;
  msg += `👤 *الاسم:* ${name}\n`;
  msg += `📞 *الهاتف:* ${phone}\n`;
  msg += `📍 *العنوان:* ${address}\n\n`;
  msg += `🛒 *تفاصيل الطلب:*\n`;
  msg += `${"─".repeat(30)}\n`;

  cart.forEach((item, i) => {
    const itemName = item.name_ar;
    msg += `${i + 1}. ${itemName}\n`;
    msg += `   الكمية: ×${item.qty} | السعر: ${item.price * item.qty} ${currency}\n`;
  });

  msg += `${"─".repeat(30)}\n`;
  msg += `💰 *الإجمالي: ${subtotal} ${currency}*\n`;

  if (notes) msg += `\n📝 *ملاحظات:* ${notes}\n`;
  msg += `\n_تم الإرسال من موقع ${RESTAURANT_NAME_AR}_`;

  const encoded = encodeURIComponent(msg);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");

  // تفريغ السلة بعد الإرسال
  setTimeout(() => {
    cart = [];
    saveCart();
    updateCartBadge();
    renderCart();
    backToCart();
    showToast(currentLang === "en" ? "✅ Order sent via WhatsApp!" : "✅ تم إرسال طلبك عبر واتساب!");
  }, 1000);
}

// ============================================================
// TOAST إشعار سريع
// ============================================================
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// ============================================================
// إغلاق القائمة عند الضغط على رابط
// ============================================================
document.querySelectorAll(".nav-links a").forEach(a => {
  a.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
    document.getElementById("hamburger").classList.remove("active");
  });
});

/* ============================================================
   ✅ جاهز للاستخدام!
   لربط Google Sheets الحقيقي:
   1. افتح Google Sheet وانتشره
   2. ضع رابط الـ API في GOOGLE_SHEET_URL أعلى الملف
   3. رقم الواتساب في WHATSAPP_NUMBER
   ============================================================ */
