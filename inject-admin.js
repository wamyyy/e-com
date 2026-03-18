const fs = require('fs');
const path = require('path');

const adminFile = path.join(__dirname, 'admin.html');
let content = fs.readFileSync(adminFile, 'utf8');

// Insert admin-features.js script tag
const scriptTag = '<script src="admin-features.js"></script>';
const promoTab = [
  '<div class="admin-tab" data-tab="promos" style="display:none">',
  '  <div class="table-card">',
  '    <div class="table-header">',
  '      <h3>Promo Codes</h3>',
  '      <button class="btn-primary" style="font-size:0.75rem;padding:0.5rem 1.2rem" onclick="showAddPromoModal()">+ Add Code</button>',
  '    </div>',
  '    <table class="data-table">',
  '      <thead><tr><th>Code</th><th>Discount</th><th>Uses Left</th><th>Status</th><th>Action</th></tr></thead>',
  '      <tbody id="promosTable">',
  '        <tr><td colspan="5" style="text-align:center;padding:2rem;color:#888">Click Promo Codes in the sidebar to load</td></tr>',
  '      </tbody>',
  '    </table>',
  '  </div>',
  '</div>'
].join('\n');

// Inject before </body>
content = content.replace('</body>', scriptTag + '\n' + promoTab + '\n</body>');

fs.writeFileSync(adminFile, content, 'utf8');
console.log('admin.html updated successfully!');
