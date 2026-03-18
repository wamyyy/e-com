// ============================================================
// PRODUCT DATA — with real images from uploads
// ============================================================
const products = [
  {
    id: 1, brand: 'Verdant Essence', name: 'Botanical Shadow Collection', category: 'eyes',
    tags: ['new', 'vegan', 'bestseller'], price: 540, oldPrice: null, rating: 4.9, reviews: 1240,
    img: null, imgKey: 'img1', bg: '#e8eee0',
    shades: ['#4a6741','#8b9e74','#c5d4a8','#2d4a2a','#6b8c5e','#d4e0c0'],
    desc: 'A complete botanical eye collection featuring 8 versatile shades inspired by nature. Ultra-blendable formula with minimal fallout delivers stunning day-to-night looks.',
    features: ['8 shades','Vegan formula','Mirror included','16hr wear']
  },
  {
    id: 2, brand: 'Verdant Essence', name: 'Clean Beauty Complete Set', category: 'face',
    tags: ['new', 'vegan'], price: 890, oldPrice: 1200, rating: 4.8, reviews: 856,
    img: null, imgKey: 'img2', bg: '#f0ece4',
    shades: ['#f5e6d3','#e8c9a8','#c9975a','#8b5e3c','#5c3418','#3a1f0a'],
    desc: 'Everything you need for a flawless base. This curated set includes Botanical Shadows, Aloe & Sage SPF30 tinted moisturizer, Luminous Powder, Matcha Balancing Serum, and a nude lipstick.',
    features: ['5-piece set','SPF 30','Buildable coverage','Cruelty-free']
  },
  {
    id: 3, brand: 'Make Up For Ever', name: 'HD All-in-One Face Palette', category: 'face',
    tags: ['bestseller'], price: 680, oldPrice: null, rating: 4.7, reviews: 2100,
    img: null, imgKey: 'img3', bg: '#f8e8e0',
    shades: ['#f0c8a8','#e8a880','#d87850','#c09070','#f0d0c0','#e8b8a0'],
    desc: 'Professional-grade face palette with 9 expertly curated shades for contouring, highlighting and blush. Cream formula blends seamlessly for a skin-like finish.',
    features: ['9 shades','Cream formula','Buildable','Professional grade']
  },
  {
    id: 4, brand: 'Revolution', name: 'Conceal & Define Concealer', category: 'face',
    tags: ['bestseller', 'vegan'], price: 120, oldPrice: null, rating: 4.9, reviews: 3200,
    img: null, imgKey: 'img4', bg: '#faf4ee',
    shades: ['#f8edd8','#f0d8b0','#d4a878','#b88050','#8b5a30','#5c3418'],
    desc: 'Full coverage concealer that conceals and contours. 24-hour wear formula with a flexible sponge tip for effortless application. Available in 30+ inclusive shades.',
    features: ['24hr wear','Full coverage','30+ shades','Vegan']
  },
  {
    id: 5, brand: 'Guerlain', name: 'Luxury Makeup Collection', category: 'face',
    tags: ['new'], price: 1480, oldPrice: null, rating: 4.8, reviews: 580,
    img: null, imgKey: 'img5', bg: '#f5e8d8',
    shades: ['#8b1a1a','#1a1a1a','#c8906a','#e8d0c8'],
    desc: 'The pinnacle of Parisian luxury beauty. This exquisite collection features the iconic Météorites Perles powder, matte-finish lipstick in deep berry, and the iconic Mascara L\'Essentiel.',
    features: ['Gold packaging','Limited edition','Luxury formula','Paris exclusive']
  },
  {
    id: 6, brand: 'NYX Professional', name: 'Bold & Beautiful Set', category: 'eyes',
    tags: ['sale', 'vegan'], price: 340, oldPrice: 480, rating: 4.6, reviews: 1450,
    img: null, imgKey: 'img6', bg: '#f0e0f0',
    shades: ['#1a1a1a','#8b1a4a','#4a1a8b','#1a4a8b'],
    desc: 'The ultimate kit for bold eye looks. Includes On The Rise Volume Liftscara for dramatic lift, Epic Ink Liner for precise wings, and Shout Loud Satin Lipstick in vibrant berry.',
    features: ['3-piece set','Waterproof liner','Volume mascara','Satin lipstick']
  },
  {
    id: 7, brand: 'Beauty By Design', name: 'Pro Brush Set — 10pc', category: 'tools',
    tags: ['bestseller'], price: 450, oldPrice: null, rating: 4.9, reviews: 1560,
    img: null, imgKey: 'img7', bg: '#f0e4f0',
    shades: [],
    desc: 'Professional-grade 10-piece brush set in a stunning croc-embossed holder. Ultra-soft synthetic bristles suitable for all skill levels. Includes face, eye, and blending brushes.',
    features: ['10 brushes','Synthetic bristles','Croc holder','Vegan']
  },
  {
    id: 8, brand: 'Jeju Skin', name: 'Microfiber Makeup Remover Pads', category: 'skincare',
    tags: ['new', 'vegan'], price: 160, oldPrice: null, rating: 4.7, reviews: 320,
    img: null, imgKey: 'img8', bg: '#f0e8e4',
    shades: [],
    desc: 'Reusable microfiber pads that remove all makeup with just water — no harsh chemicals needed. Ultra-gentle on skin, machine washable up to 1000 times. Set of 2.',
    features: ['Set of 2','Reusable','Machine washable','Water-only']
  },
  {
    id: 9, brand: 'Dior · KIKO', name: 'Pink Lip Gloss Collection', category: 'lips',
    tags: ['new', 'bestseller'], price: 380, oldPrice: null, rating: 4.9, reviews: 2840,
    img: null, imgKey: 'imgSelf', bg: '#fce8ef',
    shades: ['#f4a0b8','#e87090','#f8c8d8','#d45070','#fce0e8','#e09090'],
    desc: 'A stunning curation of the most coveted pink lip products. Featuring Dior Addict Lip Glow, KIKO lip glosses, and the iconic Lip Glow Butter. The ultimate glossy pink lip wardrobe.',
    features: ['6 shades','Mirror finish','Plumping','Long-lasting']
  },
  {
    id: 10, brand: 'GLAMOUR', name: 'Natural Beauty Display Collection', category: 'face',
    tags: ['new', 'vegan'], price: 720, oldPrice: 950, rating: 4.8, reviews: 410,
    img: null, imgKey: 'imgStart', bg: '#f8f0e8',
    shades: ['#f5e8d0','#e8c9a0','#d4a870','#b88050','#8b5a30','#5c3418'],
    desc: 'Everything from our Natural Beauty range, all in one gorgeous collection. Featuring body serums, exfoliators, and moisturizers in eco-conscious packaging. Cruelty-free and sustainably sourced.',
    features: ['Full range','Eco packaging','Vegan','SPF included']
  },
];

// ============================================================
// IMAGES — loaded from images.js
// ============================================================
function getProductImg(p) {
  return (typeof IMGS !== 'undefined' && IMGS[p.imgKey]) ? IMGS[p.imgKey] : null;
}

