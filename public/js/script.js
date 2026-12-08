/**
 * مشتل سلسبيل - القويعة & طرابلس
 * JavaScript File (Vanilla JS)
 * Interactive Catalog, Inquiry Basket, WhatsApp Integration (No Prices), and Mobile Navigation
 */

// ==========================================================================
// 0. Central Site Configuration
// ==========================================================================
const SITE_CONFIG = {
  whatsappNumber: '218931767975',
  phoneDisplay: '0931767975',
  phoneHref: 'tel:+218931767975',
  showPrices: false,
};

// ==========================================================================
// 1. Data: Products Dataset (سيتم نقلها لقاعدة البيانات MongoDB في المرحلة 2)
// ==========================================================================
const PRODUCTS = [
  {
    id: 1,
    name: 'المنجة المصرية',
    category: 'fruit',
    categoryName: 'أشجار مثمرة وحمضيات',
    tag: 'الأكثر طلباً في طرابلس',
    tagClass: 'badge-hot',
    sun: 'شمس مباشرة',
    water: 'ري معتدل منتظم',
    image: 'images/mango.webp',
    desc: 'شتلات المانجو هي نباتات مستديمة الخضرة ذات أوراق جلدية لامعة، تكون باللون البرونزي أو المحمر عند نموها حديثاً ثم تتحول إلى الأخضر الداكن.',
    care: 'اغرسها في مكان مشمس في الجنان، واسقيها كل 2-3 أيام في حرارة الصيف مع تجنب ملامسة الماء للساق.',
    featured: true,
  },
  {
    id: 2,
    name: 'التويا',
    category: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'أصل القويعة',
    tagClass: 'badge-local',
    sun: 'شمس كاملة',
    water: 'مقاوم جداً للجفاف',
    image: 'images/thuja.webp',
    desc: 'شجرة زينة دائمة الخضرة تنتمي إلى الفصيلة السروية، وتتميز بشكلها الهرمي الجذاب وأحجامها المختلفة المناسبة للأسوار والحدائق.',
    care: 'تحب الأرض المفتوحة والشمس، تسقى في البداية بانتظام حتى تثبت الجذور، وبعدها تتحمل العطش.',
    featured: true,
  },
  {
    id: 3,
    name: 'فيكس بنجامينا',
    category: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'أصل الزينة',
    tagClass: '',
    sun: 'شمس أو نصف ظل',
    water: 'ري معتدل صيفاً',
    image: 'images/ficus-benjamina.webp',
    desc: 'نبات زينة خشبي دائم الخضرة من أكثر النباتات شعبية للزراعة الداخلية والخارجية، ويتوفر منه الشكل الحلزوني وأشكال متعددة في مشتل سلسبيل.',
    care: 'يفضل التربة جيدة التصريف والإضاءة القوية، مع التسميد المتوازن في الربيع والصيف.',
    featured: true,
  },
  {
    id: 4,
    name: 'مونستيرا ديلسيوزا (قفص صدري)',
    category: 'indoor',
    categoryName: 'نباتات زينة داخلية (ظل)',
    tag: 'فخامة للصالون',
    tagClass: '',
    sun: 'إضاءة غير مباشرة',
    water: 'ري عند جفاف التربة',
    image: 'images/monstera.webp',
    desc: 'نبات استوائي دائم الخضرة اشتهر بأوراقه الكبيرة المقسمة ومظهره المعماري الفريد الذي يضفي لمسة عصرية للصالونات والمكاتب.',
    care: 'ضعه قرب نافذة مضيئة بدون شمس مباشرة حارقة، واسقه عندما يجف أعلى 3 سم من التربة.',
    featured: true,
  },
  {
    id: 5,
    name: 'نبات جلد النمر (سانسيفيريا)',
    category: 'indoor',
    categoryName: 'نباتات زينة داخلية (ظل)',
    tag: 'ينقي هواء الحوش',
    tagClass: '',
    sun: 'تتحمل الظل والشمس',
    water: 'قليل جداً (كل أسبوعين)',
    image: 'images/snake-plant.webp',
    desc: 'أقوى نبتة داخلية بلا منازع! تنقي الجو وتتحمل قلة الإضاءة ونسيان الري، ممتازة لغرف النوم والمكاتب.',
    care: 'ما تسقيهاش إلا لما تجف تربتها بالكامل، وتجنب تجمع المياه في قاعدة الحوض.',
    featured: false,
  },
  {
    id: 6,
    name: 'الجهنمية (المجنونة)',
    category: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'أزهار طوال العام',
    tagClass: 'badge-hot',
    sun: 'شمس مباشرة قوية',
    water: 'ري معتدل أسبوعياً',
    image: 'images/bougainvillea.webp',
    desc: 'نبات متسلق أو شجيري مزهر شديد التحمل لحرارة الصيف والرياح، يُعد من أبرز نباتات تزيين الأسوار والمداخل بألوانه المبهجة.',
    care: 'كل ما زادت الشمس قلّت الحاجة للماء وزاد التزهير؛ يروى باعتدال عند جفاف سطح التربة.',
    featured: true,
  },
  {
    id: 7,
    name: 'السرو الإيطالي (الشمعة)',
    category: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'ممتاز للمزارع والأسوار',
    tagClass: 'badge-local',
    sun: 'شمس مباشرة',
    water: 'ري منتظم في البداية',
    image: 'images/italian-cypress.webp',
    desc: 'يتميز بنموه العمودي الضيق والممدود للأعلى بأغصان متراصة تلتف حول الساق؛ مثالي لتحديد مداخل المزارع والحدائق.',
    care: 'يزرع بالقرب من الأسوار أو المداخل في تربة جيدة التصريف، ويتحمل الحرارة والرياح بعد الثبات.',
    featured: false,
  },
  {
    id: 8,
    name: 'سرو ليموني حلزوني',
    category: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'شجيرة فخمة للمداخل',
    tagClass: '',
    sun: 'شمس معتدلة / نصف ظل',
    water: 'ري منتظم',
    image: 'images/lemon-cypress.webp',
    desc: 'شجيرة دائمة الخضرة ومقلمة بشكل حلزوني أنيق ورائحة ليمونية عطرة، مثالية لمداخل الفيلات والمزارع في طرابلس والقويعة.',
    care: 'تتحمل القص والتشكيل للحفاظ على الشكل الحلزوني، وتحتاج لري منتظم دون إغراق.',
    featured: false,
  },
  {
    id: 9,
    name: 'ورد الجوري',
    category: 'herbs',
    categoryName: 'أزهار ونباتات عطرية',
    tag: 'عطر وألوان مبهجة',
    tagClass: 'badge-local',
    sun: 'شمس مباشرة',
    water: 'ري منتظم صيفاً',
    image: 'images/rose.webp',
    desc: 'الورد الأصيل برائحته الزكية وألوانه المتنوعة التي تفتح النفس وتزين الحوش والجنان طوال الموسم.',
    care: 'قص الأزهار الذابلة باستمرار لتحفيز نمو براعم جديدة، ويفضل التسميد الدوري.',
    featured: true,
  },
  {
    id: 10,
    name: 'الكروتون الملون',
    category: 'indoor',
    categoryName: 'نباتات زينة داخلية (ظل)',
    tag: 'ألوان استوائية جذابة',
    tagClass: '',
    sun: 'إضاءة ساطعة غير مباشرة',
    water: 'ري معتدل',
    image: 'images/croton.webp',
    desc: 'نبات زينة استوائي دائم الخضرة يشتهر بأوراقه الجذابة متعددة الألوان (الأصفر والأحمر والأخضر) التي تضفي حيوية للمكان.',
    care: 'يحب الإضاءة الجيدة للحفاظ على ألوان أوراقه، ويسقى عند جفاف سطح التربة.',
    featured: false,
  },
  {
    id: 11,
    name: 'النخل الملوكي',
    category: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'فخامة الحدائق والشوارع',
    tagClass: '',
    sun: 'شمس مباشرة',
    water: 'ري منتظم',
    image: 'images/royal-palm.webp',
    desc: 'نخيل زينة فاخر يتميز بجذعه المستقيم الأملس وسعفه الأخضر الكثيف، يعطي طابعاً راقياً لمداخل المزارع والقصور والاستراحات.',
    care: 'يزرع في تربة عميقة جيدة التصريف بمكان مشمس ومفتوح، ويسقى بانتظام في السنوات الأولى.',
    featured: true,
  },
  {
    id: 12,
    name: 'طقم أحواض فخار تراثية (3 قطع)',
    category: 'supplies',
    categoryName: 'أحواض وتربة وأسمدة',
    tag: 'تصريف طبيعي ممتاز',
    tagClass: '',
    sun: '—',
    water: 'مسامي وصحي للجذور',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    desc: 'أحواض طينية فخارية تبرد جذور النبتة في حر الصيف وتمنع تعفن الماء، بلون طبيعي هادي يزين جنانك.',
    care: 'مزودة بفتحات تصريف سفلية جاهزة للاستخدام المباشر.',
    featured: false,
  },
];

