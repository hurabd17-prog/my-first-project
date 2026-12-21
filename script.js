const products = [
  // المشروبات الساخنة
  ['nescafe', 'نسكافيه', 4000, 'hot', '☕'],
  ['hot-cappuccino', 'كابتشينو', 4000, 'hot', '☕'],
  ['flat-white', 'فلات وايت', 4500, 'hot', '☕'],
  ['cortado', 'كورتادو', 4000, 'hot', '☕'],
  ['hot-chocolate', 'هوت شوكليت', 4000, 'hot', '🍫'],
  ['mocha', 'موكا', 5000, 'hot', '☕'],
  ['caramel-macchiato', 'كراميل مكياتو', 4500, 'hot', '🍯'],
  ['turkish-coffee', 'قهوة تركية', 2000, 'hot', '☕'],
  ['french-coffee', 'قهوة فرنسية', 4000, 'hot', '☕'],
  ['espresso', 'إسبريسو', 3000, 'hot', '☕'],
  ['ristretto', 'ريستريتو', 3500, 'hot', '☕'],
  ['espresso-macchiato', 'إسبريسو ميكاتو', 4000, 'hot', '☕'],
  ['lungo', 'لونغو', 4000, 'hot', '☕'],
  ['americano', 'أمريكانو', 4000, 'hot', '☕'],

  // القهوة الباردة
  ['iced-vanilla-latte', 'آيس لاتيه فانيلا', 4500, 'cold-coffee', '🧊'],
  ['iced-caramel-latte', 'آيس لاتيه كراميل', 4500, 'cold-coffee', '🧊'],
  ['iced-hazelnut-latte', 'آيس لاتيه بندق', 4500, 'cold-coffee', '🧊'],
  ['iced-spanish-latte', 'آيس لاتيه سبانش', 4500, 'cold-coffee', '🧊'],
  ['iced-coconut-latte', 'آيس لاتيه جوز الهند', 4500, 'cold-coffee', '🥥'],
  ['iced-caramel-macchiato', 'آيس كراميل مكياتو', 4500, 'cold-coffee', '🧊'],
  ['iced-chocolate', 'آيس شوكليت', 4500, 'cold-coffee', '🍫'],
  ['iced-mocha', 'آيس موكا', 5000, 'cold-coffee', '🧊'],
  ['ice-americano', 'آيس أمريكانو', 5000, 'cold-coffee', '🧋'],

  // السموذيات
  ['mango-smoothie', 'سموذي مانجو', 5000, 'smoothies', '🥭'],
  ['strawberry-smoothie', 'سموذي فراولة', 5000, 'smoothies', '🍓'],
  ['blueberry-smoothie', 'سموذي توت أزرق', 5000, 'smoothies', '🫐'],
  ['mango-strawberry-smoothie', 'سموذي مانجو وفراولة (ميكس)', 5000, 'smoothies', '🍓'],
  ['passion-smoothie', 'سموذي باشن فروت', 5000, 'smoothies', '🍹'],
  ['passion-strawberry-smoothie', 'سموذي باشن فروت ستروبيري', 5000, 'smoothies', '🍓'],
  ['tropical-smoothie', 'سموذي تروبيكال', 5000, 'smoothies', '🍍'],

  // الفرابيه
  ['frappe-vanilla-blueberry', 'فرابيه فانيلا بلو بيري', 5000, 'frappe', '🫐'],
  ['frappe-strawberry', 'فرابيه فراولة', 5000, 'frappe', '🍓'],
  ['frappe-pistachio', 'فرابيه بستاشيو', 5000, 'frappe', '🥤'],
  ['frappe-lotus', 'فرابيه لوتس', 5000, 'frappe', '🍪'],
  ['frappe-mocha', 'فرابيه موكا', 5000, 'frappe', '🥤'],
  ['frappe-white-mocha', 'فرابيه وايت موكا', 5000, 'frappe', '🥤'],
  ['frappe-caramel', 'فرابيه كراميل', 5000, 'frappe', '🍯'],

  // الموهيتو
  ['mojito-strawberry', 'موهيتو فراولة', 5000, 'mojito', '🍓'],
  ['mojito-blueberry', 'موهيتو توت أزرق', 5000, 'mojito', '🫐'],
  ['mojito-summer-fresh', 'موهيتو سمر فرش', 5000, 'mojito', '🍋'],
  ['mojito-mango', 'موهيتو مانجو', 5000, 'mojito', '🥭'],
  ['mojito-pomegranate', 'موهيتو رمان', 5000, 'mojito', '🍹'],
  ['mojito-passion', 'موهيتو باشن فروت', 5000, 'mojito', '🍹']
].map(([id, name, price, category, icon]) => ({
  id,
  name,
  price,
  category,
  icon
}));


