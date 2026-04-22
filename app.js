/* ============================================================
   THE GLAM MART — app.js
   Frontend Logic: Products, Cart, Checkout, WhatsApp, Firebase
   ============================================================ */

'use strict';

// ── Hero slideshow images (Unsplash - beauty/makeup/perfume themed) ──
const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600&q=80',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600&q=80',
  'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=1600&q=80',
  'https://images.unsplash.com/photo-1560472355-536de3962603?w=1600&q=80',
  'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1600&q=80',
  'https://images.unsplash.com/photo-1583241475880-083f84372725?w=1600&q=80',
  'https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=1600&q=80',
  'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=1600&q=80',
  'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1600&q=80',
  'https://images.unsplash.com/photo-1458671374951-41a83a1c6d3b?w=1600&q=80',
  'https://images.unsplash.com/photo-1586495777744-4e6232bf5e6b?w=1600&q=80',
  'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=1600&q=80',
  'https://images.unsplash.com/photo-1599733595230-5214b6918074?w=1600&q=80',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1600&q=80',
  'https://images.unsplash.com/photo-1503328427499-d92d1ac3d174?w=1600&q=80',
  'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=1600&q=80',
  'https://images.unsplash.com/photo-1549319114-d67887c51aed?w=1600&q=80',
  'https://images.unsplash.com/photo-1614159617623-4e0f1e43e5b3?w=1600&q=80',
  'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=1600&q=80',
  'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1600&q=80',
];