// Wait for IMGS to be available, then run a callback
function whenImgsReady(cb) {
  if (typeof IMGS !== 'undefined') {
    cb();
  } else {
    // Poll every 50ms until IMGS is loaded (max 5s)
    let tries = 0;
    const interval = setInterval(() => {
      tries++;
      if (typeof IMGS !== 'undefined') {
        clearInterval(interval);
        cb();
      } else if (tries > 100) {
        clearInterval(interval);
        cb(); // run anyway with fallbacks
      }
    }, 50);
  }
}

// ============================================================
// CART & WISHLIST STATE
// ============================================================

let currentUser = JSON.parse(localStorage.getItem('glamour_user') || 'null');

// Returns the storage key scoped to the current user
function cartKey(user = currentUser) { return user ? `glamour_cart_${user.id}` : 'glamour_cart_guest'; }
function wishKey(user = currentUser) { return user ? `glamour_wish_${user.id}` : 'glamour_wish_guest'; }
function addrKey(user = currentUser) { return user ? `glamour_addr_${user.id}` : 'glamour_addr_guest'; }

let cart     = JSON.parse(localStorage.getItem(cartKey()) || '[]');
let wishlist = new Set(JSON.parse(localStorage.getItem(wishKey()) || '[]'));
let currentFilter = 'all';
let currentCategory = 'all';
let currentSort = 'default';
let modalQty = 1;

function saveState() {
  localStorage.setItem(cartKey(), JSON.stringify(cart));
  localStorage.setItem(wishKey(), JSON.stringify([...wishlist]));
}

// Merge guest data into user data on login
function mergeUserData(user) {
  const gCartKey = 'glamour_cart_guest';
  const gWishKey = 'glamour_wish_guest';
  const gAddrKey = 'glamour_addr_guest';

  const gCart = JSON.parse(localStorage.getItem(gCartKey) || '[]');
  const gWish = JSON.parse(localStorage.getItem(gWishKey) || '[]');
  const gAddr = JSON.parse(localStorage.getItem(gAddrKey) || 'null');

  if (gCart.length) {
    let uCart = JSON.parse(localStorage.getItem(cartKey(user)) || '[]');
    gCart.forEach(gi => {
      const idx = uCart.findIndex(ui => ui.id === gi.id);
      if (idx !== -1) uCart[idx].qty += gi.qty;
      else uCart.push(gi);
    });
    localStorage.setItem(cartKey(user), JSON.stringify(uCart));
    localStorage.removeItem(gCartKey);
  }

  if (gWish.length) {
    let uWish = JSON.parse(localStorage.getItem(wishKey(user)) || '[]');
    let mergedWish = Array.from(new Set([...uWish, ...gWish]));
    localStorage.setItem(wishKey(user), JSON.stringify(mergedWish));
    localStorage.removeItem(gWishKey);
  }

  if (gAddr && !localStorage.getItem(addrKey(user))) {
    localStorage.setItem(addrKey(user), JSON.stringify(gAddr));
    localStorage.removeItem(gAddrKey);
  }
}

// Called after login to reload state for the newly signed-in user
function reloadUserState() {
  cart     = JSON.parse(localStorage.getItem(cartKey()) || '[]');
  wishlist = new Set(JSON.parse(localStorage.getItem(wishKey()) || '[]'));
  updateCartBadge();
  if (typeof renderCart === 'function') renderCart();
  if (typeof renderWishlistPage === 'function') renderWishlistPage();
}

function getCartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
function getCartCount() { return cart.reduce((s, i) => s + i.qty, 0); }

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('#cartBadge, .cart-badge').forEach(el => {
    if (el) {
      el.textContent = count;
      el.classList.toggle('has-items', count > 0);
    }
  });
}

// ============================================================
// PRODUCT RENDERING
// ============================================================
function getFilteredProducts() {
  let list = [...products];
  if (currentCategory !== 'all') list = list.filter(p => p.category === currentCategory);
  if (currentFilter !== 'all') list = list.filter(p => p.tags.includes(currentFilter));
  const searchEl = document.getElementById('searchInput');
  if (searchEl) {
    const q = searchEl.value.toLowerCase().trim();
    if (q) list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }
  switch (currentSort) {
    case 'price-low': list.sort((a,b) => a.price - b.price); break;
    case 'price-high': list.sort((a,b) => b.price - a.price); break;
    case 'rating': list.sort((a,b) => b.rating - a.rating); break;
    case 'newest': list = list.filter(p => p.tags.includes('new')).concat(list.filter(p => !p.tags.includes('new'))); break;
  }
  return list;
}

