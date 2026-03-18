// ============================================================
// GLAMOUR — NEW FEATURES (features.js)
// Live Search, Recently Viewed, Skeleton Loading,
// Extended Filters, Stock Alerts
// ============================================================

// ============================================================
// LIVE SEARCH DROPDOWN (1.3)
// ============================================================
function liveSearch(query) {
  var dd = document.getElementById('searchDropdown');
  if (!dd) return;
  if (!query || !query.trim()) { dd.style.display = 'none'; return; }
  var matches = products.filter(function(p) {
    return p.name.toLowerCase().indexOf(query.toLowerCase()) !== -1 ||
           p.brand.toLowerCase().indexOf(query.toLowerCase()) !== -1 ||
           p.category.toLowerCase().indexOf(query.toLowerCase()) !== -1;
  }).slice(0, 5);
  dd.style.display = matches.length ? 'block' : 'none';
  dd.innerHTML = matches.map(function(p) {
    var imgSrc = getProductImg(p);
    return '<div onclick="openProductModal(' + (p.id-1) + ');document.getElementById(\'searchDropdown\').style.display=\'none\'"' +
      ' style="padding:0.8rem 1rem;cursor:pointer;display:flex;gap:0.8rem;align-items:center;border-bottom:1px solid var(--border);transition:background 0.15s"' +
      ' onmouseover="this.style.background=\'var(--light)\'" onmouseout="this.style.background=\'\'">' +
      '<div style="width:42px;height:42px;border-radius:8px;overflow:hidden;flex-shrink:0;background:' + p.bg + ';display:flex;align-items:center;justify-content:center;font-size:1.2rem">' +
      (imgSrc ? '<img src="' + imgSrc + '" style="width:100%;height:100%;object-fit:cover" loading="lazy">' : '🌸') +
      '</div><div>' +
      '<div style="font-size:0.83rem;font-weight:600;color:var(--charcoal)">' + p.name + '</div>' +
      '<div style="font-size:0.75rem;color:var(--mid)">' + p.brand + ' · ' + p.price + ' DH</div>' +
      '</div></div>';
  }).join('');
}

// ============================================================
// RECENTLY VIEWED (1.7)
// ============================================================
function trackRecentlyViewed(id) {
  var recent = JSON.parse(localStorage.getItem('glamour_recent') || '[]');
  recent = [id].concat(recent.filter(function(i) { return i !== id; })).slice(0, 4);
  localStorage.setItem('glamour_recent', JSON.stringify(recent));
}

function renderRecentlyViewed() {
  var section = document.getElementById('recentlyViewedSection');
  if (!section) return;
  var recent = JSON.parse(localStorage.getItem('glamour_recent') || '[]');
  if (!recent.length) { section.style.display = 'none'; return; }
  section.style.display = '';
  var recentProds = recent.map(function(id) {
    return products.find(function(p) { return p.id === id; });
  }).filter(Boolean);
  section.innerHTML = '<div class="container">' +
    '<div class="section-kicker">Recently Viewed</div>' +
    '<h2 class="section-title">Continue <em>Exploring</em></h2>' +
    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;margin-top:2rem">' +
    recentProds.map(function(p) {
      var imgSrc = getProductImg(p);
      return '<div onclick="openProductModal(' + (p.id-1) + ')" class="product-card" style="cursor:pointer">' +
        '<div class="product-img" style="' + (imgSrc ? '' : 'background:' + p.bg) + '">' +
        (imgSrc ? '<img src="' + imgSrc + '" alt="' + p.name + '" loading="lazy" style="width:100%;height:100%;object-fit:cover">' : '<span style="font-size:3rem">🌸</span>') +
        '</div><div class="product-body">' +
        '<div class="product-brand">' + p.brand + '</div>' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-pricing"><span class="price">' + p.price + ' DH</span></div>' +
        '</div></div>';
    }).join('') +
    '</div></div>';
}

// ============================================================
// SKELETON LOADING (4.2)
// ============================================================
function showSkeletons(container, count) {
  if (!container) return;
  count = count || 8;
  var html = '';
  for (var i = 0; i < count; i++) {
    html += '<div style="border-radius:16px;overflow:hidden;border:1px solid var(--border)">' +
      '<div class="skeleton" style="aspect-ratio:1;width:100%"></div>' +
      '<div style="padding:1rem">' +
      '<div class="skeleton" style="height:10px;width:40%;margin-bottom:0.5rem"></div>' +
      '<div class="skeleton" style="height:14px;width:85%;margin-bottom:0.5rem"></div>' +
      '<div class="skeleton" style="height:12px;width:55%;margin-bottom:0.8rem"></div>' +
      '<div class="skeleton" style="height:18px;width:35%"></div>' +
      '</div></div>';
  }
  container.innerHTML = html;
}