// ── Product Data ──────────────────────────────────────────
const PRODUCTS = [
  // ── FACE WASH ────────────────────────────────────────────
  { id:'GM1001', name:'Strawberry Face Wash', category:'Face Wash', price:320, oldPrice:400, img:'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80', badge:'Hot', colors:['#FF9999','#FF6B6B'], rating:4.8, reviews:124, stock:50, desc:'Gentle strawberry-infused face wash for soft, glowing skin. 150ml.' },
  { id:'GM1002', name:'Almond & Honey Face Wash', category:'Face Wash', price:280, img:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80', badge:'New', colors:['#D4AF37','#C8A96E'], rating:4.7, reviews:98, stock:40, desc:'Nourishing almond & honey formula for deep cleansing.' },
  { id:'GM1003', name:'Cucumber Face Wash', category:'Face Wash', price:260, oldPrice:320, img:'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80', badge:'Sale', colors:['#7EC8A4','#5BAF85'], rating:4.5, reviews:76, stock:35, desc:'Cooling cucumber face wash to refresh and hydrate skin.' },
  { id:'GM1004', name:'Lemon Face Wash', category:'Face Wash', price:240, img:'https://images.unsplash.com/photo-1592945403407-9caf930b8af4?w=600&q=80', colors:['#F5E642','#E8D940'], rating:4.6, reviews:65, stock:30, desc:'Brightening lemon face wash for radiant, clear skin.' },
  { id:'GM1005', name:'Charcoal Face Wash', category:'Face Wash', price:350, oldPrice:420, img:'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80', badge:'Hot', colors:['#1A1A1A','#333'], rating:4.9, reviews:203, stock:25, desc:'Deep detox charcoal face wash to draw out impurities.' },
  { id:'GM1006', name:'Himalaya Brightening Face Wash', category:'Face Wash', price:380, img:'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=600&q=80', badge:'Beauty', colors:['#fff','#f8f8f8'], rating:4.7, reviews:89, stock:45, desc:'Himalaya herbal brightening formula for even skin tone.' },
  { id:'GM1007', name:'Mixed Fruit Face Wash', category:'Face Wash', price:290, img:'https://images.unsplash.com/photo-1583241475882-083f84372725?w=600&q=80', colors:['#FF6B6B','#FFB347','#7EC8A4'], rating:4.5, reviews:54, stock:38, desc:'Fruity blend face wash for fresh, fruity-clean skin.' },

  // ── CLEANSERS ─────────────────────────────────────────────
  { id:'GM1008', name:'Cleansing Milk (Q-RIQ)', category:'Cleansers', price:450, img:'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80', badge:'New', colors:['#fff','#f0e6d3'], rating:4.8, reviews:67, stock:20, desc:'Gentle Q-RIQ cleansing milk to remove makeup and impurities.' },
  { id:'GM1009', name:"Pond's Cleansing Milk", category:'Cleansers', price:420, oldPrice:500, img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', badge:'Sale', colors:['#fff','#f5f5f5'], rating:4.6, reviews:145, stock:30, desc:"Pond's classic cleansing milk for clean, soft skin." },

  // ── WIPES ─────────────────────────────────────────────────
  { id:'GM1010', name:'NaNa Wipes (Pack of 20)', category:'Wipes', price:180, img:'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80', badge:'Hot', colors:['#FFB6C1','#FF9CC2'], rating:4.7, reviews:211, stock:100, desc:'Soft baby-safe NaNa wipes for face and body. Pack of 20.' },

  // ── SKIN CARE / CREAMS ────────────────────────────────────
  { id:'GM1011', name:'Cool Beauty Cream', category:'Skin Care', price:380, img:'https://images.unsplash.com/photo-1614159617623-4e0f1e43e5b3?w=600&q=80', badge:'Beauty', colors:['#fff','#e8e8ff'], rating:4.5, reviews:88, stock:42, desc:'Cooling beauty cream for a refreshed, glowing complexion.' },
  { id:'GM1012', name:'Grape Seed Cream', category:'Skin Care', price:420, oldPrice:520, img:'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&q=80', badge:'Sale', colors:['#9B59B6','#7D3C98'], rating:4.7, reviews:73, stock:28, desc:'Antioxidant-rich grape seed cream for youthful, hydrated skin.' },
  { id:'GM1013', name:'All Days Beauty Cream', category:'Skin Care', price:350, img:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80', colors:['#FFDAB9','#FFE4C4'], rating:4.4, reviews:59, stock:35, desc:'All-day moisturizing beauty cream for soft, smooth skin.' },
  { id:'GM1014', name:'Whitening Cream EVA', category:'Whitening Creams', price:490, oldPrice:600, img:'https://images.unsplash.com/photo-1599733595230-5214b6918074?w=600&q=80', badge:'Hot', colors:['#fff','#f0f0f0'], rating:4.6, reviews:132, stock:22, desc:'EVA advanced whitening cream for brighter, even skin tone.' },

  // ── SCRUBS / BLEACH ───────────────────────────────────────
  { id:'GM1015', name:'Apricot & Peach Scrub', category:'Skin Care', price:320, img:'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=600&q=80', badge:'New', colors:['#FFDAB9','#FFA07A'], rating:4.8, reviews:96, stock:40, desc:'Exfoliating apricot & peach scrub for silky smooth skin.' },
  { id:'GM1016', name:'Berry Scrub', category:'Skin Care', price:310, img:'https://images.unsplash.com/photo-1586495777744-4e6232bf5e6b?w=600&q=80', colors:['#E91E8C','#C2185B'], rating:4.6, reviews:71, stock:33, desc:'Vitamin-rich berry scrub for exfoliated, glowing skin.' },
  { id:'GM1017', name:'Pomegranate Bleach', category:'Skin Care', price:360, img:'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&q=80', badge:'Beauty', colors:['#DC143C','#B22222'], rating:4.5, reviews:63, stock:25, desc:'Natural pomegranate bleach for a bright, radiant face.' },
  { id:'GM1018', name:'Hand & Foot Bleach', category:'Skin Care', price:280, img:'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=600&q=80', colors:['#fff','#f8f8f8'], rating:4.4, reviews:48, stock:30, desc:'Gentle bleach formula for brightening hands and feet.' },
  { id:'GM1019', name:'Cherry Bleach', category:'Skin Care', price:340, img:'https://images.unsplash.com/photo-1583241475880-083f84372725?w=600&q=80', badge:'New', colors:['#DC143C','#FF6B81'], rating:4.7, reviews:82, stock:27, desc:'Cherry-infused bleach cream for a naturally fair glow.' },

  // ── MASKS / TREATMENTS ────────────────────────────────────
  { id:'GM1020', name:'Korean Sheet Mask', category:'Skin Care', price:250, img:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80', badge:'Hot', colors:['#fff','#e8f4f8'], rating:4.9, reviews:287, stock:200, desc:'K-beauty sheet mask for deep hydration and glass skin effect.' },
  { id:'GM1021', name:'24K Gold Mask', category:'Skin Care', price:580, oldPrice:720, img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80', badge:'Luxury', colors:['#D4AF37','#FFD700'], rating:4.9, reviews:156, stock:15, desc:'Luxurious 24K gold peel-off mask for radiant, firm skin.' },
  { id:'GM1022', name:'Acne Drying Serum', category:'Skin Care', price:480, img:'https://images.unsplash.com/photo-1555708982-8645ec9ce3cc?w=600&q=80', badge:'New', colors:['#e8f4f8','#b8d4e8'], rating:4.7, reviews:103, stock:35, desc:'Fast-acting acne drying serum to clear blemishes overnight.' },
  { id:'GM1023', name:'Acne Lotion (7.5ml)', category:'Skin Care', price:220, img:'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80', colors:['#fff','#f5f5f5'], rating:4.5, reviews:78, stock:50, desc:'Targeted acne lotion for spot treatment. 7.5ml.' },

  // ── SUNBLOCK ──────────────────────────────────────────────
  { id:'GM1024', name:'Sunblock Moisturizer SPF50', category:'Sunblock', price:520, oldPrice:650, img:'https://images.unsplash.com/photo-1503328427499-d92d1ac3d174?w=600&q=80', badge:'Hot', colors:['#fff','#fffde7'], rating:4.8, reviews:189, stock:38, desc:'SPF50 sunblock + moisturizer for daily UV protection.' },

  // ── POWDERS ───────────────────────────────────────────────
  { id:'GM1025', name:'Cool Powder', category:'Powders', price:180, img:'https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=600&q=80', badge:'New', colors:['#fff','#f0f0f0'], rating:4.4, reviews:55, stock:60, desc:'Lightweight cool setting powder for matte skin.' },
  { id:'GM1026', name:'Prickly Heat Powder', category:'Powders', price:160, img:'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80', colors:['#fff','#e8f5e9'], rating:4.3, reviews:44, stock:80, desc:'Soothing prickly heat powder for hot summer days.' },

  // ── SHAMPOOS ──────────────────────────────────────────────
  { id:'GM1027', name:'Onion Shampoo', category:'Shampoos', price:450, img:'https://images.unsplash.com/photo-1560472355-536de3962603?w=600&q=80', badge:'Hot', colors:['#D4AC0D','#B7950B'], rating:4.8, reviews:234, stock:55, desc:'Onion extract shampoo to reduce hair fall and boost growth.' },
  { id:'GM1028', name:'Shikakai Shampoo', category:'Shampoos', price:380, img:'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80', badge:'New', colors:['#8B4513','#A0522D'], rating:4.6, reviews:87, stock:42, desc:'Traditional shikakai formula for strong, shiny hair.' },
  { id:'GM1029', name:'Rice Shampoo', category:'Shampoos', price:420, oldPrice:520, img:'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&q=80', badge:'Sale', colors:['#fff','#f5f5dc'], rating:4.7, reviews:118, stock:38, desc:'Rice water-infused shampoo for smoother, silkier hair.' },
  { id:'GM1030', name:'Amla Shampoo', category:'Shampoos', price:360, img:'https://images.unsplash.com/photo-1549319114-d67887c51aed?w=600&q=80', colors:['#228B22','#1B6B1B'], rating:4.5, reviews:72, stock:45, desc:'Vitamin C-rich amla shampoo for lustrous, healthy hair.' },

  // ── MAKEUP ────────────────────────────────────────────────
  { id:'GM1031', name:'Makeup Fixer Spray', category:'Makeup', price:680, oldPrice:850, img:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80', badge:'Hot', colors:['#C8A96E','#D4AF37'], rating:4.9, reviews:312, stock:30, desc:'Long-lasting makeup fixer spray to set your look all day.' },
  { id:'GM1032', name:'Pink Hair Brush', category:'Makeup', price:380, img:'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=600&q=80', badge:'New', colors:['#FFB6C1','#FF69B4'], rating:4.6, reviews:92, stock:50, desc:'Professional pink hair styling brush with soft bristles.' },
  { id:'GM1033', name:'Finger Wax Lemon', category:'Skin Care', price:290, img:'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80', colors:['#F5E642','#FFD700'], rating:4.4, reviews:61, stock:35, desc:'Easy-to-use lemon finger wax for smooth, hair-free skin.' },

  // ── PERFUMES / BODY MIST ──────────────────────────────────
  { id:'GM1034', name:'Secret Love Body Mist', category:'Perfumes', price:750, oldPrice:950, img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', badge:'Luxury', colors:['#FFB6C1','#FF69B4','#C8A96E'], rating:4.9, reviews:278, stock:25, desc:'Romantic Secret Love body mist with warm floral fragrance.' },

  // ── BODY CARE ─────────────────────────────────────────────
  { id:'GM1035', name:'Arq-e-Gulab (Rose Water)', category:'Body Care', price:220, img:'https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=600&q=80', badge:'New', colors:['#FFB6C1','#FF9CC2'], rating:4.8, reviews:167, stock:70, desc:'Pure traditional rose water (Arq-e-Gulab) for skin & hair.' },
];

// ── Categories ────────────────────────────────────────────
const CATEGORIES = [
  { name:'All', icon:'✨' },
  { name:'Skin Care', icon:'🌿' },
  { name:'Makeup', icon:'💄' },
  { name:'Face Wash', icon:'🧴' },
  { name:'Cleansers', icon:'🫧' },
  { name:'Whitening Creams', icon:'💧' },
  { name:'Wipes', icon:'🧻' },
  { name:'Sunblock', icon:'☀️' },
  { name:'Powders', icon:'💨' },
  { name:'Shampoos', icon:'🌿' },
  { name:'Body Care', icon:'🌸' },
  { name:'Perfumes', icon:'🌹' },
  { name:'Baby Items', icon:'👶' },
  { name:'Jewelry', icon:'💎' },
  { name:'Household', icon:'🏠' },
  { name:'Clothes', icon:'👗' },
  { name:'Stationery', icon:'📝' },
  { name:'Food Items', icon:'🍯' },
];

// ── State ─────────────────────────────────────────────────
let cart          = JSON.parse(localStorage.getItem('glamCart') || '[]');
let activeFilter  = 'All';
let visibleCount  = 12;
let selectedPayment = 'JazzCash';
let selectedPayType = 'Full Payment';
let quickViewProduct = null;
let heroSlideIndex  = 0;
let heroTimer       = null;

// ── DOM Ready ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHeroSlideshow();
  buildCategoriesStrip();
  buildFilterBar();
  renderProducts();
  renderDeals();
  updateCartUI();
  initScrollReveal();
  initNavScroll();
  initCountdown();
  initSearch();
  loadProductsFromFirebase(); // merge Firebase products if available
});

// ============================================================
// HERO SLIDESHOW
// ============================================================
function initHeroSlideshow() {
  const container = document.getElementById('hero-slides');
  const dotsEl    = document.getElementById('hero-dots');
  if (!container) return;

  HERO_IMAGES.forEach((url, i) => {
    const slide = document.createElement('div');
    slide.className = 'hero-slide' + (i === 0 ? ' active' : '');
    slide.style.backgroundImage = `url(${url})`;
    container.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsEl.appendChild(dot);
  });

  heroTimer = setInterval(() => goToSlide((heroSlideIndex + 1) % HERO_IMAGES.length), 4500);
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  slides[heroSlideIndex]?.classList.remove('active');
  dots[heroSlideIndex]?.classList.remove('active');
  heroSlideIndex = idx;
  slides[heroSlideIndex]?.classList.add('active');
  dots[heroSlideIndex]?.classList.add('active');
}

// ============================================================
// CATEGORIES STRIP
// ============================================================
function buildCategoriesStrip() {
  const el = document.getElementById('categories-scroll');
  if (!el) return;
  CATEGORIES.forEach(cat => {
    const chip = document.createElement('button');
    chip.className = 'cat-chip' + (cat.name === 'All' ? ' active' : '');
    chip.innerHTML = `<span class="cat-icon">${cat.icon}</span>${cat.name}`;
    chip.onclick = () => {
      document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = cat.name;
      visibleCount = 12;
      buildFilterBar();
      renderProducts();
      scrollToSection('all-products');
    };
    el.appendChild(chip);
  });
}

// ============================================================
// FILTER BAR
// ============================================================
function buildFilterBar() {
  const el = document.getElementById('filter-bar');
  if (!el) return;
  el.innerHTML = '';
  const cats = ['All', ...new Set(PRODUCTS.map(p => p.category))];
  cats.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-sm ' + (activeFilter === cat ? 'btn-gold' : 'btn-outline');
    btn.textContent = cat;
    btn.onclick = () => { activeFilter = cat; visibleCount = 12; buildFilterBar(); renderProducts(); };
    el.appendChild(btn);
  });
}

// ============================================================
// RENDER PRODUCTS
// ============================================================
function renderProducts(all = false) {
  const grid = document.getElementById('all-products-grid');
  const wrap = document.getElementById('load-more-wrap');
  if (!grid) return;

  const filtered = activeFilter === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeFilter);

  const toShow = all ? filtered : filtered.slice(0, visibleCount);

  grid.innerHTML = toShow.map(p => productCardHTML(p)).join('');
  if (wrap) wrap.style.display = (toShow.length < filtered.length) ? 'block' : 'none';

  // lazy load images
  initLazyLoad();
}

function loadMoreProducts() {
  visibleCount += 8;
  renderProducts();
}

function productCardHTML(p) {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  const colorsHTML = (p.colors || []).map(c =>
    `<div class="color-dot" style="background:${c}" title="${c}" onclick="event.stopPropagation()"></div>`
  ).join('');
  const badge = p.badge ? `<div class="product-badge ${p.badge.toLowerCase()}">${p.badge}</div>` : '';
  const oldPrice = p.oldPrice ? `<span class="price-old">Rs ${p.oldPrice.toLocaleString()}</span>` : '';

  return `
  <div class="product-card reveal" onclick="openQuickView('${p.id}')">
    <div class="product-img-wrap">
      <img data-src="${p.img}" src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" alt="${p.name}" loading="lazy">
      ${badge}
      <div class="product-actions" onclick="event.stopPropagation()">
        <button class="product-action-btn" title="Add to Cart" onclick="addToCart('${p.id}')">🛍️</button>
        <button class="product-action-btn" title="Quick View" onclick="openQuickView('${p.id}')">👁️</button>
        <button class="product-action-btn" title="Wishlist" onclick="showToast('Added to wishlist ❤️')">♡</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-category">${p.category}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-code">Code: ${p.id}</div>
      ${p.colors ? `<div class="product-colors">${colorsHTML}</div>` : ''}
      <div class="product-rating">
        <span class="stars">${stars}</span>
        <span class="rating-count">(${p.reviews})</span>
      </div>
      <div class="price-row">
        <div>
          <span class="price"><span class="currency">Rs </span>${p.price.toLocaleString()}</span>
          ${oldPrice}
        </div>
        <button class="add-cart-btn" onclick="event.stopPropagation();addToCart('${p.id}')">
          + Cart
        </button>
      </div>
    </div>
  </div>`;
}

// ============================================================
// DEALS SECTION
// ============================================================
function renderDeals() {
  const grid = document.getElementById('deals-grid');
  if (!grid) return;
  // Show first 8 products with deals (those with oldPrice or Hot badge)
  const dealItems = PRODUCTS.filter(p => p.oldPrice || p.badge === 'Hot' || p.badge === 'Luxury').slice(0, 8);
  grid.innerHTML = dealItems.map(p => {
    const disc = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 20;
    return `
    <div class="product-card deal-product-card reveal">
      <div class="product-img-wrap">
        <div class="discount-ribbon">-${disc}%</div>
        <img data-src="${p.img}" src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" alt="${p.name}" loading="lazy">
        <div class="product-actions">
          <button class="product-action-btn" onclick="addToCart('${p.id}')">🛍️</button>
          <button class="product-action-btn" onclick="openQuickView('${p.id}')">👁️</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name" style="color:#fff">${p.name}</div>
        <div class="product-code" style="color:rgba(255,255,255,0.4)">Code: ${p.id}</div>
        <div class="price-row">
          <div>
            <span class="price" style="color:#fff"><span class="currency">Rs </span>${p.price.toLocaleString()}</span>
            ${p.oldPrice ? `<span class="price-old">Rs ${p.oldPrice.toLocaleString()}</span>` : ''}
          </div>
          <button class="add-cart-btn" style="background:var(--gold);color:var(--black)" onclick="addToCart('${p.id}')">+ Cart</button>
        </div>
      </div>
    </div>`;
  }).join('');
  initLazyLoad();
}

// ============================================================
// COUNTDOWN TIMER
// ============================================================
function initCountdown() {
  const tomorrow = new Date();
  tomorrow.setHours(23, 59, 59, 0);
  function tick() {
    const now  = new Date();
    const diff = tomorrow - now;
    if (diff <= 0) { tomorrow.setDate(tomorrow.getDate() + 1); return; }
    const h = String(Math.floor(diff / 3600000)).padStart(2,'0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2,'0');
    const hEl = document.getElementById('cd-h');
    const mEl = document.getElementById('cd-m');
    const sEl = document.getElementById('cd-s');
    if (hEl) hEl.textContent = h;
    if (mEl) mEl.textContent = m;
    if (sEl) sEl.textContent = s;
  }
  tick();
  setInterval(tick, 1000);
}

// ============================================================
// CART
// ============================================================
function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart! 🛍️`, 'success');

  // Animate cart button
  const btn = document.querySelector('.cart-btn');
  if (btn) { btn.style.transform = 'scale(1.3)'; setTimeout(() => btn.style.transform = '', 300); }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  if (item.qty === 0) removeFromCart(productId);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('glamCart', JSON.stringify(cart));
}

function updateCartUI() {
  const countEl    = document.getElementById('cart-count');
  const itemsEl    = document.getElementById('cart-items-container');
  const footerEl   = document.getElementById('cart-footer');
  const totalEl    = document.getElementById('cart-total');

  const totalQty   = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (countEl) countEl.textContent = totalQty;

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty"><div class="empty-icon">🛒</div><p>Your cart is empty</p></div>`;
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-variant">${item.category} · ${item.id}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}',1)">+</button>
          <span style="font-size:0.78rem;color:var(--gray);margin-left:auto;">Rs ${(item.price * item.qty).toLocaleString()}</span>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">🗑️</button>
    </div>
  `).join('');

  if (totalEl)  totalEl.textContent  = `Rs ${totalPrice.toLocaleString()}`;
  if (footerEl) footerEl.style.display = 'block';
}

function toggleCart() {
  document.getElementById('cart-overlay').classList.toggle('open');
  document.getElementById('cart-sidebar').classList.toggle('open');
}

// ============================================================
// QUICK VIEW MODAL
// ============================================================
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  quickViewProduct = product;

  const title = document.getElementById('qv-title');
  const content = document.getElementById('qv-content');
  if (title)   title.textContent = product.name;
  if (content) content.innerHTML = `
    <div class="product-modal-imgs">
      <img class="product-modal-main" src="${product.img}" alt="${product.name}">
    </div>
    <div class="product-modal-info">
      <div class="product-category" style="color:var(--gold);font-size:0.75rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:6px;">${product.category}</div>
      <div class="product-name">${product.name}</div>
      <div style="color:var(--gray);font-size:0.75rem;margin-bottom:10px;">Code: ${product.id}</div>
      <div class="product-rating">
        <span class="stars">${'★'.repeat(Math.floor(product.rating))}</span>
        <span class="rating-count">&nbsp;(${product.reviews} reviews)</span>
      </div>
      <p>${product.desc || 'Premium quality product from The Glam Mart.'}</p>
      <div style="display:flex;align-items:center;gap:12px;margin:12px 0;">
        <span class="price" style="font-family:var(--font-head);font-size:1.8rem;font-weight:700;color:var(--gold);">Rs ${product.price.toLocaleString()}</span>
        ${product.oldPrice ? `<span style="font-size:0.9rem;color:var(--gray);text-decoration:line-through;">Rs ${product.oldPrice.toLocaleString()}</span>` : ''}
      </div>
      ${product.colors ? `
        <div style="margin-bottom:14px;">
          <div style="font-size:0.78rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:var(--gray);margin-bottom:8px;">Colors</div>
          <div style="display:flex;gap:8px;">${product.colors.map(c => `<div class="color-dot" style="background:${c};width:22px;height:22px;"></div>`).join('')}</div>
        </div>` : ''}
      <div class="qty-control">
        <button class="qty-btn-lg" onclick="qvChangeQty(-1)">−</button>
        <span class="qty-display" id="qv-qty">1</span>
        <button class="qty-btn-lg" onclick="qvChangeQty(1)">+</button>
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button class="btn btn-gold" onclick="qvAddToCart()">Add to Cart 🛍️</button>
        <button class="btn btn-black" onclick="qvBuyNow()">Buy Now 🚀</button>
      </div>
    </div>
  `;

  document.getElementById('quickview-modal').classList.add('open');
}

function closeQuickView() {
  document.getElementById('quickview-modal').classList.remove('open');
  quickViewProduct = null;
}

function qvChangeQty(delta) {
  const el = document.getElementById('qv-qty');
  if (!el) return;
  el.textContent = Math.max(1, parseInt(el.textContent) + delta);
}

function qvAddToCart() {
  if (!quickViewProduct) return;
  const qty = parseInt(document.getElementById('qv-qty')?.textContent || '1');
  addToCart(quickViewProduct.id, qty);
  closeQuickView();
  toggleCart();
}

function qvBuyNow() {
  if (!quickViewProduct) return;
  const qty = parseInt(document.getElementById('qv-qty')?.textContent || '1');
  addToCart(quickViewProduct.id, qty);
  closeQuickView();
  openCheckout();
}

// ============================================================
// CHECKOUT
// ============================================================
let currentCheckoutStep = 1;

function openCheckout() {
  if (cart.length === 0) { showToast('Your cart is empty!', 'error'); return; }
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-sidebar').classList.remove('open');
  checkoutStep(1);
  document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('open');
}

function checkoutStep(step) {
  currentCheckoutStep = step;
  for (let i = 1; i <= 3; i++) {
    const stepEl  = document.getElementById(`step-${i}`);
    const panelEl = document.getElementById(`checkout-step-${i}`);
    if (stepEl) {
      stepEl.classList.remove('active','done');
      if (i < step) stepEl.classList.add('done');
      else if (i === step) stepEl.classList.add('active');
    }
    if (panelEl) panelEl.style.display = (i === step) ? 'block' : 'none';
  }
  if (step === 3) buildOrderReview();
}

function selectPayment(method) {
  selectedPayment = method;
  document.getElementById('pay-jazzcash')?.classList.remove('selected');
  document.getElementById('pay-easypaisa')?.classList.remove('selected');
  document.getElementById(method === 'JazzCash' ? 'pay-jazzcash' : 'pay-easypaisa')?.classList.add('selected');
}

function selectPayType(type) {
  selectedPayType = type;
  document.getElementById('ptype-full')?.classList.remove('selected');
  document.getElementById('ptype-adv')?.classList.remove('selected');
  document.getElementById(type === 'Full Payment' ? 'ptype-full' : 'ptype-adv')?.classList.add('selected');
}

function buildOrderReview() {
  const el = document.getElementById('order-review-content');
  if (!el) return;

  const name    = document.getElementById('co-name')?.value || '';
  const phone   = document.getElementById('co-phone')?.value || '';
  const email   = document.getElementById('co-email')?.value || '';
  const address = document.getElementById('co-address')?.value || '';
  const city    = document.getElementById('co-city')?.value || '';
  const total   = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const payAmt  = selectedPayType === '50% Advance' ? Math.ceil(total / 2) : total;

  const rows = cart.map(item => `
    <tr>
      <td>${item.name}</td>
      <td style="text-align:center">${item.qty}</td>
      <td style="text-align:right;font-weight:600">Rs ${(item.price * item.qty).toLocaleString()}</td>
    </tr>`).join('');

  el.innerHTML = `
    <div style="background:var(--off-white);border-radius:12px;padding:16px;margin-bottom:16px;font-size:0.85rem;">
      <strong style="display:block;margin-bottom:8px;color:var(--gold);">Delivery Details</strong>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Address:</strong> ${address}, ${city}</p>
    </div>
    <table class="order-summary-table">
      <thead><tr><td><strong>Product</strong></td><td style="text-align:center"><strong>Qty</strong></td><td style="text-align:right"><strong>Price</strong></td></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot>
        <tr><td colspan="2"><strong>Subtotal</strong></td><td style="text-align:right">Rs ${total.toLocaleString()}</td></tr>
        <tr><td colspan="2"><strong>Shipping</strong></td><td style="text-align:right">Free</td></tr>
        <tr class="order-summary-total"><td colspan="2"><strong>Total</strong></td><td style="text-align:right;color:var(--gold)">Rs ${total.toLocaleString()}</td></tr>
        <tr style="color:#22c55e"><td colspan="2"><strong>Amount to Pay (${selectedPayType})</strong></td><td style="text-align:right;font-weight:700">Rs ${payAmt.toLocaleString()}</td></tr>
      </tfoot>
    </table>
    <div class="order-instruction" style="margin-top:16px;">
      💳 <strong>Payment Method:</strong> ${selectedPayment}<br>
      💸 <strong>Send Rs ${payAmt.toLocaleString()} to:</strong> <strong>03219954325</strong>
    </div>
  `;
}

async function confirmOrder() {
  const name    = document.getElementById('co-name')?.value?.trim();
  const phone   = document.getElementById('co-phone')?.value?.trim();
  const address = document.getElementById('co-address')?.value?.trim();
  const city    = document.getElementById('co-city')?.value?.trim();
  const email   = document.getElementById('co-email')?.value?.trim();

  if (!name || !phone || !address || !city) {
    showToast('Please fill in all required fields!', 'error');
    checkoutStep(1);
    return;
  }

  const total   = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const payAmt  = selectedPayType === '50% Advance' ? Math.ceil(total / 2) : total;

  // Save to Firebase
  try {
    const orderData = {
      name, phone, email, address, city,
      items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
      total,
      payAmount: payAmt,
      payMethod: selectedPayment,
      payType: selectedPayType,
      status: 'Pending',
    };
    if (typeof GlamFirebase !== 'undefined') {
      await GlamFirebase.addDoc(GlamFirebase.COLLECTIONS.orders, orderData);
      // Save customer
      await GlamFirebase.addDoc(GlamFirebase.COLLECTIONS.customers, { name, phone, email, city });
    }
  } catch (e) { console.warn('Firebase save failed:', e); }

  // Build WhatsApp message
  const productLines = cart.map(i =>
    `• ${i.name} (${i.id}) × ${i.qty} = Rs ${(i.price * i.qty).toLocaleString()}`
  ).join('%0A');

  const message = [
    '🌸 *New Order — The Glam Mart*',
    '',
    `👤 *Name:* ${name}`,
    `📱 *Phone:* ${phone}`,
    `📧 *Email:* ${email}`,
    `📍 *Address:* ${address}, ${city}`,
    '',
    '📦 *Order Details:*',
    cart.map(i => `• ${i.name} (${i.id}) × ${i.qty} = Rs ${(i.price * i.qty).toLocaleString()}`).join('\n'),
    '',
    `💳 *Payment:* ${selectedPayment}`,
    `💰 *Type:* ${selectedPayType}`,
    `💵 *Total:* Rs ${total.toLocaleString()}`,
    `✅ *Amount to Pay:* Rs ${payAmt.toLocaleString()}`,
  ].join('\n');

  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();
  closeCheckout();

  // Redirect to WhatsApp
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/923219954325?text=${encoded}`, '_blank');
  showToast('Order placed! Redirecting to WhatsApp… 💬', 'success');
}

function orderViaWhatsApp() {
  if (cart.length === 0) { showToast('Cart is empty!', 'error'); return; }
  const message = [
    '🌸 *Order — The Glam Mart*',
    '',
    cart.map(i => `• ${i.name} (${i.id}) × ${i.qty} = Rs ${(i.price * i.qty).toLocaleString()}`).join('\n'),
    '',
    `💵 *Total:* Rs ${cart.reduce((s,i)=>s+i.price*i.qty,0).toLocaleString()}`,
    '',
    'Please share delivery details.',
  ].join('\n');
  window.open(`https://wa.me/923219954325?text=${encodeURIComponent(message)}`, '_blank');
}

// ============================================================
// CONTACT FORM
// ============================================================
async function submitContactForm(e) {
  e.preventDefault();
  const name  = document.getElementById('cf-name')?.value;
  const phone = document.getElementById('cf-phone')?.value;
  const email = document.getElementById('cf-email')?.value;
  const msg   = document.getElementById('cf-msg')?.value;

  const wa = `🌸 *Contact Message — The Glam Mart*%0A%0A👤 ${name}%0A📱 ${phone}%0A📧 ${email}%0A%0A💬 ${msg}`;
  window.open(`https://wa.me/923219954325?text=${wa}`, '_blank');
  showToast('Message sent via WhatsApp! ✅', 'success');
  e.target.reset();
}

// ============================================================
// SEARCH
// ============================================================
function initSearch() {
  const input = document.getElementById('search-input');
  const panel = document.getElementById('search-panel');
  if (!input || !panel) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { panel.classList.remove('open'); return; }
    const results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 6);

    if (results.length === 0) { panel.classList.remove('open'); return; }
    panel.innerHTML = results.map(p => `
      <div class="search-result-item" onclick="openQuickView('${p.id}');closeSearch()">
        <img class="search-result-img" src="${p.img}" alt="${p.name}">
        <div>
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-price">Rs ${p.price.toLocaleString()} · ${p.category}</div>
        </div>
      </div>`).join('');
    panel.classList.add('open');
  });

  document.addEventListener('click', e => {
    if (!input.closest('.nav-search').contains(e.target)) panel.classList.remove('open');
  });
}