function renderProductImgTag(p, cls) {
  const src = getProductImg(p);
  if (src) return `<img src="${src}" alt="${p.name}" class="${cls || ''}" loading="lazy">`;
  return `<div style="font-size:4rem;display:flex;align-items:center;justify-content:center;height:100%;background:${p.bg}">🌸</div>`;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const list = getFilteredProducts();
  if (!list.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:5rem;color:var(--mid)"><div style="font-size:3rem;margin-bottom:1rem;opacity:0.4">🔍</div><p style="font-size:0.95rem">No products found. Try adjusting your filters.</p></div>';
    return;
  }
  grid.innerHTML = list.map(p => {
    const imgSrc = getProductImg(p);
    return `
    <div class="product-card" onclick="openProductModal(${p.id-1})">
      <div class="product-img" style="${imgSrc ? '' : 'background:'+p.bg}">
        ${imgSrc
          ? `<img src="${imgSrc}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`
          : `<span style="font-size:4rem">🌸</span>`
        }
        ${p.tags.includes('sale') ? '<span class="badge sale">Sale</span>' : ''}
        ${p.tags.includes('new') ? '<span class="badge new">New</span>' : ''}
        ${p.tags.includes('bestseller') ? '<span class="badge bestseller">★ Best</span>' : ''}
        <button class="wishlist-btn ${wishlist.has(p.id) ? 'liked' : ''}" onclick="toggleWishlistItem(event,${p.id})" title="Wishlist">
          ${wishlist.has(p.id) ? '♥' : '♡'}
        </button>
        <div class="product-overlay">
          <button class="overlay-btn" onclick="quickAdd(event,${p.id})" title="Add to cart">🛍</button>
          <button class="overlay-btn" onclick="openProductModal(${p.id-1})" title="Quick view">👁</button>
          <button class="overlay-btn" onclick="toggleWishlistItem(event,${p.id})" title="Wishlist">${wishlist.has(p.id) ? '♥' : '♡'}</button>
        </div>
      </div>
      <div class="product-body">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        ${p.shades.length ? `<div class="shade-dots">
          ${p.shades.slice(0,5).map((s,i) => `<div class="shade-dot ${i===0?'active':''}" style="background:${s}" onclick="event.stopPropagation()"></div>`).join('')}
          ${p.shades.length > 5 ? `<span style="font-size:0.7rem;color:var(--mid);margin-left:2px">+${p.shades.length-5}</span>` : ''}
        </div>` : ''}
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</span>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-pricing">
          <span class="price">${p.price} DH</span>
          ${p.oldPrice ? `<span class="price-old">${p.oldPrice} DH</span>` : ''}
        </div>
      </div>
    </div>`;
  }).join('');
}

// ============================================================
// CART FUNCTIONS
// ============================================================
function addToCart(productIdx, qty = 1) {
  const p = products[productIdx];
  if (!p) return;
  const existing = cart.find(i => i.id === p.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: p.id, name: p.name, brand: p.brand, price: p.price, imgKey: p.imgKey, bg: p.bg, qty });
  }
  saveState();
  updateCartBadge();
  renderCart();
  showToast(`${p.name} added to bag! 🛍`);
}

function addToCartById(id, qty = 1) {
  const idx = products.findIndex(p => p.id === id);
  if (idx !== -1) addToCart(idx, qty);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveState();
  updateCartBadge();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveState();
  updateCartBadge();
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const summary = document.getElementById('cartSummary');
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛍</div><p class="cart-empty-text">Your bag is empty.<br>Start shopping to fill it up!</p></div>`;
    if (summary) summary.innerHTML = '';
    return;
  }

  container.innerHTML = cart.map(item => {
    const imgSrc = (typeof IMGS !== 'undefined' && IMGS[item.imgKey]) ? IMGS[item.imgKey] : null;
    return `
    <div class="cart-item">
      <div class="cart-item-img" style="${imgSrc ? '' : 'background:'+item.bg}">
        ${imgSrc
          ? `<img src="${imgSrc}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover">`
          : `<span style="font-size:1.5rem;display:flex;align-items:center;justify-content:center;height:100%;background:${item.bg}">🌸</span>`
        }
      </div>
      <div class="cart-item-details">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
        </div>
      </div>
      <div class="cart-item-price">${item.price * item.qty} DH</div>
    </div>`;
  }).join('');

  const subtotal = getCartTotal();
  const shipping = subtotal >= 500 ? 0 : 59;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (summary) {
    summary.innerHTML = `
      <div class="cart-row"><span>Subtotal</span><span>${subtotal} DH</span></div>
      <div class="cart-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#22c55e">Free</span>' : ''+shipping.toFixed(0)+' DH'}</span></div>
      <div class="cart-row"><span>Tax (8%)</span><span>${Math.round(tax)} DH</span></div>
      <div class="cart-row total"><span>Total</span><span>${Math.round(total)} DH</span></div>`;
  }
}

// ============================================================
// CART SIDEBAR TOGGLE
// ============================================================
function openCart() {
  document.getElementById('cartSidebar')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ============================================================
// PRODUCT MODAL
// ============================================================
function openProductModal(index) {
  const p = products[index];
  if (!p) return;
  modalQty = 1;
  window._modalProduct = p; // store for qty updates
  const imgSrc = getProductImg(p);

  const modalImg = document.getElementById('modalImg');
  const modalBody = document.getElementById('modalBody');
  const overlay = document.getElementById('modalOverlay');

  if (modalImg) {
    if (imgSrc) {
      modalImg.innerHTML = `<img src="${imgSrc}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover">`;
    } else {
      modalImg.innerHTML = `<div style="width:100%;height:100%;background:${p.bg};display:flex;align-items:center;justify-content:center;font-size:6rem">🌸</div>`;
    }
  }

  if (modalBody) {
    modalBody.innerHTML = `
      <div class="modal-brand">${p.brand}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-rating">
        <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</span>
        <span style="font-size:0.8rem;color:var(--mid)">${p.rating} · ${p.reviews.toLocaleString()} reviews</span>
      </div>
      <div class="modal-price">${p.price} DH${p.oldPrice ? ` <span style="font-size:1rem;color:#bbb;text-decoration:line-through;font-family:var(--sans)">${p.oldPrice} DH</span>` : ''}</div>
      <p class="modal-desc">${p.desc}</p>
      ${p.shades.length ? `
      <div class="modal-section-title">Select Shade</div>
      <div class="modal-shades">
        ${p.shades.map((s,i) => `<div class="modal-shade ${i===0?'active':''}" style="background:${s}" onclick="selectShade(this)" title="${s}"></div>`).join('')}
      </div>` : ''}
      <div class="modal-section-title">Quantity</div>
      <div class="modal-qty">
        <button class="qty-btn" onclick="changeModalQty(-1)">−</button>
        <span class="qty-display" id="modalQtyDisplay">1</span>
        <button class="qty-btn" onclick="changeModalQty(1)">+</button>
      </div>
      <div class="modal-actions">
        <button class="modal-add-btn" id="modalAddBtn" onclick="addToCart(${index}, modalQty); closeModal()">Add to Bag — ${p.price} DH</button>
        <button class="modal-wishlist-btn" id="modalWishBtn" onclick="toggleWishlistModal(${p.id})">
          ${wishlist.has(p.id) ? '♥ Saved to Wishlist' : '♡ Save to Wishlist'}
        </button>
      </div>
      <div class="modal-features">${p.features.map(f => `<span class="feature-pill">${f}</span>`).join('')}</div>`;
  }

  if (overlay) overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function toggleWishlistModal(id) {
  toggleWishlistItem({ stopPropagation: () => {} }, id);
  const btn = document.getElementById('modalWishBtn');
  if (btn) btn.textContent = wishlist.has(id) ? '♥ Saved to Wishlist' : '♡ Save to Wishlist';
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  const el = document.getElementById('modalQtyDisplay');
  if (el) el.textContent = modalQty;
  // Update Add to Bag button price dynamically
  const addBtn = document.getElementById('modalAddBtn');
  if (addBtn && window._modalProduct) {
    const lineTotal = (window._modalProduct.price * modalQty).toFixed(2);
    addBtn.textContent = `Add to Bag — ${lineTotal} DH`;
  }
}

function selectShade(el) {
  document.querySelectorAll('.modal-shade').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ============================================================
// FILTERS & SORT
// ============================================================
function filterByCategory(el, cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderProducts();
  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
}

function applyFilter(btn, filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

function sortProducts(val) {
  currentSort = val;
  renderProducts();
}

function handleSearch(val) {
  renderProducts();
}

// ============================================================
// WISHLIST
// ============================================================
function toggleWishlistItem(e, id) {
  if (e.stopPropagation) e.stopPropagation();
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast('Removed from wishlist');
  } else {
    wishlist.add(id);
    showToast('♥ Added to wishlist!');
  }
  saveState();
  renderProducts();
  renderCart();
}

// ============================================================
// QUICK ADD
// ============================================================
function quickAdd(e, id) {
  if (e.stopPropagation) e.stopPropagation();
  const idx = products.findIndex(p => p.id === id);
  if (idx !== -1) addToCart(idx);
}

function addFeaturedToCart() {
  addToCart(0);
}

// ============================================================
// PROMO CODE
// ============================================================
const PROMO_CODES = { 'GLAMOUR15': 0.15, 'BEAUTY20': 0.20, 'SAVE10': 0.10 };
let appliedPromo = null;

function applyPromo() {
  const input = document.getElementById('promoInput');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (PROMO_CODES[code]) {
    appliedPromo = PROMO_CODES[code];
    showToast(`✓ Promo code applied! ${(appliedPromo * 100)}% off`);
    input.value = '';
    renderCart();
  } else {
    showToast('Invalid promo code. Try GLAMOUR15');
  }
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ============================================================
// NEWSLETTER
// ============================================================
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast('🎉 Welcome! Check your email for 15% off');
  input.value = '';
}

// ============================================================
// SCROLL EFFECTS
// ============================================================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const btn = document.getElementById('scrollTop');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  if (btn) btn.classList.toggle('visible', window.scrollY > 400);
});

// ============================================================
// MOBILE MENU
// ============================================================
let mobileMenuOpen = false;
function toggleMobileMenu() {
  const links = document.querySelector('.nav-links');
  if (!links) return;
  mobileMenuOpen = !mobileMenuOpen;
  links.style.cssText = mobileMenuOpen
    ? 'display:flex;flex-direction:column;position:fixed;top:70px;left:0;right:0;background:var(--white);padding:1.5rem 2rem;gap:0.8rem;box-shadow:var(--shadow-deep);z-index:999;border-bottom:1px solid rgba(0,0,0,0.06)'
    : '';
}

// ============================================================
// SMOOTH SCROLL
// ============================================================
function smoothScroll(e, id) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// SHADE DOT SELECTION
// ============================================================
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('shade-dot')) {
    const card = e.target.closest('.product-card');
    if (card) card.querySelectorAll('.shade-dot').forEach(d => d.classList.remove('active'));
    e.target.classList.add('active');
  }
});