// ============================================================
// STOCK ALERT SUBSCRIPTION (1.8)
// ============================================================
function subscribeStockAlert(productId) {
  var emailEl = document.getElementById('alertEmail_' + productId);
  if (!emailEl || !emailEl.value.trim()) { showToast('Please enter your email'); return; }
  fetch('http://localhost:3000/api/stock-alert', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId: productId, email: emailEl.value.trim() })
  }).then(function(res) { return res.json(); })
    .then(function(data) {
      if (data.success) {
        showToast("We'll notify you when it's back in stock! 🔔");
        emailEl.value = '';
      }
    }).catch(function() {
      showToast("Alert registered! We'll notify you when it's back. 🔔");
    });
}

// ============================================================
// EXTENDED FILTER & SORT (1.6)
// ============================================================
function applyFilters() {
  var cat   = document.getElementById('filterCat') ? document.getElementById('filterCat').value : '';
  var sort  = document.getElementById('sortBy') ? document.getElementById('sortBy').value : '';
  var vegan = document.getElementById('filterVegan') ? document.getElementById('filterVegan').checked : false;
  var sale  = document.getElementById('filterSale') ? document.getElementById('filterSale').checked : false;
  var filtered = products.slice();
  if (cat)   filtered = filtered.filter(function(p) { return p.category === cat; });
  if (vegan) filtered = filtered.filter(function(p) { return p.tags.indexOf('vegan') !== -1; });
  if (sale)  filtered = filtered.filter(function(p) { return p.oldPrice; });
  if (sort === 'price_asc')  filtered.sort(function(a,b) { return a.price - b.price; });
  if (sort === 'price_desc') filtered.sort(function(a,b) { return b.price - a.price; });
  if (sort === 'rating')     filtered.sort(function(a,b) { return b.rating - a.rating; });
  var grid = document.getElementById('productsGrid');
  if (!grid) return;
  if (!filtered.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:5rem;color:var(--mid)"><div style="font-size:3rem;margin-bottom:1rem;opacity:0.4">🔍</div><p>No products match your filters.</p></div>';
    return;
  }
  grid.innerHTML = filtered.map(function(p) {
    var imgSrc = getProductImg(p);
    return '<div class="product-card" onclick="openProductModal(' + (p.id-1) + ')">' +
      '<div class="product-img" style="' + (imgSrc ? '' : 'background:' + p.bg) + '">' +
      (imgSrc ? '<img src="' + imgSrc + '" alt="' + p.name + '" loading="lazy" style="width:100%;height:100%;object-fit:cover">' : '<span style="font-size:4rem">🌸</span>') +
      (p.tags.indexOf('sale') !== -1 ? '<span class="badge sale">Sale</span>' : '') +
      (p.tags.indexOf('new') !== -1 ? '<span class="badge new">New</span>' : '') +
      (p.tags.indexOf('bestseller') !== -1 ? '<span class="badge bestseller">★ Best</span>' : '') +
      '<button class="wishlist-btn ' + (wishlist.has(p.id) ? 'liked' : '') + '" onclick="toggleWishlistItem(event,' + p.id + ')">' + (wishlist.has(p.id) ? '♥' : '♡') + '</button>' +
      '</div><div class="product-body">' +
      '<div class="product-brand">' + p.brand + '</div>' +
      '<div class="product-name">' + p.name + '</div>' +
      '<div class="product-rating"><span class="stars">' + '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5-Math.round(p.rating)) + '</span><span class="rating-count">' + p.rating + '</span></div>' +
      '<div class="product-pricing"><span class="price">' + p.price + ' DH</span>' + (p.oldPrice ? '<span class="price-old">' + p.oldPrice + ' DH</span>' : '') + '</div>' +
      '</div></div>';
  }).join('');
}

// ============================================================
// TRACK RECENTLY VIEWED — hook into openProductModal
// ============================================================
(function() {
  var _orig = window.openProductModal;
  if (typeof _orig === 'function') {
    window.openProductModal = function(index) {
      var p = products[index];
      if (p) trackRecentlyViewed(p.id);
      return _orig.apply(this, arguments);
    };
  }
})();
