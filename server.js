const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

const dbPath = path.join(__dirname, 'ecommerce.db');
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err) => {
    if (err) console.error(err.message);
});

// ==========================================
// RATE LIMITING — Protect login endpoint (3.2)
// ==========================================
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { error: 'Too many login attempts. Try again in 15 minutes.' }
});

// ==========================================
// INPUT VALIDATION (3.3)
// ==========================================
function validateProduct({ name, price }) {
    if (!name || typeof name !== 'string' || name.length > 200) return 'Invalid product name';
    if (isNaN(price) || price < 0 || price > 100000) return 'Invalid price';
    return null;
}

// ==========================================
// 1. PRODUCTS & STOCK & CATALOG
// ==========================================
app.get('/api/products', (req, res) => {
    db.all(`SELECT * FROM products`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.get('/api/products/:id', (req, res) => {
    const { id } = req.params;
    db.get(`SELECT * FROM products WHERE id = ?`, [id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        let alert = null;
        if (row && row.stock === 0) alert = "Out of stock! Please contact supplier.";
        res.json({ product: row, alert });
    });
});

app.post('/api/products', (req, res) => {
    const validErr = validateProduct(req.body);
    if (validErr) return res.status(400).json({ error: validErr });
    const { brand, name, category, price, stock } = req.body;
    db.run(`INSERT INTO products (brand, name, category, price, stock, isPromoted) VALUES (?, ?, ?, ?, ?, 0)`,
        [brand || 'Unknown', name, category || 'face', price, stock || 10], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, id: this.lastID });
    });
});

// PUT — Edit Product (2.2)
app.put('/api/products/:id', (req, res) => {
    const { name, brand, category, price, stock, description } = req.body;
    db.run(
        `UPDATE products SET name=?, brand=?, category=?, price=?, stock=?, description=? WHERE id=?`,
        [name, brand, category, price, stock, description, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true });
        }
    );
});

app.delete('/api/products/:id', (req, res) => {
    db.run(`DELETE FROM products WHERE id = ?`, [req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

// ==========================================
// PRODUCT REVIEWS (1.2)
// ==========================================
app.get('/api/products/:id/reviews', (req, res) => {
    db.all(
        `SELECT r.*, u.name FROM reviews r LEFT JOIN users u ON r.user_id=u.id WHERE r.product_id=?`,
        [req.params.id], (err, rows) => res.json(rows || [])
    );
});

app.post('/api/products/:id/reviews', (req, res) => {
    const { userId, rating, comment } = req.body;
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ error: 'Rating must be 1-5' });
    db.run(
        `INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (?,?,?,?)`,
        [req.params.id, userId || 1, rating, comment],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, id: this.lastID });
        }
    );
});

// ==========================================
// PROMO CODES — DB-driven (1.4)
// ==========================================
app.post('/api/products/promotions', (req, res) => {
    const { promoCode, cartTotal } = req.body;
    db.get(
        `SELECT * FROM promo_codes WHERE code=? AND active=1 AND uses_left>0`,
        [promoCode],
        (err, row) => {
            if (!row) return res.status(400).json({ success: false, message: 'Invalid or expired promo code' });
            db.run(`UPDATE promo_codes SET uses_left=uses_left-1 WHERE id=?`, [row.id]);
            res.json({ success: true, discount: row.discount, newTotal: cartTotal * (1 - row.discount) });
        }
    );
});

// ==========================================
// PROMO CODE ADMIN ROUTES (2.3)
// ==========================================
app.get('/api/promos', (req, res) => {
    db.all(`SELECT * FROM promo_codes ORDER BY id DESC`, [], (err, rows) => res.json(rows || []));
});

app.post('/api/promos', (req, res) => {
    const { code, discount } = req.body;
    db.run(
        `INSERT INTO promo_codes (code, discount) VALUES (?,?)`,
        [code.toUpperCase(), discount],
        function(err) {
            if (err) return res.status(400).json({ error: 'Code already exists' });
            res.json({ success: true, id: this.lastID });
        }
    );
});

app.patch('/api/promos/:id/toggle', (req, res) => {
    db.run(
        `UPDATE promo_codes SET active = CASE WHEN active=1 THEN 0 ELSE 1 END WHERE id=?`,
        [req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true });
        }
    );
});

// ==========================================
// STOCK ALERTS (1.8)
// ==========================================
app.post('/api/stock-alert', (req, res) => {
    const { productId, email } = req.body;
    if (!email || !productId) return res.status(400).json({ error: 'Missing fields' });
    db.run(
        `INSERT INTO stock_alerts (product_id, email) VALUES (?,?)`,
        [productId, email],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, message: "You'll be notified when this is back in stock!" });
        }
    );
});

// ==========================================
// 2. USER AUTH (with bcrypt — 3.1)
// ==========================================
app.post('/api/auth/login', loginLimiter, (req, res) => {
    const { email, password } = req.body;
    db.get(`SELECT * FROM users WHERE email=?`, [email], async (err, row) => {
        if (err || !row) return res.status(401).json({ error: 'Invalid credentials' });
        // Support both bcrypt hashed and plain text passwords
        let valid = false;
        try {
            valid = await bcrypt.compare(password, row.password);
        } catch(e) {
            valid = password === row.password;
        }
        if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
        res.json({ user: { id: row.id, name: row.name, email: row.email, role: row.role, points: row.points } });
    });
});

