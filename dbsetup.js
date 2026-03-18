const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'ecommerce.db');
if (fs.existsSync(dbPath)) {
    fs.unlinkSync(dbPath);
    console.log('Removed existing database to start fresh.');
}

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    // 1. Users Table
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT,
        points INTEGER DEFAULT 0
    )`);

    // 2. Products Table
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        brand TEXT,
        name TEXT,
        category TEXT,
        price REAL,
        oldPrice REAL,
        description TEXT,
        stock INTEGER DEFAULT 0,
        supplier_id INTEGER,
        isPromoted BOOLEAN DEFAULT 0,
        FOREIGN KEY (supplier_id) REFERENCES users (id)
    )`);

    // 3. Orders Table
    db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        status TEXT,
        total_price REAL,
        shipping_method TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
    )`);

    // 4. Order Items
    db.run(`CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER,
        product_id INTEGER,
        quantity INTEGER,
        price REAL,
        FOREIGN KEY (order_id) REFERENCES orders (id),
        FOREIGN KEY (product_id) REFERENCES products (id)
    )`);

    // 5. Supplier Orders
    db.run(`CREATE TABLE IF NOT EXISTS supplier_orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        supplier_id INTEGER,
        product_id INTEGER,
        quantity INTEGER,
        status TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (supplier_id) REFERENCES users (id),
        FOREIGN KEY (product_id) REFERENCES products (id)
    )`);

    // 6. Product Reviews (NEW)
    db.run(`CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER,
        user_id INTEGER,
        rating INTEGER,
        comment TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id)
    )`);

    // 7. Promo Codes — DB-driven (NEW)
    db.run(`CREATE TABLE IF NOT EXISTS promo_codes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT UNIQUE,
        discount REAL,
        active INTEGER DEFAULT 1,
        uses_left INTEGER DEFAULT 100
    )`);
    db.run(`INSERT OR IGNORE INTO promo_codes (code, discount) VALUES ('GLAMOUR15', 0.15)`);
    db.run(`INSERT OR IGNORE INTO promo_codes (code, discount) VALUES ('BEAUTY20', 0.20)`);
    db.run(`INSERT OR IGNORE INTO promo_codes (code, discount) VALUES ('WELCOME10', 0.10)`);

    // 8. Stock Alerts (NEW)
    db.run(`CREATE TABLE IF NOT EXISTS stock_alerts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER,
        email TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Insert mock data
    console.log('Inserting mock users...');
    db.run(`INSERT INTO users (name, email, password, role, points) VALUES ('Client A', 'client@example.com', 'pass', 'client', 0)`);
    db.run(`INSERT INTO users (name, email, password, role, points) VALUES ('Supplier X', 'supplier@example.com', 'pass', 'supplier', 0)`);
    db.run(`INSERT INTO users (name, email, password, role, points) VALUES ('Admin Entrep', 'admin@example.com', 'pass', 'entrepreneur', 0)`);
    db.run(`INSERT INTO users (name, email, password, role, points) VALUES ('Admin Fadwa', 'fadwa@gmail.com', 'fadwaelwamy', 'entrepreneur', 1240)`);

    console.log('Inserting mock products...');
    const products = [
        { brand: 'Verdant Essence', name: 'Botanical Shadow Collection', category: 'eyes', price: 540, stock: 50, desc: 'A complete botanical eye collection...' },
        { brand: 'Verdant Essence', name: 'Clean Beauty Complete Set', category: 'face', price: 890, stock: 0, desc: 'Everything you need for a flawless base...' },
        { brand: 'NYX Professional', name: 'Bold & Beautiful Set', category: 'eyes', price: 340, stock: 10, desc: 'The ultimate kit for bold eye looks.' }
    ];

    const insertProd = db.prepare(`INSERT INTO products (brand, name, category, price, description, stock, supplier_id, isPromoted) VALUES (?, ?, ?, ?, ?, ?, 2, 0)`);
    for (const p of products) {
        insertProd.run(p.brand, p.name, p.category, p.price, p.desc, p.stock);
    }
    insertProd.finalize();

    console.log('Database initialized successfully with all tables.');
});

db.close();