// ===== English names (عدّل أي اسم من هنا) =====
const EN_NAMES = {
  'nescafe': 'Nescafé', 'hot-cappuccino': 'Cappuccino', 'flat-white': 'Flat White', 'cortado': 'Cortado',
  'hot-chocolate': 'Hot Chocolate', 'mocha': 'Mocha', 'caramel-macchiato': 'Caramel Macchiato',
  'turkish-coffee': 'Turkish Coffee', 'french-coffee': 'French Coffee', 'espresso': 'Espresso',
  'ristretto': 'Ristretto', 'espresso-macchiato': 'Espresso Macchiato', 'lungo': 'Lungo', 'americano': 'Americano',
  'iced-vanilla-latte': 'Iced Vanilla Latte', 'iced-caramel-latte': 'Iced Caramel Latte',
  'iced-hazelnut-latte': 'Iced Hazelnut Latte', 'iced-spanish-latte': 'Iced Spanish Latte',
  'iced-coconut-latte': 'Iced Coconut Latte', 'iced-caramel-macchiato': 'Iced Caramel Macchiato',
  'iced-chocolate': 'Iced Chocolate', 'iced-mocha': 'Iced Mocha', 'ice-americano': 'Iced Americano',
  'mango-smoothie': 'Mango Smoothie', 'strawberry-smoothie': 'Strawberry Smoothie',
  'blueberry-smoothie': 'Blueberry Smoothie', 'mango-strawberry-smoothie': 'Mango & Strawberry Smoothie (Mix)',
  'passion-smoothie': 'Passion Fruit Smoothie', 'passion-strawberry-smoothie': 'Passion Fruit Strawberry Smoothie',
  'tropical-smoothie': 'Tropical Smoothie',
  'frappe-vanilla-blueberry': 'Vanilla Blueberry Frappé', 'frappe-strawberry': 'Strawberry Frappé',
  'frappe-pistachio': 'Pistachio Frappé', 'frappe-lotus': 'Lotus Frappé', 'frappe-mocha': 'Mocha Frappé',
  'frappe-white-mocha': 'White Mocha Frappé', 'frappe-caramel': 'Caramel Frappé',
  'mojito-strawberry': 'Strawberry Mojito', 'mojito-blueberry': 'Blueberry Mojito',
  'mojito-summer-fresh': 'Summer Fresh Mojito', 'mojito-mango': 'Mango Mojito',
  'mojito-pomegranate': 'Pomegranate Mojito', 'mojito-passion': 'Passion Fruit Mojito'
};