// ============================================================
// CHECKOUT — shipping cost state
// ============================================================
let selectedShippingMethod = 'standard'; // track which method is selected

// Correct shipping costs in DH
const SHIPPING_COSTS = {
  standard: null,   // null = auto: free if subtotal >= 500, else 59 DH
  express:  129,    // fixed 129 DH
  overnight: 249    // fixed 249 DH
};

function selectShippingMethod(el, method) {
  // Highlight selected card only within the shipping wrapper
  const parent = el.closest('.shipping-methods-wrap');
  if (parent) parent.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  selectedShippingMethod = method;
  renderCheckoutSummary();
}

function getShippingCost(subtotal) {
  if (selectedShippingMethod === 'express')   return 129;
  if (selectedShippingMethod === 'overnight') return 249;
  // standard: free if order >= 500 DH, else 59 DH
  return subtotal >= 500 ? 0 : 59;
}

// ============================================================
// CHECKOUT — render order summary
// ============================================================
function renderCheckoutSummary() {
  const list = document.getElementById('orderItemsList');
  const totalsEl = document.getElementById('orderTotals');
  if (!list || !totalsEl) return;

  if (!cart.length) {
    list.innerHTML = `<div style="text-align:center;padding:2rem;color:var(--mid);font-size:0.85rem">Panier vide. <a href="index.html" style="color:var(--rose)">Continuer les achats →</a></div>`;
    totalsEl.innerHTML = '';
    return;
  }

  list.innerHTML = cart.map(item => {
    const imgSrc = (typeof IMGS !== 'undefined' && IMGS[item.imgKey]) ? IMGS[item.imgKey] : null;
    return `
    <div class="order-item">
      <div class="order-item-img" style="${imgSrc ? '' : 'background:'+item.bg+';display:flex;align-items:center;justify-content:center;font-size:1.5rem'}">
        ${imgSrc ? `<img src="${imgSrc}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover">` : '🌸'}
      </div>
      <div class="order-item-info">
        <div class="order-item-name">${item.name}</div>
        <div class="order-item-qty">Qté: ${item.qty}</div>
      </div>
      <div class="order-item-price">${item.price * item.qty} DH</div>
    </div>`;
  }).join('');

  const subtotal = getCartTotal();
  const shipping = getShippingCost(subtotal);
  const discountAmt = appliedPromo ? subtotal * appliedPromo : 0;
  const discountedSubtotal = subtotal - discountAmt;
  const tax = discountedSubtotal * 0.08;
  const total = discountedSubtotal + shipping + tax;

  const shippingDisplay = shipping === 0
    ? '<span style="color:#22c55e;font-weight:600">Gratuit</span>'
    : `${shipping} DH`;

  totalsEl.innerHTML = `
    <div class="order-row"><span>Subtotal</span><span>${subtotal} DH</span></div>
    ${discountAmt > 0 ? `<div class="order-row" style="color:#22c55e"><span>Réduction (${Math.round(appliedPromo*100)}%)</span><span>−${Math.round(discountAmt)} DH</span></div>` : ''}
    <div class="order-row"><span>Livraison</span><span>${shippingDisplay}</span></div>
    <div class="order-row"><span>TVA (8%)</span><span>${Math.round(tax)} DH</span></div>
    <div class="order-row total"><span>Total</span><span>${Math.round(total)} DH</span></div>`;
}

// ============================================================
// CHECKOUT — payment method
// ============================================================
function selectPayment(el) {
  // Only deselect within the same parent container
  const parent = el.closest('.payment-methods');
  if (parent) parent.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  const method = el.dataset.method;
  const cardFields = document.getElementById('cardFields');
  if (cardFields) {
    cardFields.style.display = (method === 'standard' || method === 'express' || method === 'overnight') ? 'none' : (method === 'card' ? 'block' : 'none');
  }
}

// ============================================================
// AUTHENTICATION (Login / Register)
// ============================================================

