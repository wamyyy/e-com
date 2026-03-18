// ============================================================
// GLAMOUR ADMIN — Features (admin-features.js)
// Edit Product Modal, Bulk Delete, Promo Management
// ============================================================

// ─── EDIT PRODUCT MODAL (2.1) ───────────────────────────────
function showEditProductModal(id) {
  var all = window.BACKEND_PRODUCTS || products;
  var prod = all.find(function(p) { return p.id === id; });
  if (!prod) return;
  var ex = document.getElementById('editProductModal');
  if (ex) ex.remove();
  var modal = document.createElement('div');
  modal.id = 'editProductModal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;padding:1rem';

  var cats = ['face','eyes','lips','skincare','tools'].map(function(c) {
    return '<option value="' + c + '"' + (prod.category === c ? ' selected' : '') + '>' + c + '</option>';
  }).join('');

  modal.innerHTML = [
    '<div style="background:#fff;padding:2rem;border-radius:16px;width:480px;max-width:96vw;box-shadow:0 10px 40px rgba(0,0,0,0.2);max-height:90vh;overflow-y:auto">',
    '<h3 style="margin-bottom:1.5rem;font-size:1.3rem;font-weight:500">Edit Product ✏️</h3>',
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">',
    '<div style="grid-column:1/-1">',
    '<label style="font-size:0.72rem;color:#888;font-weight:600;display:block;margin-bottom:0.3rem">Product Name</label>',
    '<input id="eProdName" value="' + (prod.name || '') + '" style="width:100%;padding:0.7rem;border:1.5px solid #e5e7eb;border-radius:8px;box-sizing:border-box;font-size:0.88rem">',
    '</div>',
    '<div>',
    '<label style="font-size:0.72rem;color:#888;font-weight:600;display:block;margin-bottom:0.3rem">Brand</label>',
    '<input id="eProdBrand" value="' + (prod.brand || '') + '" style="width:100%;padding:0.7rem;border:1.5px solid #e5e7eb;border-radius:8px;box-sizing:border-box;font-size:0.88rem">',
    '</div>',
    '<div>',
    '<label style="font-size:0.72rem;color:#888;font-weight:600;display:block;margin-bottom:0.3rem">Category</label>',
    '<select id="eProdCat" style="width:100%;padding:0.7rem;border:1.5px solid #e5e7eb;border-radius:8px;box-sizing:border-box;font-size:0.88rem">' + cats + '</select>',
    '</div>',
    '<div>',
    '<label style="font-size:0.72rem;color:#888;font-weight:600;display:block;margin-bottom:0.3rem">Price (DH)</label>',
    '<input id="eProdPrice" type="number" value="' + (prod.price || 0) + '" style="width:100%;padding:0.7rem;border:1.5px solid #e5e7eb;border-radius:8px;box-sizing:border-box;font-size:0.88rem">',
    '</div>',
    '<div>',
    '<label style="font-size:0.72rem;color:#888;font-weight:600;display:block;margin-bottom:0.3rem">Stock</label>',
    '<input id="eProdStock" type="number" value="' + (prod.stock || 0) + '" style="width:100%;padding:0.7rem;border:1.5px solid #e5e7eb;border-radius:8px;box-sizing:border-box;font-size:0.88rem">',
    '</div>',
    '<div style="grid-column:1/-1">',
    '<label style="font-size:0.72rem;color:#888;font-weight:600;display:block;margin-bottom:0.3rem">Description</label>',
    '<textarea id="eProdDesc" style="width:100%;padding:0.7rem;border:1.5px solid #e5e7eb;border-radius:8px;height:80px;resize:vertical;box-sizing:border-box;font-size:0.88rem">' + (prod.description || '') + '</textarea>',
    '</div>',
    '</div>',
    '<div style="display:flex;justify-content:flex-end;gap:0.8rem">',
    '<button onclick="document.getElementById(\'editProductModal\').remove()" style="padding:0.65rem 1.2rem;border:1.5px solid #e5e7eb;background:#f9fafb;border-radius:50px;cursor:pointer;font-weight:600">Cancel</button>',
    '<button onclick="submitEditProduct(' + id + ')" style="padding:0.65rem 1.5rem;border:none;background:#c4616f;color:white;border-radius:50px;cursor:pointer;font-weight:600">Save Changes</button>',
    '</div>',
    '</div>'
  ].join('');

  document.body.appendChild(modal);
}