// ===== Interface text =====
const T = {
  ar: {
    nav_home: 'الرئيسية', nav_home_s: 'Home', nav_menu: 'المنيو', nav_menu_s: 'Menu',
    nav_story: 'قصتنا', nav_story_s: 'Our Story', nav_visit: 'زورونا', nav_visit_s: 'Visit Us',
    hero_copy: 'قهوة مميزة .. لأوقات أجمل', order: 'اطلب الآن', arrow: '←', discover: 'اكتشف المكان',
    pickup_label: 'اختر طريقة الاستلام:', pickup_active: '✓ استلام من الكافية',
    delivery: 'نوفرلك توصيل للمنزل', unavail: '(غير متاح حالياً)',
    menu_title: 'قائمة المنيو', menu_title_s: 'Our Menu',
    tab_all: 'الكل', tab_hot: 'المشروبات الساخنة', 'tab_cold-coffee': 'القهوة الباردة',
    tab_smoothies: 'السموذيات', tab_frappe: 'الفرابيه', tab_mojito: 'الموهيتو',
    story_title: 'قصتنا', story_sub: 'Our Story',
    story_p: 'في CAFE DAR 27 نؤمن أن القهوة أكثر من مجرد مشروب .. إنها تجربة مليئة بالراحة والهدوء والتميز.',
    story_btn: 'تعرف على قصتنا',
    hours_h: 'ساعات العمل', hours_daily: 'كل الأيام', hours_daily_t: '8:00 صباحاً – 1:00 ليلاً',
    hours_fri: 'الجمعة', hours_fri_t: '2:00 ظهراً – 1:00 ليلاً', location_h: 'موقعنا', location_v: 'بغداد، العراق', follow: 'تابعونا',
    f_contact: 'تواصل معنا', newsletter: '✉ اشترك في نشرتنا',
    cart_label: 'السلة', drawer_kicker: 'طلبك', drawer_title: 'سلة الطلب',
    cart_empty_p: 'سلتك فارغة حالياً، اختار شي تحبه من المنيو.', see_menu: 'شوف المنيو ←',
    total: 'المجموع', order_note: 'هذه معاينة للمنيو. إرسال الطلب والدفع الإلكتروني غير مفعّلين حالياً.',
    review: 'مراجعة الطلب', currency: 'د.ع', each: 'للحبة',
    added: n => `انضاف ${n} للسلة`,
    review_toast: 'إرسال الطلب يحتاج ربط الموقع بخادم لاحقاً'
  },
  en: {
    nav_home: 'Home', nav_home_s: 'الرئيسية', nav_menu: 'Menu', nav_menu_s: 'المنيو',
    nav_story: 'Our Story', nav_story_s: 'قصتنا', nav_visit: 'Visit Us', nav_visit_s: 'زورونا',
    hero_copy: 'Great coffee .. for better moments', order: 'Order Now', arrow: '→', discover: 'Discover the Place',
    pickup_label: 'Choose pickup method:', pickup_active: '✓ Pickup from the cafe',
    delivery: 'Home delivery', unavail: '(currently unavailable)',
    menu_title: 'Our Menu', menu_title_s: 'قائمة المنيو',
    tab_all: 'All', tab_hot: 'Hot Drinks', 'tab_cold-coffee': 'Iced Coffee',
    tab_smoothies: 'Smoothies', tab_frappe: 'Frappé', tab_mojito: 'Mojito',
    story_title: 'Our Story', story_sub: 'قصتنا',
    story_p: 'At CAFE DAR 27 we believe coffee is more than a drink .. it is an experience full of comfort, calm and distinction.',
    story_btn: 'Learn our story',
    hours_h: 'Working Hours', hours_daily: 'Every day', hours_daily_t: '8:00 AM – 1:00 AM',
    hours_fri: 'Friday', hours_fri_t: '2:00 PM – 1:00 AM', location_h: 'Location', location_v: 'Baghdad, Iraq', follow: 'Follow Us',
    f_contact: 'Contact Us', newsletter: '✉ Subscribe to our newsletter',
    cart_label: 'Cart', drawer_kicker: 'YOUR ORDER', drawer_title: 'Your Cart',
    cart_empty_p: 'Your cart is empty. Pick something you like from the menu.', see_menu: 'See the menu →',
    total: 'Total', order_note: 'This is a menu preview. Order submission and online payment are not enabled yet.',
    review: 'Review order', currency: 'IQD', each: 'each',
    added: n => `${n} added to cart`,
    review_toast: 'Submitting orders needs a server connection (coming later)'
  }
};

let lang = 'ar';
try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'ar'; } catch (e) {}
const t = key => T[lang][key];
const pname = item => lang === 'en' ? (EN_NAMES[item.id] || item.name) : item.name;

const cart = new Map();
const productGrid = document.querySelector('#productGrid');
const money = amount =>
  `${new Intl.NumberFormat('en-US').format(amount)} ${t('currency')}`;

function renderProducts(category = 'all') {
  const visible = category === 'all'
    ? products
    : products.filter(item => item.category === category);

  productGrid.innerHTML = visible.map(item => `
    <article class="product-card">
      <div class="product-media">
        <span aria-hidden="true">${item.icon}</span>
        <img src="images/products/${item.id}.jpg" alt="${pname(item)}"
             loading="lazy" onerror="this.remove()">
      </div>
      <div class="product-body">
        <div>
          <h3>${pname(item)}</h3>
          <span class="product-price">${money(item.price)}</span>
        </div>
        <button class="add-button" data-add="${item.id}"
          aria-label="أضف ${pname(item)} إلى السلة">+</button>
      </div>
    </article>
  `).join('');
}

function updateCart() {
  const entries = [...cart.entries()].map(([id, qty]) => ({
    item: products.find(product => product.id === id),
    qty
  }));

  const count = entries.reduce((sum, row) => sum + row.qty, 0);
  const total = entries.reduce(
    (sum, row) => sum + row.item.price * row.qty,
    0
  );

  document.querySelector('#cartCount').textContent = count;
  document.querySelector('#cartEmpty').hidden = count > 0;
  document.querySelector('#cartSummary').hidden = count === 0;

  document.querySelector('#cartItems').innerHTML = entries.map(({item, qty}) => `
    <div class="cart-row">
      <div>
        <h3>${pname(item)}</h3>
        <small>${money(item.price)} ${t('each')}</small>
        <div class="quantity-control">
          <button data-qty="${item.id}" data-change="-1"
            aria-label="حذف واحدة من ${pname(item)}">−</button>
          <span>${qty}</span>
          <button data-qty="${item.id}" data-change="1"
            aria-label="إضافة واحدة من ${pname(item)}">+</button>
        </div>
      </div>
      <span class="row-price">${money(item.price * qty)}</span>
    </div>
  `).join('');

  document.querySelector('#cartSubtotal').textContent = money(total);
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 1900);
}