// ==========================================================================
// 2. Application State & Storage
// ==========================================================================
let inquiryBasket = [];
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'featured';

const BASKET_STORAGE_KEY = 'salsabeel_inquiry_basket_v2';

function loadBasketFromStorage() {
  try {
    const saved = localStorage.getItem(BASKET_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        inquiryBasket = parsed;
      }
    }
  } catch (err) {
    console.error('Error loading inquiry basket:', err);
    inquiryBasket = [];
  }
}

function saveBasketToStorage() {
  try {
    localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(inquiryBasket));
  } catch (err) {
    console.error('Error saving inquiry basket:', err);
  }
}

// ==========================================================================
// 3. DOM Elements Cache
// ==========================================================================
const productsGrid = document.getElementById('productsGrid');
const catalogEmptyState = document.getElementById('catalogEmptyState');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const categoryFilterContainer = document.getElementById('categoryFilterContainer');
const catalogSearchInput = document.getElementById('catalogSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const catalogSortSelect = document.getElementById('catalogSortSelect');

const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartOpenBtn = document.getElementById('cartOpenBtn');
const mBottomCartBtn = document.getElementById('mBottomCartBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartItemsList = document.getElementById('cartItemsList');
const cartCountBadge = document.getElementById('cartCountBadge');
const mBottomCartBadge = document.getElementById('mBottomCartBadge');
const drawerCartCount = document.getElementById('drawerCartCount');
const cartTotalQtyEl = document.getElementById('cartTotalQty');
const deliveryAreaSelect = document.getElementById('deliveryAreaSelect');
const clearCartBtn = document.getElementById('clearCartBtn');
const sendWhatsAppOrderBtn = document.getElementById('sendWhatsAppOrderBtn');

const orderCustomerName = document.getElementById('orderCustomerName');
const orderCustomerPhone = document.getElementById('orderCustomerPhone');
const orderCustomerAddress = document.getElementById('orderCustomerAddress');

const mobileDrawer = document.getElementById('mobileDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const drawerCloseBtn = document.getElementById('drawerCloseBtn');

const searchOverlay = document.getElementById('searchOverlay');
const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchCloseBtn = document.getElementById('searchCloseBtn');
const globalSearchInput = document.getElementById('globalSearchInput');

const productModalOverlay = document.getElementById('productModalOverlay');
const modalProductBody = document.getElementById('modalProductBody');
const modalCloseBtn = document.getElementById('modalCloseBtn');

const toastContainer = document.getElementById('toastContainer');

// ==========================================================================
// 4. Helpers
// ==========================================================================
function buildWhatsAppLink(messageText) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
}

function buildSinglePlantInquiryUrl(product) {
  const msg =
    `السلام عليكم خوتي في مشتل سلسبيل 🌿\n` +
    `نبي نستفسر على: *${product.name}* (${product.categoryName})\n` +
    `شن الأحجام المتوفرة والأسعار حالياً؟`;
  return buildWhatsAppLink(msg);
}

function syncStaticContactLinks() {
  document.querySelectorAll('[data-phone-link]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.phoneHref);
  });
  document.querySelectorAll('[data-phone-text]').forEach((el) => {
    el.textContent = SITE_CONFIG.phoneDisplay;
  });
  document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
    const currentHref = el.getAttribute('href') || '';
    const textPart = currentHref.includes('?text=') ? currentHref.split('?text=')[1] : '';
    const nextHref = textPart
      ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${textPart}`
      : `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
    el.setAttribute('href', nextHref);
  });
}