function closeSearch() {
  document.getElementById('search-panel')?.classList.remove('open');
  const inp = document.getElementById('search-input');
  if (inp) inp.value = '';
}

// ============================================================
// LAZY LOAD IMAGES
// ============================================================
function initLazyLoad() {
  const imgs = document.querySelectorAll('img[data-src]');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          obs.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });
    imgs.forEach(img => obs.observe(img));
  } else {
    imgs.forEach(img => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
  }
}

// ============================================================
// SCROLL REVEAL
// ============================================================
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));

  // Re-observe after products render
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
  }, 500);
}

// ============================================================
// NAV SCROLL EFFECT
// ============================================================
function initNavScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ============================================================
// MOBILE NAV
// ============================================================
function toggleMobileNav() {
  document.getElementById('mobile-nav')?.classList.toggle('open');
}

// ============================================================
// SCROLL TO SECTION
// ============================================================
function scrollToSection(id, e) {
  e?.preventDefault();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✅', error: '❌', info: '✨' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || '✨'}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => toast.remove(), 3200);
}

// ============================================================
// FIREBASE PRODUCTS INTEGRATION
// ============================================================
async function loadProductsFromFirebase() {
  try {
    if (typeof GlamFirebase === 'undefined') return;
    const fbProducts = await GlamFirebase.getDocs(GlamFirebase.COLLECTIONS.products);
    if (fbProducts.length > 0) {
      // Merge Firebase products (add to front if not duplicates)
      fbProducts.forEach(fp => {
        if (!PRODUCTS.find(p => p.id === fp.id)) {
          PRODUCTS.unshift({
            id       : fp.id,
            name     : fp.name,
            category : fp.category,
            price    : fp.price,
            oldPrice : fp.oldPrice || null,
            img      : fp.imageUrl || 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80',
            badge    : fp.badge || null,
            colors   : fp.colors || [],
            rating   : fp.rating || 4.5,
            reviews  : fp.reviews || 0,
            stock    : fp.stock || 0,
            desc     : fp.description || '',
          });
        }
      });
      renderProducts();
      renderDeals();
    }
  } catch (e) { /* Firebase not configured yet */ }
}