function openCart() {
  document.body.classList.add('drawer-open');
  document.querySelector('#cartDrawer').setAttribute('aria-hidden', 'false');
}

function closeCart() {
  document.body.classList.remove('drawer-open');
  document.querySelector('#cartDrawer').setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.category-tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.category-tab').forEach(tab => {
      tab.classList.toggle('active', tab === button);
      tab.setAttribute('aria-selected', tab === button ? 'true' : 'false');
    });

    renderProducts(button.dataset.category);
  });
});

productGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;

  const id = button.dataset.add;
  cart.set(id, (cart.get(id) || 0) + 1);
  updateCart();

  const product = products.find(item => item.id === id);
  showToast(t('added')(pname(product)));
});

document.querySelector('#cartItems').addEventListener('click', event => {
  const button = event.target.closest('[data-qty]');
  if (!button) return;

  const id = button.dataset.qty;
  const next = (cart.get(id) || 0) + Number(button.dataset.change);

  if (next <= 0) {
    cart.delete(id);
  } else {
    cart.set(id, next);
  }

  updateCart();
});

document.querySelector('#cartFab').addEventListener('click', openCart);
document.querySelector('#closeDrawer').addEventListener('click', closeCart);
document.querySelector('#drawerBackdrop').addEventListener('click', closeCart);

document.querySelectorAll('[data-scroll-menu]').forEach(button => {
  button.addEventListener('click', () => {
    closeCart();
    document.querySelector('#menu').scrollIntoView({behavior: 'smooth'});
    document.querySelector('#mainNav').classList.remove('open');
  });
});

document.querySelector('#reviewOrder').addEventListener('click', () => {
  showToast(t('review_toast'));
});

document.querySelector('#menuToggle').addEventListener('click', event => {
  const nav = document.querySelector('#mainNav');
  const expanded = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(expanded));
});

document.querySelectorAll('#mainNav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('#mainNav').classList.remove('open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

function applyLang(next) {
  if (next) {
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = T[lang][el.dataset.i18n];
    if (typeof value === 'string') el.textContent = value;
  });
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  const activeTab = document.querySelector('.category-tab.active');
  renderProducts(activeTab ? activeTab.dataset.category : 'all');
  updateCart();
  document.dispatchEvent(new Event('langchange'));
}

document.querySelectorAll('[data-lang]').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

applyLang();


/* ============================================================
   قسم المشروبات المميزة (مربوط بأسماء المنيو، وبيتغير مع اللغة)
   لتغيير المشروبات: عدّل id (نفس id المنيو) والوصف والألوان
   ============================================================ */