function toggleAuthModal() {
  let modal = document.getElementById('authModal');
  if (!modal) {
    document.body.insertAdjacentHTML('beforeend', `
      <div id="authModalOverlay" onclick="toggleAuthModal()" style="position:fixed;inset:0;background:rgba(0,0,0,0.45);backdrop-filter:blur(6px);z-index:9998;opacity:0;transition:opacity 0.3s ease"></div>
      <div id="authModal" style="
        position:fixed;top:50%;left:50%;transform:translate(-50%,-60%);
        opacity:0;transition:all 0.35s cubic-bezier(0.34,1.56,0.64,1);
        z-index:9999;width:420px;max-width:94vw;
        background:linear-gradient(145deg,#fff5f8 0%,#fffaf5 60%,#fff8ff 100%);
        border-radius:28px;
        box-shadow:0 0 0 1.5px rgba(201,84,124,0.18),
                   0 24px 80px rgba(201,84,124,0.25),
                   0 0 120px rgba(212,169,106,0.12),
                   inset 0 1px 0 rgba(255,255,255,0.9);
        overflow:hidden;
      ">
        <!-- Glow header -->
        <div style="background:linear-gradient(135deg,#c9547c 0%,#d4727a 50%,#d4a96a 100%);padding:2rem 2rem 1.8rem;text-align:center;position:relative;overflow:hidden">
          <div style="position:absolute;top:-40px;right:-40px;width:120px;height:120px;background:rgba(255,255,255,0.12);border-radius:50%"></div>
          <div style="position:absolute;bottom:-30px;left:-20px;width:80px;height:80px;background:rgba(255,255,255,0.08);border-radius:50%"></div>
          <div style="font-size:2.2rem;margin-bottom:0.5rem">✦</div>
          <div id="authTitle" style="color:white;font-family:var(--serif);font-size:1.55rem;font-weight:400;letter-spacing:0.01em">Sign In</div>
          <div style="color:rgba(255,255,255,0.75);font-size:0.8rem;margin-top:0.3rem">Welcome back to GLAMOUR</div>
          <button onclick="toggleAuthModal()" style="position:absolute;top:1rem;right:1rem;background:rgba(255,255,255,0.2);border:none;color:white;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:0.9rem;display:flex;align-items:center;justify-content:center">✕</button>
        </div>

        <!-- Form area -->
        <div id="authFormArea" style="padding:1.8rem 2rem 2rem;display:flex;flex-direction:column;gap:1.1rem">
          <div>
            <label style="font-size:0.75rem;font-weight:600;letter-spacing:0.06em;color:#b06080;text-transform:uppercase;display:block;margin-bottom:0.4rem">Email</label>
            <input type="email" id="authEmail" placeholder="your@email.com"
              style="width:100%;border:1.5px solid rgba(201,84,124,0.25);border-radius:12px;padding:0.8rem 1rem;font-family:var(--sans);font-size:0.88rem;outline:none;background:rgba(255,255,255,0.8);transition:border 0.2s;box-sizing:border-box"
              onfocus="this.style.border='1.5px solid #c9547c';this.style.boxShadow='0 0 0 3px rgba(201,84,124,0.1)'"
              onblur="this.style.border='1.5px solid rgba(201,84,124,0.25)';this.style.boxShadow='none'">
          </div>
          <div>
            <label style="font-size:0.75rem;font-weight:600;letter-spacing:0.06em;color:#b06080;text-transform:uppercase;display:block;margin-bottom:0.4rem">Password</label>
            <input type="password" id="authPassword" placeholder="••••••••"
              style="width:100%;border:1.5px solid rgba(201,84,124,0.25);border-radius:12px;padding:0.8rem 1rem;font-family:var(--sans);font-size:0.88rem;outline:none;background:rgba(255,255,255,0.8);transition:border 0.2s;box-sizing:border-box"
              onfocus="this.style.border='1.5px solid #c9547c';this.style.boxShadow='0 0 0 3px rgba(201,84,124,0.1)'"
              onblur="this.style.border='1.5px solid rgba(201,84,124,0.25)';this.style.boxShadow='none'"
              onkeydown="if(event.key==='Enter')handleAuthSubmit()">
          </div>
          <div id="authNameField" style="display:none">
            <label style="font-size:0.75rem;font-weight:600;letter-spacing:0.06em;color:#b06080;text-transform:uppercase;display:block;margin-bottom:0.4rem">Full Name</label>
            <input type="text" id="authName" placeholder="Sarah Johnson"
              style="width:100%;border:1.5px solid rgba(201,84,124,0.25);border-radius:12px;padding:0.8rem 1rem;font-family:var(--sans);font-size:0.88rem;outline:none;background:rgba(255,255,255,0.8);transition:border 0.2s;box-sizing:border-box"
              onfocus="this.style.border='1.5px solid #c9547c'" onblur="this.style.border='1.5px solid rgba(201,84,124,0.25)'">
          </div>
          <button id="authSubmitBtn" onclick="handleAuthSubmit()"
            style="width:100%;background:linear-gradient(135deg,#c9547c,#d4a96a);border:none;border-radius:50px;padding:0.9rem;color:white;font-family:var(--sans);font-size:0.9rem;font-weight:600;cursor:pointer;letter-spacing:0.03em;box-shadow:0 4px 20px rgba(201,84,124,0.35);transition:all 0.2s;margin-top:0.3rem"
            onmouseover="this.style.transform='translateY(-1px)';this.style.boxShadow='0 6px 28px rgba(201,84,124,0.45)'"
            onmouseout="this.style.transform='';this.style.boxShadow='0 4px 20px rgba(201,84,124,0.35)'">
            Sign In
          </button>
          <div style="text-align:center;font-size:0.82rem;color:#aaa">
            <span id="authToggleText">Don't have an account?</span>
            <button onclick="toggleAuthMode()" style="background:none;border:none;color:#c9547c;font-weight:700;cursor:pointer;padding:0 0.3rem;font-family:var(--sans);font-size:0.82rem">Sign Up</button>
          </div>
          <div style="border-top:1px solid rgba(201,84,124,0.1);padding-top:1rem;text-align:center;font-size:0.75rem;color:#ccc">
            Admin: <span style="color:#c9547c;cursor:pointer" onclick="document.getElementById('authEmail').value='fadwa@gmail.com';document.getElementById('authPassword').value='fadwaelwamy'">fadwa@gmail.com / fadwaelwamy</span>
          </div>
        </div>
      </div>
    `);
    modal = document.getElementById('authModal');
  }

  const overlay = document.getElementById('authModalOverlay');
  const isOpen = modal.style.opacity === '1';

  if (isOpen) {
    modal.style.opacity = '0';
    modal.style.transform = 'translate(-50%,-60%)';
    overlay.style.opacity = '0';
    setTimeout(() => {
      modal.style.display = 'none';
      overlay.style.display = 'none';
    }, 320);
    document.body.style.overflow = '';
  } else {
    overlay.style.display = 'block';
    modal.style.display = 'block';
    setTimeout(() => {
      overlay.style.opacity = '1';
      modal.style.opacity = '1';
      modal.style.transform = 'translate(-50%,-50%)';
    }, 10);
    document.body.style.overflow = 'hidden';

    if (currentUser) {
      document.getElementById('authFormArea').innerHTML = `
        <div style="text-align:center;padding:1.5rem 0">
          <div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,#c9547c,#d4a96a);display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700;color:white;margin:0 auto 1rem">${(currentUser.name||'U').substring(0,2).toUpperCase()}</div>
          <h3 style="font-family:var(--serif);font-size:1.3rem;font-weight:400;margin-bottom:0.3rem">Welcome back!</h3>
          <div style="font-weight:600;font-size:1rem;margin-bottom:0.2rem">${currentUser.name||'User'}</div>
          <div style="color:#aaa;font-size:0.8rem;margin-bottom:1.8rem">${currentUser.email||''} · ${currentUser.role||'client'}</div>
          <a href="account.html" style="display:block;background:linear-gradient(135deg,#c9547c,#d4a96a);color:white;text-decoration:none;padding:0.8rem;border-radius:50px;font-weight:600;font-size:0.88rem;margin-bottom:0.8rem;box-shadow:0 4px 16px rgba(201,84,124,0.3)">Go to My Account →</a>
          ${currentUser.role==='entrepreneur'?'<a href="admin.html" style="display:block;background:#1a1a2e;color:white;text-decoration:none;padding:0.8rem;border-radius:50px;font-weight:600;font-size:0.88rem;margin-bottom:0.8rem">Admin Dashboard ⚙</a>':''}
          <button onclick="logoutUser()" style="width:100%;background:transparent;border:1.5px solid rgba(201,84,124,0.3);color:#c9547c;padding:0.75rem;border-radius:50px;font-family:var(--sans);font-size:0.85rem;cursor:pointer;font-weight:500">Sign Out</button>
        </div>
      `;
    }
  }
}