app.get('/api/users', (req, res) => {
    db.all(`SELECT id, name, email, role, points FROM users`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Get user points
app.get('/api/users/:id/points', (req, res) => {
    db.get(`SELECT points FROM users WHERE id=?`, [req.params.id], (err, row) => {
        if (err || !row) return res.status(404).json({ error: 'User not found' });
        res.json({ points: row.points });
    });
});

// ==========================================
// 3. ORDERS — with Loyalty Points (1.10)
// ==========================================
app.get('/api/orders', (req, res) => {
    db.all(`
        SELECT orders.*, users.name as customer_name, users.email
        FROM orders
        LEFT JOIN users ON orders.user_id = users.id
        ORDER BY orders.created_at DESC
    `, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/orders', (req, res) => {
    const { userId, items, shippingMethod, paymentDetails } = req.body;
    if (!items || !items.length) {
        return res.status(400).json({ status: 'failed', message: 'No items in order' });
    }

    db.serialize(() => {
        let total = 0;
        items.forEach(i => total += i.price * i.qty);

        db.run(
            `INSERT INTO orders (user_id, status, total_price, shipping_method) VALUES (?, ?, ?, ?)`,
            [userId || 1, 'paid', total, shippingMethod],
            function(err) {
                if (err) return res.status(500).json({ error: err.message });
                const orderId = this.lastID;

                items.forEach(item => {
                    db.run(`INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)`,
                        [orderId, item.id, item.qty, item.price]);
                    db.run(`UPDATE products SET stock = stock - ? WHERE id = ?`, [item.qty, item.id]);
                });

                // Award loyalty points: 1 DH = 1 point (1.10)
                const pointsEarned = Math.floor(total);
                db.run(`UPDATE users SET points = points + ? WHERE id = ?`, [pointsEarned, userId || 1]);

                res.json({
                    success: true,
                    orderId: orderId,
                    pointsEarned: pointsEarned,
                    message: `Order placed! You earned ${pointsEarned} GLAMOUR Points! 🌟`
                });
            }
        );
    });
});

// ==========================================
// 4. SUPPLIER ORDERS
// ==========================================
app.post('/api/supplier/orders', (req, res) => {
    const { supplierId, productId, quantity } = req.body;
    db.run(
        `INSERT INTO supplier_orders (supplier_id, product_id, quantity, status) VALUES (?, ?, ?, ?)`,
        [supplierId, productId, quantity, 'pending'],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, supplierOrderId: this.lastID, message: "Supplier order created." });
        }
    );
});

// ==========================================
// 5. CHATBOT — Smart keyword-based AI (1.1)
// ==========================================
app.post('/api/chatbot', async (req, res) => {
    const { message } = req.body;
    const lower = message.toLowerCase();
    let reply = "I'm sorry, I didn't catch that! Could you rephrase? 😊";

    if (lower.match(/\b(hi|hello|hey|bonjour|salam)\b/)) {
        reply = "Hello gorgeous! Welcome to GLAMOUR ✨ How can I help you today?";
    } else if (lower.match(/\b(order|track|delivery|shipping|livraison)\b/)) {
        reply = "You can track your orders in your Account Dashboard. Standard shipping is free on orders over 500 DH! 📦";
    } else if (lower.match(/\b(promo|discount|code|sale|reduction)\b/)) {
        reply = "Use code GLAMOUR15 for 15% off, BEAUTY20 for 20% off, or WELCOME10 for 10% off your first order! 🎁";
    } else if (lower.match(/\b(stock|available|out of stock)\b/)) {
        reply = "Check the product page for live stock! You can also sign up for back-in-stock alerts on sold-out items 🔔";
    } else if (lower.match(/\b(makeup|lipstick|foundation|eyeshadow|blush|skincare|shade)\b/)) {
        reply = "We carry premium beauty products! Check out our Botanical Shadow Collection or Clean Beauty Complete Set 💄";
    } else if (lower.match(/\b(price|cost|how much|combien)\b/)) {
        reply = "Our prices range from 200 to 1500 DH. Check each product page for exact pricing. We also offer bundle deals! 💛";
    } else if (lower.match(/\b(return|refund|exchange)\b/)) {
        reply = "We accept returns within 14 days of delivery for unused products. Contact us at support@glamour.ma 📩";
    } else if (lower.match(/\b(points|loyalty|reward)\b/)) {
        reply = "You earn 1 GLAMOUR Point per 1 DH spent! 100 points = 10 DH discount. Check your balance in your Account 🏆";
    } else if (lower.match(/\b(thank|thanks|merci|شكرا)\b/)) {
        reply = "You're very welcome! Stay fabulous 💖";
    } else if (lower.match(/\b(contact|email|phone|support)\b/)) {
        reply = "Reach us at support@glamour.ma or use this chat! We're available 9am-6pm, Monday-Saturday 💬";
    }

    res.json({ reply });
});

// ==========================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n✦ GLAMOUR Backend running on http://localhost:${PORT}`);
    console.log(`✦ Features: Reviews, DB Promos, Stock Alerts, Loyalty Points, Rate Limiting\n`);
});