(() => {
  const picks = [
    { id: 'iced-caramel-macchiato', c1: '#b9783a', c2: '#2a170a', fx: ['🫘', '🍯', '🧊'],
      ar: 'إسبريسو غني مع حليب كريمي وكراميل ناعم وكثير ثلج.',
      en: 'Rich espresso with creamy milk, smooth caramel and plenty of ice.' },
    { id: 'mojito-pomegranate', c1: '#b3173d', c2: '#2a0710', fx: ['🍃', '🧊', '💧'],
      ar: 'موهيتو منعش بالرمان والثلج والنعناع الطازج.',
      en: 'A refreshing mojito with pomegranate, ice and fresh mint.' },
    { id: 'frappe-lotus', c1: '#c0873f', c2: '#2e1b08', fx: ['🍪', '🍯', '✨'],
      ar: 'فرابيه كريمي بنكهة اللوتس مع كريمة وصوص كراميل.',
      en: 'Creamy lotus frappé topped with whipped cream and caramel sauce.' },
    { id: 'tropical-smoothie', c1: '#f08a2c', c2: '#3a1d05', fx: ['🍍', '🥭', '🍊'],
      ar: 'سموذي بنكهات الفواكه الاستوائية بطبقات ملونة.',
      en: 'A layered smoothie bursting with tropical fruit flavours.' },
    { id: 'frappe-pistachio', c1: '#7da83c', c2: '#14200a', fx: ['🌿', '❄️', '✨'],
      ar: 'فرابيه بستاشيو ناعم مع كريمة وقطع فستق.',
      en: 'Smooth pistachio frappé with whipped cream and pistachio pieces.' },
    { id: 'hot-cappuccino', c1: '#a8734a', c2: '#1f130c', fx: ['☕', '🫘', '✨'],
      ar: 'كابتشينو كلاسيكي برغوة حليب ناعمة.',
      en: 'A classic cappuccino with silky milk foam.' },
  ];

  const sec = document.getElementById('showcase');
  if (!sec) return;
  const $ = id => document.getElementById(id);
  const stage = $('scStage'), img = $('scImg'), fl = $('floaters'), dots = $('scDots');
  let i = 0, busy = false;

  drinks_dots();
  function drinks_dots() {
    picks.forEach((_, n) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', n + 1);
      b.onclick = () => go(n, n > i ? 'next' : 'prev');
      dots.appendChild(b);
    });
  }

  function texts() {
    const d = picks[i];
    const item = products.find(p => p.id === d.id);
    const main = pname(item);
    const other = lang === 'en' ? item.name : (EN_NAMES[item.id] || '');
    img.alt = main;
    $('scName').textContent = main;
    $('scEn').textContent = other;
    $('scDesc').textContent = d[lang] || d.ar;
  }

  function fill() {
    const d = picks[i];
    sec.style.setProperty('--c1', d.c1);
    sec.style.setProperty('--c2', d.c2);
    img.src = `images/showcase/${d.id}.png`;
    texts();
    [...dots.children].forEach((b, n) => b.classList.toggle('active', n === i));
    fl.innerHTML = '';
    for (let k = 0; k < 16; k++) {
      const s = document.createElement('span');
      s.textContent = d.fx[k % d.fx.length];
      s.style.left = Math.random() * 100 + '%';
      s.style.fontSize = 18 + Math.random() * 30 + 'px';
      s.style.animationDuration = 7 + Math.random() * 8 + 's';
      s.style.animationDelay = -Math.random() * 12 + 's';
      fl.appendChild(s);
    }
  }

  function go(n, dir) {
    if (busy || n === i) return;
    busy = true;
    stage.className = 'sc-stage out-' + dir;
    setTimeout(() => {
      i = (n + picks.length) % picks.length;
      fill();
      stage.className = 'sc-stage in-' + dir;
      setTimeout(() => { stage.className = 'sc-stage'; busy = false; }, 600);
    }, 350);
  }
  const next = () => go((i + 1) % picks.length, 'next');
  const prev = () => go((i - 1 + picks.length) % picks.length, 'prev');

  $('scNext').onclick = next; $('scPrev').onclick = prev;

  // سوايب باللمس والماوس
  let x0 = null;
  sec.addEventListener('pointerdown', e => { x0 = e.clientX; });
  sec.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  });
  addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') next();
    if (e.key === 'ArrowRight') prev();
  });

  // تغيير اللغة يحدّث الاسم والوصف
  document.addEventListener('langchange', texts);

  // تشغيل تلقائي، يوقف إذا المستخدم لمس القسم
  let auto = setInterval(next, 7000);
  sec.addEventListener('pointerdown', () => clearInterval(auto), { once: true });

  fill();
})();


/* ============================================================
   الحركات: سلايد الهيرو + الظهور عند التمرير + Parallax
   ============================================================ */

/* 1) سلايد شو الهيرو */
(() => {
  const slides = document.querySelectorAll('.hero-slides .slide');
  if (!slides.length) return;
  let i = 0;
  // frame مزدوج حتى تبدأ حركة التكبير على أول صورة
  requestAnimationFrame(() => requestAnimationFrame(() => slides[0].classList.add('active')));
  if (slides.length < 2) return;
  setInterval(() => {
    slides[i].classList.remove('active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('active');
  }, 6500);
})();

/* 2) الظهور عند التمرير (يشتغل حتى على الكاردات اللي تنرسم بالـ JS) */
(() => {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });

  const watch = () => document.querySelectorAll(
    '.product-card:not(.reveal), .story-card:not(.reveal), .visit-card:not(.reveal), .menu-title:not(.reveal)'
  ).forEach(el => { el.classList.add('reveal'); io.observe(el); });

  watch();
  const grid = document.getElementById('productGrid');
  if (grid) new MutationObserver(watch).observe(grid, { childList: true });
})();

/* 3) Parallax خفيف لصورة القصة */
(() => {
  const img = document.querySelector('.story-img');
  if (!img) return;
  const update = () => {
    const r = img.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const max = r.height * 0.04;
    const y = Math.max(-max, Math.min(max, (r.top - innerHeight / 2) * -0.04));
    img.style.transform = `translateY(${y}px) scale(1.1)`;
  };
  addEventListener('scroll', update, { passive: true });
  update();
})();