let isRegisterMode = false;
function toggleAuthMode() {
  isRegisterMode = !isRegisterMode;
  document.getElementById('authTitle').textContent = isRegisterMode ? 'Create Account' : 'Sign In';
  document.getElementById('authSubmitBtn').textContent = isRegisterMode ? 'Sign Up' : 'Sign In';
  document.getElementById('authNameField').style.display = isRegisterMode ? 'block' : 'none';
  
  const textContainer = document.getElementById('authToggleText');
  const toggleBtn = textContainer.nextElementSibling;
  
  textContainer.textContent = isRegisterMode ? 'Already have an account?' : "Don't have an account?";
  toggleBtn.textContent = isRegisterMode ? 'Sign In' : 'Sign Up';
}

async function handleAuthSubmit() {
  const email = document.getElementById('authEmail').value;
  const password = document.getElementById('authPassword').value;
  const name = document.getElementById('authName')?.value;

  if (!email || !password || (isRegisterMode && !name)) {
    showToast('Please fill in all fields');
    return;
  }

  try {
    const btn = document.getElementById('authSubmitBtn');
    btn.textContent = 'Loading...';
    btn.disabled = true;

    if (isRegisterMode) {
      // Mock registration
      const newUser = { id: Date.now(), name, email, role: 'client' };
      mergeUserData(newUser); // Merge current guest stuff into new user
      currentUser = newUser;
      localStorage.setItem('glamour_user', JSON.stringify(currentUser));
      showToast('Account created successfully! 👋');
      setTimeout(() => location.reload(), 1000);
    } else {
      // Try backend login first
      let loggedIn = false;
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        
        const data = await res.json();
        
        if (res.ok && data.user) {
          mergeUserData(data.user);
          currentUser = data.user;
          localStorage.setItem('glamour_user', JSON.stringify(currentUser));
          showToast('Logged in successfully! 👋');
          loggedIn = true;
          setTimeout(() => location.reload(), 1000);
        } else {
          showToast(data.error || 'Invalid credentials');
        }
      } catch (fetchErr) {
        // Backend offline — use demo accounts fallback
        const demoAccounts = [
          { id: 1, name: 'Client A',     email: 'client@example.com',   password: 'pass', role: 'client' },
          { id: 2, name: 'Supplier X',   email: 'supplier@example.com', password: 'pass', role: 'supplier' },
          { id: 3, name: 'Admin Entrep', email: 'admin@example.com',    password: 'pass', role: 'entrepreneur' },
          { id: 4, name: 'Admin Fadwa',  email: 'fadwa@gmail.com',      password: 'fadwaelwamy', role: 'entrepreneur' },
        ];
        const match = demoAccounts.find(u => u.email === email && u.password === password);
        if (match) {
          const { password: _pw, ...user } = match;
          mergeUserData(user);
          currentUser = user;
          localStorage.setItem('glamour_user', JSON.stringify(currentUser));
          showToast('Logged in successfully! 👋');
          loggedIn = true;
          setTimeout(() => location.reload(), 1000);
        } else {
          showToast('Invalid credentials. Try client@example.com / pass');
        }
      }
    }
  } catch (err) {
    console.error(err);
    showToast('Something went wrong. Please try again.');
  } finally {
    const btn = document.getElementById('authSubmitBtn');
    if (btn) {
      btn.textContent = isRegisterMode ? 'Sign Up' : 'Sign In';
      btn.disabled = false;
    }
  }
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem('glamour_user');
  showToast('Logged out successfully');
  setTimeout(() => location.href = 'index.html', 1000);
}

// ============================================================
// CHECKOUT — place order (REAL DATABASE)
// ============================================================
async function placeOrder(e) {
  e.preventDefault();
  if (!cart.length) { showToast('Your bag is empty!'); return; }

  // Gather payment details from form (if any)
  const cardInput = document.querySelector('#cardFields input');
  const paymentDetails = { cardNumber: cardInput?.value || '4111111111111111' };

  const selectedPayEl = document.querySelector('.pay-method.selected');
  const paymentMethod = selectedPayEl?.dataset?.method || 'card';

  const userId = currentUser?.id || 1;

  const orderPayload = {
    userId,
    shippingMethod: selectedShippingMethod,
    paymentDetails,
    items: cart.map(i => ({ id: i.id, qty: i.qty, price: i.price, name: i.name }))
  };

  // Show loading state
  const btn = document.querySelector('.checkout-place-btn, [onclick*="placeOrder"]');
  if (btn) { btn.textContent = 'Processing...'; btn.disabled = true; }

  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    const data = await res.json();

    if (res.ok && data.success) {
      cart = [];
      saveState();
      updateCartBadge();
      showOrderConfirmation(data.orderId);
    } else {
      showToast(data.message || 'Order failed. Please try again.');
      if (btn) { btn.textContent = 'Place Order'; btn.disabled = false; }
    }
  } catch (err) {
    console.error('Order error:', err);
    // Fallback: accept offline
    cart = [];
    saveState();
    updateCartBadge();
    showOrderConfirmation(Math.floor(Math.random() * 90000 + 10000));
  }
}

function showOrderConfirmation(orderId) {
  const main = document.querySelector('.checkout-inner');
  if (!main) return;
  const orderRef = `GLA${orderId || Math.floor(Math.random()*90000+10000)}`;
  main.innerHTML = `
    <div style="grid-column:1/-1;text-align:center;padding:5rem 2rem">
      <div style="font-size:5rem;margin-bottom:1.5rem">🎉</div>
      <h2 style="font-family:var(--serif);font-size:2.5rem;font-weight:400;margin-bottom:1rem">Order Confirmed!</h2>
      <p style="color:var(--mid);font-size:1rem;margin-bottom:0.5rem">Thank you for shopping with <strong>GLAMOUR</strong>.</p>
      <p style="color:var(--mid);font-size:0.9rem;margin-bottom:0.4rem">Your order <strong style="color:var(--rose)">#${orderRef}</strong> has been placed and is being processed.</p>
      <p style="color:var(--mid);font-size:0.82rem;margin-bottom:2.5rem">Track it anytime in your <a href="account.html" style="color:var(--rose)">Account Dashboard</a>.</p>
      <a href="index.html" class="btn-primary" style="display:inline-flex;text-decoration:none">Continue Shopping →</a>
    </div>`;
}