// ==========================================================================
// 5. Products Rendering & Filtering
// ==========================================================================
function renderProducts() {
  if (!productsGrid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((item) => {
    const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.categoryName.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (currentSort === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  } else if (currentSort === 'name-desc') {
    filtered.sort((a, b) => b.name.localeCompare(a.name, 'ar'));
  } else if (currentSort === 'featured') {
    filtered.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  if (filtered.length === 0) {
    productsGrid.innerHTML = '';
    catalogEmptyState.style.display = 'block';
    return;
  }

  catalogEmptyState.style.display = 'none';

  productsGrid.innerHTML = filtered
    .map((product) => {
      const waHref = buildSinglePlantInquiryUrl(product);
      return `
        <article class="product-card" data-id="${product.id}">
          <div class="product-img-box" data-quick-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            ${product.tag ? `<span class="product-tag-badge ${product.tagClass || ''}">${product.tag}</span>` : ''}
            <button type="button" class="product-quick-view-btn" data-id="${product.id}" aria-label="عرض تفاصيل ${product.name}" title="عرض تفاصيل الشتلة">
              <i class="fa-regular fa-eye"></i>
            </button>
          </div>
          <div class="product-content">
            <span class="product-category-lbl">${product.categoryName}</span>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-specs">
              <span><i class="fa-regular fa-sun"></i> ${product.sun}</span>
              <span><i class="fa-solid fa-droplet"></i> ${product.water}</span>
            </div>
            <p class="product-desc">${product.desc}</p>
            <div class="product-footer">
              <a href="${waHref}" target="_blank" rel="noopener" class="card-wa-btn">
                <i class="fa-brands fa-whatsapp"></i>
                <span>استفسر واتساب</span>
              </a>
              <button type="button" class="add-to-cart-btn" data-id="${product.id}">
                <i class="fa-solid fa-plus"></i>
                <span>أضف للاستفسار</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  attachProductCardEvents();
}

function attachProductCardEvents() {
  productsGrid.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-id'));
      addToBasket(id);
    });
  });

  productsGrid.querySelectorAll('.product-quick-view-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = Number(btn.getAttribute('data-id'));
      openProductModal(id);
    });
  });

  productsGrid.querySelectorAll('.product-img-box').forEach((box) => {
    box.addEventListener('click', () => {
      const id = Number(box.getAttribute('data-quick-id'));
      openProductModal(id);
    });
  });
}

// ==========================================================================
// 6. Inquiry Basket Logic (No Prices)
// ==========================================================================
function addToBasket(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = inquiryBasket.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    inquiryBasket.push({
      id: product.id,
      name: product.name,
      categoryName: product.categoryName,
      image: product.image,
      quantity: qty,
    });
  }

  saveBasketToStorage();
  updateBasketUI();
  showToast(`تمت إضافة "${product.name}" لسلة الاستفسار 🌱`);
}

function updateBasketQuantity(productId, newQty) {
  if (newQty <= 0) {
    removeFromBasket(productId);
    return;
  }

  const item = inquiryBasket.find((i) => i.id === productId);
  if (item) {
    item.quantity = newQty;
    saveBasketToStorage();
    updateBasketUI();
  }
}

function removeFromBasket(productId) {
  inquiryBasket = inquiryBasket.filter((i) => i.id !== productId);
  saveBasketToStorage();
  updateBasketUI();
  showToast('تم حذف النبتة من سلة الاستفسار');
}

function clearBasket() {
  if (inquiryBasket.length === 0) return;
  if (confirm('هل أنت متأكد من تفريغ سلة الاستفسار؟')) {
    inquiryBasket = [];
    saveBasketToStorage();
    updateBasketUI();
    showToast('تم تفريغ سلة الاستفسار بالكامل');
  }
}

function updateBasketUI() {
  const totalItemsCount = inquiryBasket.reduce((acc, item) => acc + item.quantity, 0);

  if (cartCountBadge) cartCountBadge.textContent = totalItemsCount;
  if (mBottomCartBadge) mBottomCartBadge.textContent = totalItemsCount;
  if (drawerCartCount) drawerCartCount.textContent = totalItemsCount;
  if (cartTotalQtyEl) cartTotalQtyEl.textContent = `${totalItemsCount} شتلة`;

  [cartCountBadge, mBottomCartBadge].forEach((badge) => {
    if (badge) {
      badge.style.transform = 'scale(1.25)';
      setTimeout(() => {
        badge.style.transform = 'scale(1)';
      }, 200);
    }
  });

  if (!cartItemsList) return;

  if (inquiryBasket.length === 0) {
    cartItemsList.innerHTML = `
      <div class="cart-empty-view">
        <i class="fa-solid fa-basket-shopping"></i>
        <h4>سلة الاستفسار فارغة لتوا!</h4>
        <p>أضف الشتلات اللي تعجبك من الكاتالوج وأرسلها كلها في رسالة واتساب واحدة.</p>
      </div>
    `;
    return;
  }

  cartItemsList.innerHTML = inquiryBasket
    .map(
      (item) => `
      <div class="cart-item-card">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" loading="lazy">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <div class="cart-item-sub">${item.categoryName || 'شتلات مشتل سلسبيل'}</div>
          <div class="cart-item-qty-row">
            <button type="button" class="qty-btn" data-qty-action="dec" data-id="${item.id}" aria-label="إنقاص الكمية">-</button>
            <span class="qty-display">${item.quantity}</span>
            <button type="button" class="qty-btn" data-qty-action="inc" data-id="${item.id}" aria-label="زيادة الكمية">+</button>
          </div>
        </div>
        <button type="button" class="cart-item-remove-btn" data-remove-id="${item.id}" aria-label="حذف النبتة" title="حذف النبتة">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `
    )
    .join('');

  cartItemsList.querySelectorAll('.qty-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-id'));
      const item = inquiryBasket.find((i) => i.id === id);
      if (!item) return;
      const action = btn.getAttribute('data-qty-action');
      updateBasketQuantity(id, action === 'inc' ? item.quantity + 1 : item.quantity - 1);
    });
  });

  cartItemsList.querySelectorAll('.cart-item-remove-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-remove-id'));
      removeFromBasket(id);
    });
  });
}

// ==========================================================================
// 7. WhatsApp Inquiry Generator (No Prices)
// ==========================================================================
function sendInquiryViaWhatsApp() {
  if (inquiryBasket.length === 0) {
    alert('سلة الاستفسار فارغة! اختر شتلات أولاً.');
    return;
  }

  const customerName = orderCustomerName.value.trim();
  const customerPhone = orderCustomerPhone.value.trim();
  const customerAddress = orderCustomerAddress.value.trim();

  if (!customerName) {
    alert('يرجى كتابة اسمك الكريم أولاً.');
    orderCustomerName.focus();
    return;
  }

  if (!customerPhone) {
    alert('يرجى كتابة رقم الهاتف للتواصل معك.');
    orderCustomerPhone.focus();
    return;
  }

  const selectedAreaText = deliveryAreaSelect.options[deliveryAreaSelect.selectedIndex].text;
  const totalQty = inquiryBasket.reduce((acc, item) => acc + item.quantity, 0);

  let message = `السلام عليكم ورحمة الله خوتي في *مشتل سلسبيل (القويعة & طرابلس)* 🌿\n\n`;
  message += `نبي نستفسر عن الأسعار والأحجام المتوفرة للشتلات هذي:\n`;
  message += `-----------------------------\n`;

  inquiryBasket.forEach((item, index) => {
    message += `${index + 1}. *${item.name}* — الكمية المطلوبة: ${item.quantity}\n`;
  });

  message += `-----------------------------\n`;
  message += `🌱 *إجمالي العدد:* ${totalQty} شتلة\n`;
  message += `🚚 *طريقة الاستلام / التوصيل:* ${selectedAreaText}\n\n`;
  message += `👤 *بيانات التواصل:*\n`;
  message += `• الاسم: ${customerName}\n`;
  message += `• الهاتف: ${customerPhone}\n`;
  if (customerAddress) {
    message += `• العنوان التفصيلي: ${customerAddress}\n`;
  }
  message += `\nيرجى موافاتنا بالتفاصيل والأسعار وموعد التوصيل، بارك الله فيكم! 🌿`;

  window.open(buildWhatsAppLink(message), '_blank', 'noopener');
}

// ==========================================================================
// 8. Product Preview Modal (No Prices)
// ==========================================================================
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const waHref = buildSinglePlantInquiryUrl(product);

  modalProductBody.innerHTML = `
    <div class="modal-img-wrap">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-info-col">
      <span class="modal-cat"><i class="fa-solid fa-tag"></i> ${product.categoryName}</span>
      <h3>${product.name}</h3>
      <p style="font-size:0.95rem; color:#4b5563; line-height:1.65; margin-bottom:1rem;">${product.desc}</p>
      
      <div class="modal-care-details">
        <div><i class="fa-solid fa-sun"></i> <span><strong>الإضاءة والشمس:</strong> ${product.sun}</span></div>
        <div><i class="fa-solid fa-droplet"></i> <span><strong>الري والسقي:</strong> ${product.water}</span></div>
        <div><i class="fa-solid fa-hand-holding-heart"></i> <span><strong>نصيحة المشتل:</strong> ${product.care}</span></div>
      </div>

      <div class="modal-actions-stack">
        <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-whatsapp w-100 btn-lg">
          <i class="fa-brands fa-whatsapp"></i> استفسر عن السعر والحجم واتساب
        </a>
        <button type="button" class="btn btn-primary w-100" id="modalAddBasketBtn">
          <i class="fa-solid fa-plus"></i> أضف لسلة الاستفسار
        </button>
      </div>
    </div>
  `;

  const modalAddBtn = document.getElementById('modalAddBasketBtn');
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      addToBasket(product.id);
      closeModals();
    });
  }

  productModalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModals() {
  productModalOverlay.classList.remove('active');
  searchOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ==========================================================================
// 9. Toast Notifications & Drawers
// ==========================================================================
function showToast(message) {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function openCartDrawer() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function openMobileDrawer() {
  mobileDrawer.classList.add('active');
  drawerOverlay.classList.add('active');
  if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileDrawer() {
  mobileDrawer.classList.remove('active');
  drawerOverlay.classList.remove('active');
  if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// ==========================================================================
// 10. Event Listeners & Initialization
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  syncStaticContactLinks();
  loadBasketFromStorage();
  renderProducts();
  updateBasketUI();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCartDrawer);
  if (mBottomCartBtn) mBottomCartBtn.addEventListener('click', openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);

  if (clearCartBtn) clearCartBtn.addEventListener('click', clearBasket);
  if (sendWhatsAppOrderBtn) sendWhatsAppOrderBtn.addEventListener('click', sendInquiryViaWhatsApp);

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModals);
  if (productModalOverlay) {
    productModalOverlay.addEventListener('click', (e) => {
      if (e.target === productModalOverlay) closeModals();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModals();
      closeCartDrawer();
      closeMobileDrawer();
    }
  });

  if (searchToggleBtn) {
    searchToggleBtn.addEventListener('click', () => {
      searchOverlay.classList.add('active');
      if (globalSearchInput) globalSearchInput.focus();
    });
  }
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeModals);
  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeModals();
    });
  }

  if (globalSearchInput) {
    globalSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      if (catalogSearchInput) catalogSearchInput.value = searchQuery;
      if (clearSearchBtn) clearSearchBtn.classList.toggle('active', searchQuery.length > 0);
      renderProducts();
    });
    globalSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        closeModals();
        const catalogSec = document.getElementById('catalog');
        if (catalogSec) catalogSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  document.querySelectorAll('.hint-tag').forEach((tag) => {
    tag.addEventListener('click', () => {
      const query = tag.getAttribute('data-search') || '';
      searchQuery = query;
      if (globalSearchInput) globalSearchInput.value = query;
      if (catalogSearchInput) catalogSearchInput.value = query;
      if (clearSearchBtn) clearSearchBtn.classList.add('active');
      closeModals();
      renderProducts();
      const catalogSec = document.getElementById('catalog');
      if (catalogSec) catalogSec.scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      if (clearSearchBtn) clearSearchBtn.classList.toggle('active', searchQuery.length > 0);
      renderProducts();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchQuery = '';
      if (catalogSearchInput) catalogSearchInput.value = '';
      if (globalSearchInput) globalSearchInput.value = '';
      clearSearchBtn.classList.remove('active');
      renderProducts();
    });
  }

  if (catalogSortSelect) {
    catalogSortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderProducts();
    });
  }

  if (categoryFilterContainer) {
    const pills = categoryFilterContainer.querySelectorAll('.cat-pill');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        currentCategory = pill.getAttribute('data-category');
        renderProducts();
      });
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      currentCategory = 'all';
      searchQuery = '';
      if (catalogSearchInput) catalogSearchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.classList.remove('active');

      const pills = categoryFilterContainer.querySelectorAll('.cat-pill');
      pills.forEach((p) => p.classList.remove('active'));
      if (pills[0]) pills[0].classList.add('active');

      renderProducts();
    });
  }

  // Care Tips Accordion
  const tipItems = document.querySelectorAll('.tip-item');
  tipItems.forEach((item) => {
    const header = item.querySelector('.tip-header');
    header.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      tipItems.forEach((i) => {
        i.classList.remove('active');
        const h = i.querySelector('.tip-header');
        if (h) h.setAttribute('aria-expanded', 'false');
      });
      if (!wasActive) {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // FAQ Accordion
  const faqCards = document.querySelectorAll('.faq-card');
  faqCards.forEach((card) => {
    const trigger = card.querySelector('.faq-trigger');
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      faqCards.forEach((c) => {
        c.classList.remove('active');
        c.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isExpanded) {
        card.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Smooth scroll sync for bottom nav items
  const bottomLinks = document.querySelectorAll('.m-bottom-link[href^="#"]');
  window.addEventListener('scroll', () => {
    let currentId = '';
    const sections = ['hero', 'catalog', 'location-section'];
    sections.forEach((secId) => {
      const sec = document.getElementById(secId);
      if (sec) {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) {
          currentId = secId;
        }
      }
    });

    bottomLinks.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      if (href === currentId) {
        bottomLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });
});