async function submitEditProduct(id) {
  var body = {
    name: document.getElementById('eProdName').value,
    brand: document.getElementById('eProdBrand').value,
    category: document.getElementById('eProdCat').value,
    price: parseFloat(document.getElementById('eProdPrice').value),
    stock: parseInt(document.getElementById('eProdStock').value),
    description: document.getElementById('eProdDesc').value
  };
  try {
    var res = await fetch('http://localhost:3000/api/products/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (res.ok) {
      showToast('Product updated! ✓');
      var updated = await fetch('http://localhost:3000/api/products');
      window.BACKEND_PRODUCTS = await updated.json();
    } else { throw new Error('Update failed'); }
  } catch (e) {
    showToast('Offline: Updated locally');
    if (window.BACKEND_PRODUCTS) {
      var idx = window.BACKEND_PRODUCTS.findIndex(function(p) { return p.id === id; });
      if (idx !== -1) Object.assign(window.BACKEND_PRODUCTS[idx], body);
    }
  }
  document.getElementById('editProductModal').remove();
  renderAdminProducts();
}

// ─── BULK DELETE (2.4) ───────────────────────────────────────
function toggleSelectAll(cb) {
  document.querySelectorAll('.prod-select').forEach(function(c) { c.checked = cb.checked; });
}

async function bulkDelete() {
  var selected = Array.from(document.querySelectorAll('.prod-select:checked')).map(function(c) { return parseInt(c.value); });
  if (!selected.length) { showToast('No products selected'); return; }
  if (!confirm('Delete ' + selected.length + ' product(s)?')) return;
  try {
    await Promise.all(selected.map(function(id) { return fetch('http://localhost:3000/api/products/' + id, { method: 'DELETE' }); }));
    showToast(selected.length + ' products deleted');
    var updated = await fetch('http://localhost:3000/api/products');
    window.BACKEND_PRODUCTS = await updated.json();
  } catch (e) {
    if (window.BACKEND_PRODUCTS) {
      window.BACKEND_PRODUCTS = window.BACKEND_PRODUCTS.filter(function(p) { return !selected.includes(p.id); });
    }
    showToast(selected.length + ' products removed');
  }
  renderAdminProducts();
}

// ─── PROMO CODE MANAGEMENT (2.3) ────────────────────────────
async function loadPromos() {
  var tbody = document.getElementById('promosTable');
  if (!tbody) return;
  try {
    var res = await fetch('http://localhost:3000/api/promos');
    var promos = await res.json();
    tbody.innerHTML = promos.map(function(pr) {
      return '<tr>' +
        '<td style="font-weight:600;font-family:monospace;font-size:0.9rem">' + pr.code + '</td>' +
        '<td><span style="background:#fce7eb;color:#c4616f;padding:0.2rem 0.7rem;border-radius:50px;font-size:0.75rem;font-weight:700">' + Math.round(pr.discount * 100) + '% OFF</span></td>' +
        '<td>' + pr.uses_left + '</td>' +
        '<td><span style="background:' + (pr.active ? '#dcfce7' : '#fee2e2') + ';color:' + (pr.active ? '#166534' : '#991b1b') + ';padding:0.2rem 0.7rem;border-radius:50px;font-size:0.72rem;font-weight:700">' + (pr.active ? 'Active' : 'Inactive') + '</span></td>' +
        '<td><button onclick="togglePromo(' + pr.id + ')" style="background:none;border:1.5px solid #e5e7eb;padding:0.3rem 0.8rem;border-radius:50px;cursor:pointer;font-size:0.72rem">' + (pr.active ? 'Deactivate' : 'Activate') + '</button></td>' +
        '</tr>';
    }).join('');
  } catch (e) {
    if (tbody) tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:2rem;color:#888">Start the server (node server.js) to load promo codes</td></tr>';
  }
}

async function togglePromo(id) {
  try {
    await fetch('http://localhost:3000/api/promos/' + id + '/toggle', { method: 'PATCH' });
    loadPromos();
  } catch (e) { showToast('Server offline'); }
}

function showAddPromoModal() {
  var code = prompt('Enter promo code (e.g. SUMMER25):');
  if (!code || !code.trim()) return;
  var discountStr = prompt('Enter discount as decimal (e.g. 0.25 for 25%):');
  var discount = parseFloat(discountStr);
  if (isNaN(discount) || discount <= 0 || discount >= 1) { showToast('Invalid discount value'); return; }
  fetch('http://localhost:3000/api/promos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code: code.trim().toUpperCase(), discount: discount })
  }).then(function(r) { return r.json(); })
    .then(function(d) {
      if (d.success) { showToast('Promo code added! 🎫'); loadPromos(); }
      else showToast(d.error || 'Failed to add promo');
    })
    .catch(function() { showToast('Server offline'); });
}
