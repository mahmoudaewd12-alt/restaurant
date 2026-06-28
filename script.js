/* --- CORE DATA ENGINE MATRIX --- */
const PRODUCT_CATALOGUE = [
    { id: 'c1', category: 'Coffee', nameEN: 'Signature Gold Brew', nameAR: 'مشروب فهد الذهبي الخاص', descEN: '24k gold leaf infused premium slow cold extraction.', descAR: 'مستخلص ببطء مضاف إليه رقائق الذهب عيار 24.', price: 180, oldPrice: 220, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop' },
    { id: 'c2', category: 'Coffee', nameEN: 'Premium V60 Bourbon', nameAR: 'قهوة بوربون V60 المتميزة', descEN: 'Single-origin rare high-altitude micro-lot.', descAR: 'محصول نادر أحادي المصدر من المرتفعات.', price: 140, oldPrice: null, img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop' },
    { id: 'e1', category: 'Espresso', nameEN: 'Ristretto Supreme', nameAR: 'ريستريتو سوبريم', descEN: 'Intense short-shot extracted with absolute temperature precision.', descAR: 'جرعة مركزة ومستخلصة بدقة حرارية متناهية.', price: 75, oldPrice: null, img: 'https://images.unsplash.com/photo-1510707513156-4b8d524693a3?q=80&w=400&auto=format&fit=crop' },
    { id: 'cp1', category: 'Cappuccino', nameEN: 'Velvet Dust Cappuccino', nameAR: 'كابتشينو الغبار المخملي', descEN: 'Flawless micro-foam dusted with premium organic cocoa block.', descAR: 'رغوة مخملية مثالية مغطاة بمسحوق الكاكاو العضوي الفاخر.', price: 110, oldPrice: 130, img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=400&auto=format&fit=crop' },
    { id: 'l1', category: 'Latte', nameEN: 'Madagascar Vanilla Latte', nameAR: 'لاتيه فانيليا مدغشقر', descEN: 'House extracted natural Madagascar vanilla bean oil and espresso.', descAR: 'مستخلص حبوب فانيليا مدغشقر الطبيعية مع الإسبريسو.', price: 125, oldPrice: null, img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop' },
    { id: 't1', category: 'Tea', nameEN: 'Imperial Golden Needle Tea', nameAR: 'شاي الإبرة الذهبية الإمبراطوري', descEN: 'Rare first-flush whole leaf tea with smooth honey undertones.', descAR: 'أوراق الشاي الكاملة النادرة ذات النغمات العسلية السلسة.', price: 95, oldPrice: null, img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=400&auto=format&fit=crop' },
    { id: 'cd1', category: 'Cold Drinks', nameEN: 'Lux Spanish Frappé', nameAR: 'سبانش فرابيه الفاخر', descEN: 'Condensed structural milk blend iced and double shaken.', descAR: 'مزيج الحليب المكثف الهيكلي المثلج والمخفوق مضاعفاً.', price: 135, oldPrice: 160, img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=400&auto=format&fit=crop' },
    { id: 'd1', category: 'Desserts', nameEN: 'Saffron Panna Cotta', nameAR: 'بانافورتي الزعفران', descEN: 'Italian cooked luxury cream infused with pristine Persian saffron.', descAR: 'كريمة إيطالية مطبوخة فاخرة مضاف إليها الزعفران الفارسي النقي.', price: 150, oldPrice: null, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=400&auto=format&fit=crop' },
    { id: 'ck1', category: 'Cakes', nameEN: 'Royal Gold Truffle Cake', nameAR: 'كعكة الكمأ الذهبية الملكية', descEN: 'Dense 70% dark single origin cocoa layers with gold leaf finish.', descAR: 'طبقات كاكاو داكنة كثيفة 70٪ مع لمسة نهائية من أوراق الذهب.', price: 210, oldPrice: 250, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=400&auto=format&fit=crop' }
];

const TRANSLATION_MATRIX = {
    en: {
        nav_home: "Home", nav_menu: "Menu", nav_cart: "Cart", nav_location: "Location", nav_contact: "Contact",
        hero_sub: "Welcome to Elite Gastronomy", hero_title: "Where Luxury Meets Coffee Craft",
        hero_desc: "Experience refined aromas and hand-selected luxury blends designed specifically for true connoisseurs of premium tastes.",
        hero_btn: "Discover Menu", menu_title: "Our Curated Menu", cart_title: "Your Selection",
        order_title: "Guest Verification", lbl_name: "Full Name", lbl_phone: "Phone Number",
        lbl_address: "Delivery Address / Table Number", lbl_notes: "Special Instructions / Notes",
        sum_subtotal: "Subtotal", sum_delivery: "Luxury Premium Service", sum_free: "Complimentary",
        sum_total: "Total Aggregate", btn_confirm: "Transmit via WhatsApp Secure",
        empty_cart: "No selections made yet. Explore our curated menu above.",
        add_to_cart: "Add To Cart", footer_desc: "An uncompromising commitment to exceptional quality, premium ambiance, and world-class brewing craft.",
        f_title_hours: "Hours", f_hours: "Open Daily: 08:00 AM — 02:00 AM", f_title_contact: "Contact", f_loc: "Mansoura - El Mashaia"
    },
    ar: {
        nav_home: "الرئيسية", nav_menu: "القائمة", nav_cart: "العربة", nav_location: "الموقع", nav_contact: "اتصل بنا",
        hero_sub: "مرحباً بكم في عالم الذواقة النخبة", hero_title: "حيث تلتقي الفخامة بفن صناعة القهوة",
        hero_desc: "اختبر الروائح العطرية الراقية والخلطات الفاخرة المختارة يدوياً والمصممة خصيصاً لأصحاب الذوق الرفيع.",
        hero_btn: "اكتشف القائمة", menu_title: "قائمتنا المختارة بعناية", cart_title: "اختياراتك الحالية",
        order_title: "تأكيد هوية الضيف", lbl_name: "الاسم الكامل", lbl_phone: "رقم الهاتف",
        lbl_address: "عنوان التوصيل / رقم الطاولة", lbl_notes: "تعليمات خاصة / ملاحظات",
        sum_subtotal: "المجموع الفرعي", sum_delivery: "خدمة التوصيل والخدمة الفاخرة", sum_free: "مستضافة ومجانية",
        sum_total: "الإجمالي الكلي", btn_confirm: "إرسال وتأكيد عبر الـ WhatsApp",
        empty_cart: "لم تقم بأي اختيارات بعد. استكشف قائمتنا في الأعلى.",
        add_to_cart: "أضف إلى السلة", footer_desc: "التزام مطلق بالجودة الاستثنائية، والأجواء الفاخرة، وحرفية إعداد القهوة العالمية.",
        f_title_hours: "ساعات العمل", f_hours: "يومياً: 08:00 صباحاً — 02:00 صباحاً", f_title_contact: "التواصل", f_loc: "المنصورة - المشاية"
    }
};

/* --- STATE ENGINE SYSTEM --- */
let currentLanguage = 'en';
let selectedCategory = 'All';
let shoppingCart = [];

/* --- INITIALIZATION HOOK --- */
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        
        document.getElementById('heroContent').style.opacity = '1';
        document.getElementById('heroImageWrapper').style.opacity = '1';
    }, 2000);

    if (localStorage.getItem('fahad_cafe_cart')) {
        try {
            shoppingCart = JSON.parse(localStorage.getItem('fahad_cafe_cart'));
        } catch(e) {
            shoppingCart = [];
        }
    }

    renderCategoryFilters();
    renderProductsDisplay();
    refreshCartUIMatrix();
    applyLanguagePack();
});

/* --- LANGUAGE PROCESSING LAYER --- */
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    const body = document.body;
    
    if (currentLanguage === 'ar') {
        body.classList.remove('lang-en');
        body.classList.add('lang-ar');
        body.setAttribute('dir', 'rtl');
        document.getElementById('langSwitchBtn').innerText = 'English';
    } else {
        body.classList.remove('lang-ar');
        body.classList.add('lang-en');
        body.setAttribute('dir', 'ltr');
        document.getElementById('langSwitchBtn').innerText = 'العربية';
    }

    applyLanguagePack();
    renderCategoryFilters();
    renderProductsDisplay();
    refreshCartUIMatrix();
}

function applyLanguagePack() {
    const pack = TRANSLATION_MATRIX[currentLanguage];
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (pack[key]) {
            el.innerText = pack[key];
        }
    });
}

/* --- NAVIGATION UI LOGIC --- */
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

function scrollToSec(id, isMobile = false) {
    if (isMobile) toggleMobileMenu();
    const element = document.getElementById(id);
    if (element) {
        const offset = 90; 
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

function openMapLocation() {
    window.open('https://maps.google.com/?q=' + encodeURIComponent('المنصورة المشاية'), '_blank');
}

/* --- PRODUCT CATALOG RENDERING --- */
function renderCategoryFilters() {
    const categories = ['All', 'Coffee', 'Espresso', 'Cappuccino', 'Latte', 'Tea', 'Cold Drinks', 'Desserts', 'Cakes'];
    const container = document.getElementById('categoryFilters');
    if (!container) return;
    container.innerHTML = '';

    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `category-btn ${selectedCategory === cat ? 'active' : ''}`;
        btn.innerText = (currentLanguage === 'ar' && cat === 'All') ? 'الكل' : cat;
        btn.onclick = () => {
            selectedCategory = cat;
            renderCategoryFilters();
            renderProductsDisplay();
        };
        container.appendChild(btn);
    });
}

function renderProductsDisplay() {
    const container = document.getElementById('productsDisplay');
    if (!container) return;
    container.innerHTML = '';

    const filtered = selectedCategory === 'All' 
        ? PRODUCT_CATALOGUE 
        : PRODUCT_CATALOGUE.filter(p => p.category === selectedCategory);

    filtered.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card animate-fade-in';

        const name = currentLanguage === 'en' ? prod.nameEN : prod.nameAR;
        const desc = currentLanguage === 'en' ? prod.descEN : prod.descAR;
        const btnText = TRANSLATION_MATRIX[currentLanguage].add_to_cart;

        let priceHTML = `<span class="price-current">${prod.price} EGP</span>`;
        if (prod.oldPrice) {
            priceHTML = `<span class="price-old">${prod.oldPrice} EGP</span> <span class="price-current">${prod.price} EGP</span>`;
        }

        card.innerHTML = `
            <div class="product-img-box">
                <img src="${prod.img}" alt="${name}" loading="lazy">
            </div>
            <div class="product-info">
                <h4 class="product-name">${name}</h4>
                <p class="product-desc">${desc}</p>
                <div class="product-meta">
                    <div class="product-price">${priceHTML}</div>
                    <button class="btn-add-cart" onclick="addItemToCartContainer('${prod.id}')">${btnText}</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

/* --- SHOPPING CART STATE ENGINE --- */
function addItemToCartContainer(id) {
    const exist = shoppingCart.find(item => item.id === id);
    if (exist) {
        exist.qty++;
    } else {
        shoppingCart.push({ id: id, qty: 1 });
    }
    syncCartState();
}

function alterItemQty(id, delta) {
    const target = shoppingCart.find(item => item.id === id);
    if (target) {
        target.qty += delta;
        if (target.qty <= 0) {
            shoppingCart = shoppingCart.filter(item => item.id !== id);
        }
        syncCartState();
    }
}

function removeProductEntirely(id) {
    shoppingCart = shoppingCart.filter(item => item.id !== id);
    syncCartState();
}

function syncCartState() {
    localStorage.setItem('fahad_cafe_cart', JSON.stringify(shoppingCart));
    refreshCartUIMatrix();
}

function refreshCartUIMatrix() {
    const container = document.getElementById('cartItemsContainer');
    const totalCountEl = document.getElementById('cartCount');
    if (!container || !totalCountEl) return;
    container.innerHTML = '';

    let totalAccumulatedCount = 0;
    let combinedTotalPrice = 0;

    if (shoppingCart.length === 0) {
        container.innerHTML = `<p class="empty-cart-msg">${TRANSLATION_MATRIX[currentLanguage].empty_cart}</p>`;
    } else {
        shoppingCart.forEach(cartItem => {
            const originalData = PRODUCT_CATALOGUE.find(p => p.id === cartItem.id);
            if (originalData) {
                totalAccumulatedCount += cartItem.qty;
                combinedTotalPrice += (originalData.price * cartItem.qty);

                const name = currentLanguage === 'en' ? originalData.nameEN : originalData.nameAR;
                const row = document.createElement('div');
                row.className = 'cart-item';
                row.innerHTML = `
                    <div class="cart-item-details">
                        <div>
                            <h5 class="cart-item-name">${name}</h5>
                            <div class="cart-item-price">${originalData.price} EGP</div>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="alterItemQty('${originalData.id}', -1)">-</button>
                            <span class="quantity-value">${cartItem.qty}</span>
                            <button class="quantity-btn" onclick="alterItemQty('${originalData.id}', 1)">+</button>
                        </div>
                        <button class="remove-item-btn" onclick="removeProductEntirely('${originalData.id}')"><i class="fa-regular fa-trash-can"></i></button>
                    </div>
                `;
                container.appendChild(row);
            }
        });
    }

    totalCountEl.innerText = totalAccumulatedCount;
    document.getElementById('summarySubtotal').innerText = `${combinedTotalPrice.toFixed(2)} EGP`;
    document.getElementById('summaryTotal').innerText = `${combinedTotalPrice.toFixed(2)} EGP`;
}

/* --- WHATSAPP PIPELINE SYSTEM --- */
function executeOrderPipeline(event) {
    event.preventDefault();

    if (shoppingCart.length === 0) {
        alert(currentLanguage === 'en' ? 'Your selection is currently empty.' : 'سلة المشتريات فارغة حالياً.');
        return;
    }

    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const address = document.getElementById('custAddress').value.trim();
    const notes = document.getElementById('custNotes').value.trim() || 'N/A';

    let itemsDataText = '';
    let billSumTotal = 0;

    shoppingCart.forEach((cartItem, idx) => {
        const prod = PRODUCT_CATALOGUE.find(p => p.id === cartItem.id);
        if (prod) {
            const pName = currentLanguage === 'en' ? prod.nameEN : prod.nameAR;
            const itemCost = prod.price * cartItem.qty;
            billSumTotal += itemCost;
            itemsDataText += `${idx + 1}. ${pName} [x${cartItem.qty}] — ${itemCost} EGP\n`;
        }
    });

    const messagePayload = `*FAHAD CAFÉ | فهد كافيه* \n` +
                           `=========================\n` +
                           `*Premium Guest Order*\n` +
                           `=========================\n` +
                           `• *Guest Name:* ${name}\n` +
                           `• *Phone Connected:* ${phone}\n` +
                           `• *Destination/Table:* ${address}\n` +
                           `=========================\n` +
                           `*Ordered Items Details:*\n${itemsDataText}` +
                           `=========================\n` +
                           `• *Special Instructions:* ${notes}\n` +
                           `-------------------------\n` +
                           `*Grand Total Aggregate:* ${billSumTotal.toFixed(2)} EGP\n` +
                           `=========================\n` +
                           `Please verify processing parameters instantly.`;

    const parsedUrlString = encodeURIComponent(messagePayload);
    const systemTargetNumber = '201002805132'; 
    
    shoppingCart = [];
    syncCartState();
    document.getElementById('orderPipelineForm').reset();

    window.open(`https://wa.me/${systemTargetNumber}?text=${parsedUrlString}`, '_blank');
}