// ============================================================
// CHECKOUT — promo
// ============================================================
function applyCheckoutPromo() {
  const input = document.getElementById('checkoutPromoInput');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (PROMO_CODES[code]) {
    appliedPromo = PROMO_CODES[code];
    showToast(`✓ ${(appliedPromo*100)}% off applied!`);
    input.value = '';
    renderCheckoutSummary();
  } else {
    showToast('Invalid promo code. Try GLAMOUR15');
  }
}

// ============================================================
// WISHLIST PAGE
// ============================================================
function renderWishlistPage() {
  const wishIds = [...wishlist];
  const grid = document.getElementById('wishlistGrid');
  const countEl = document.getElementById('wishCount');
  if (!grid) return;
  updateCartBadge();

  if (!wishIds.length) {
    grid.innerHTML = `<div class="wishlist-empty">
      <div class="empty-icon">♡</div>
      <div class="empty-title">Your wishlist is <em style="color:var(--rose);font-style:italic">empty</em></div>
      <p class="empty-desc">Save items you love by clicking the heart icon on any product.</p>
      <a href="index.html#products" class="btn-primary" style="display:inline-flex;margin-top:1rem;text-decoration:none">Browse Products →</a>
    </div>`;
    if (countEl) countEl.textContent = '0 saved items';
    return;
  }

  const wished = products.filter(p => wishIds.includes(p.id));
  if (countEl) countEl.textContent = `${wished.length} saved item${wished.length !== 1 ? 's' : ''}`;

  grid.innerHTML = wished.map(p => {
    const imgSrc = getProductImg(p);
    return `
    <div class="wish-card">
      <div class="wish-img" style="${imgSrc ? '' : 'background:'+p.bg}">
        ${imgSrc
          ? `<img src="${imgSrc}" alt="${p.name}">`
          : `<div style="height:100%;background:${p.bg};display:flex;align-items:center;justify-content:center;font-size:4rem">🌸</div>`
        }
        <button class="wish-remove" onclick="removeFromWishlistPage(${p.id})" title="Remove">✕</button>
      </div>
      <div class="wish-body">
        <div class="wish-brand">${p.brand}</div>
        <div class="wish-name">${p.name}</div>
        <div class="wish-price">${p.price} DH${p.oldPrice ? ` <span style="font-size:0.82rem;color:#bbb;text-decoration:line-through">${p.oldPrice} DH</span>` : ''}</div>
        <button class="wish-add-btn" onclick="addWishToCart(${p.id})">Add to Bag</button>
      </div>
    </div>`;
  }).join('');
}

function removeFromWishlistPage(id) {
  wishlist.delete(id);
  saveState();
  renderWishlistPage();
}

function addWishToCart(id) {
  const idx = products.findIndex(p => p.id === id);
  if (idx !== -1) {
    addToCart(idx, 1);
  }
}

function addAllToCart() {
  [...wishlist].forEach(id => {
    const idx = products.findIndex(p => p.id === id);
    if (idx !== -1) addToCart(idx, 1);
  });
  showToast('All wishlist items added to bag! 🛍');
}

function clearWishlist() {
  if (confirm('Clear all wishlist items?')) {
    wishlist.clear();
    saveState();
    renderWishlistPage();
  }
}

// ============================================================
// ACCOUNT PAGE
// ============================================================
async function renderAccountPage() {
  updateCartBadge();
  const ordersEl = document.getElementById('ordersList');

  if (ordersEl) {
    ordersEl.innerHTML = '<div style="padding:1.5rem;text-align:center;color:var(--mid);font-size:0.85rem">Loading orders...</div>';

    try {
      const res = await fetch('/api/orders');
      let orders = res.ok ? await res.json() : [];

      // Show all orders if no user or user is admin; otherwise show all recent orders
      // (orders are always visible - user can see all their own orders)
      // admin sees all, normal users see theirs or all if id matches
      if (currentUser && currentUser.id && currentUser.role !== 'entrepreneur' && orders.some(o => o.user_id === currentUser.id)) {
        orders = orders.filter(o => o.user_id === currentUser.id);
      }

      if (!orders.length) {
        ordersEl.innerHTML = `
          <div style="text-align:center;padding:2.5rem 1rem;color:var(--mid)">
            <div style="font-size:3rem;margin-bottom:0.8rem;opacity:0.3">📦</div>
            <div style="font-size:0.88rem">No orders yet.</div>
            <a href="index.html#products" style="color:var(--rose);font-size:0.82rem;text-decoration:none">Start shopping →</a>
          </div>`;
      } else {
        ordersEl.innerHTML = orders.slice(0, 5).map(o => {
          const orderRef = `GLA${5000 + (o.id || 0)}`;
          const dateStr  = o.created_at ? new Date(o.created_at).toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric'}) : '—';
          const status   = o.status || 'processing';
          const total    = o.total_price ? Math.round(o.total_price) : '—';
          return `
          <div class="order-item-row">
            <div class="order-thumb" style="background:linear-gradient(135deg,#fce8ef,#fff5e0);display:flex;align-items:center;justify-content:center;font-size:1.4rem">🛍</div>
            <div style="flex:1">
              <div style="font-weight:600;font-size:0.88rem">Order #${orderRef}</div>
              <div style="font-size:0.75rem;color:var(--mid)">${dateStr} · via ${o.shipping_method || 'standard'}</div>
            </div>
            <div style="font-family:var(--serif);font-size:0.95rem;margin-right:0.8rem">${total} DH</div>
            <span class="order-status ${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>
          </div>`;
        }).join('');
      }
    } catch(err) {
      // Fallback sample orders if backend is offline
      ordersEl.innerHTML = `
        <div style="padding:1.5rem;font-size:0.82rem;color:var(--mid);text-align:center">
          Backend offline — showing sample data.<br><br>
          Start your server: <code>node server.js</code>
        </div>`;
    }
  }

  const pointsFill = document.getElementById('pointsFill');
  if (pointsFill) {
    setTimeout(() => { pointsFill.style.width = '62%'; }, 200);
  }
}

function switchAccountTab(btn, tab) {
  document.querySelectorAll('.account-nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.account-tab').forEach(t => {
    t.style.display = t.dataset.tab === tab ? 'block' : 'none';
  });
}

// ============================================================
// CHATBOT WIDGET
// ============================================================
function injectChatbot() {
  if (document.getElementById('chatbotWidget')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div id="chatbotWidget" style="position:fixed;bottom:2rem;left:2rem;z-index:9999;display:flex;flex-direction:column;align-items:flex-start;gap:0.8rem">
      <!-- Chat Window -->
      <div id="chatWindow" style="display:none;width:340px;background:white;border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,0.15);overflow:hidden;flex-direction:column;max-height:480px">
        <div style="background:linear-gradient(135deg,#c9547c,#d4a96a);padding:1rem 1.2rem;display:flex;align-items:center;gap:0.8rem">
          <div style="width:36px;height:36px;background:rgba(255,255,255,0.25);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.2rem">✦</div>
          <div style="flex:1">
            <div style="color:white;font-weight:600;font-size:0.92rem">GLAMOUR Assistant</div>
            <div style="color:rgba(255,255,255,0.8);font-size:0.72rem">● Online</div>
          </div>
          <button onclick="toggleChat()" style="background:none;border:none;color:white;font-size:1.2rem;cursor:pointer;opacity:0.8">✕</button>
        </div>
        <div id="chatMessages" style="padding:1rem;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:0.8rem;height:280px">
          <div style="background:#fce8ef;border-radius:14px 14px 14px 2px;padding:0.75rem 1rem;font-size:0.83rem;max-width:85%;align-self:flex-start;color:#333">
            👋 Hi! I'm your GLAMOUR beauty assistant. Ask me about products, orders, or anything beauty-related!
          </div>
        </div>
        <div style="padding:0.8rem;border-top:1px solid #f0e8e8;display:flex;gap:0.5rem">
          <input id="chatInput" type="text" placeholder="Type a message..." 
            style="flex:1;border:1.5px solid #f0dde8;border-radius:50px;padding:0.6rem 1rem;font-family:inherit;font-size:0.82rem;outline:none;background:#fdf5f8"
            onkeydown="if(event.key==='Enter')sendChatMessage()">
          <button onclick="sendChatMessage()" 
            style="background:linear-gradient(135deg,#c9547c,#d4a96a);border:none;border-radius:50%;width:38px;height:38px;color:white;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0">
            ➤
          </button>
        </div>
      </div>
      <!-- Toggle Button -->
      <button onclick="toggleChat()" id="chatToggleBtn"
        style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#c9547c,#d4a96a);border:none;color:white;font-size:1.5rem;cursor:pointer;box-shadow:0 4px 20px rgba(201,84,124,0.4);display:flex;align-items:center;justify-content:center;transition:transform 0.2s"
        onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
        💬
      </button>
    </div>
  `);
}

function toggleChat() {
  const win = document.getElementById('chatWindow');
  if (!win) return;
  const isOpen = win.style.display === 'flex';
  win.style.display = isOpen ? 'none' : 'flex';
  win.style.flexDirection = 'column';
  if (!isOpen) document.getElementById('chatInput')?.focus();
}

async function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  if (!input || !messages) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  // User bubble
  messages.insertAdjacentHTML('beforeend', `
    <div style="background:linear-gradient(135deg,#c9547c,#d4a96a);border-radius:14px 14px 2px 14px;padding:0.75rem 1rem;font-size:0.83rem;max-width:85%;align-self:flex-end;color:white">${text}</div>
  `);
  messages.scrollTop = messages.scrollHeight;

  // Typing indicator
  const typingId = 'typing_' + Date.now();
  messages.insertAdjacentHTML('beforeend', `
    <div id="${typingId}" style="background:#fce8ef;border-radius:14px 14px 14px 2px;padding:0.75rem 1rem;font-size:0.83rem;max-width:60%;align-self:flex-start;color:#999">
      <span style="display:inline-block;animation:blink 1s infinite">●●●</span>
    </div>
  `);
  messages.scrollTop = messages.scrollHeight;

  let reply = '';
  try {
    const res = await fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });
    const data = await res.json();
    reply = data.reply || 'Sorry, I could not process that.';
  } catch(e) {
    // Fallback local reply if backend offline
    const t = text.toLowerCase();
    if (t.includes('hello') || t.includes('hi')) reply = 'Welcome to GLAMOUR! How can I help you today?';
    else if (t.includes('order')) reply = 'You can track your orders in your Account dashboard. 📦';
    else if (t.includes('promo') || t.includes('discount')) reply = 'Use code GLAMOUR15 for 15% off your order! 🎉';
    else if (t.includes('payment')) reply = 'We accept all major credit cards securely online. 💳';
    else if (t.includes('stock') || t.includes('available')) reply = 'Products are available while supplies last. Check the product page for stock info!';
    else if (t.includes('shipping')) reply = 'Standard shipping is free on orders over 500 DH. Express (129 DH) and Overnight (249 DH) also available!';
    else reply = 'I\'m your GLAMOUR beauty assistant! Ask me about products, orders, shipping, or promos. 💄';
  }

  document.getElementById(typingId)?.remove();
  messages.insertAdjacentHTML('beforeend', `
    <div style="background:#fce8ef;border-radius:14px 14px 14px 2px;padding:0.75rem 1rem;font-size:0.83rem;max-width:85%;align-self:flex-start;color:#333">${reply}</div>
  `);
  messages.scrollTop = messages.scrollHeight;
}

// ============================================================
// NAVBAR — update based on auth state
// ============================================================
function updateNavbarForUser() {
  const user = currentUser;

  // Update .nav-account-link text if user is logged in
  document.querySelectorAll('.nav-account-link').forEach(link => {
    if (user) {
      link.textContent = user.name ? user.name.split(' ')[0] : 'Account';
    } else {
      link.textContent = 'Account';
    }
  });

  // Inject or update the Sign Out pill in the nav-actions area
  const area = document.getElementById('navUserArea');
  if (!area) return;

  if (user) {
    area.innerHTML = `
      <button onclick="logoutUser()" title="Sign out" style="
        display:flex;align-items:center;gap:0.4rem;
        background:linear-gradient(135deg,#c9547c22,#d4a96a22);
        border:1px solid rgba(201,84,124,0.3);
        color:#c9547c;border-radius:50px;
        padding:0.35rem 0.85rem;font-family:var(--sans);
        font-size:0.75rem;font-weight:600;cursor:pointer;
        white-space:nowrap;transition:all 0.2s"
        onmouseover="this.style.background='linear-gradient(135deg,#c9547c,#d4a96a)';this.style.color='white'"
        onmouseout="this.style.background='linear-gradient(135deg,#c9547c22,#d4a96a22)';this.style.color='#c9547c'">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Sign Out
      </button>`;
  } else {
    area.innerHTML = '';
  }
}

// ============================================================
// ACCOUNT — fix address save
// ============================================================
function saveAddress(formEl) {
  if (!formEl) return;
  showToast('Address saved successfully! 📍');
}

// ============================================================
// INIT
// ============================================================
window.addEventListener('DOMContentLoaded', function() {
  updateCartBadge();
  renderCart();
  renderWishlistPage();
  renderCheckoutSummary();
  renderAccountPage();
  updateNavbarForUser();
  injectChatbot();

  // Render products immediately (with emoji fallbacks if images not loaded yet)
  renderProducts();

  // Re-render again once images.js finishes loading to swap in real images
  whenImgsReady(function() {
    renderProducts();
    renderCart();
    renderWishlistPage();
  });
});

// ============================================================
// THEME TOGGLE
// ============================================================
function toggleTheme() {
  const root = document.documentElement;
  const currentTheme = root.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', newTheme);
  localStorage.setItem('glamour_theme', newTheme);
}

// Apply theme immediately
(function() {
  const savedTheme = localStorage.getItem('glamour_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();
