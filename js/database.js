// ============================================
// DATABASE.JS - SQL.js Database Integration
// Frontend SQLite database for product management
// ============================================
// Initialize SQL.js database
let db = null;
const SQL = window.SQL;

async function initializeDatabase() {
  try {
    // SQL.js is loaded from CDN in HTML
    if (window.initSqlJs) {
      const SQL = await window.initSqlJs();
      db = new SQL.Database();
      createTables();
      seedDatabase();
      console.log('✓ Database initialized successfully');
      return true;
    }
  } catch (error) {
    console.error('Database initialization error:', error);
    return false;
  }
}

function createTables() {
  if (!db) return;

  // Create Products table
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price REAL NOT NULL,
      image TEXT,
      description TEXT,
      rating REAL,
      reviews INTEGER,
      material TEXT,
      stock INTEGER,
      colors TEXT,
      sizes TEXT,
      delivery TEXT,
      recommended BOOLEAN
    )
  `);

  // Create Categories table
  db.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      image TEXT,
      description TEXT
    )
  `);

  // Create Cart table
  db.run(`
    CREATE TABLE IF NOT EXISTS cart (
      id TEXT PRIMARY KEY,
      product_id TEXT,
      quantity INTEGER,
      size TEXT,
      color TEXT,
      FOREIGN KEY(product_id) REFERENCES products(id)
    )
  `);
}

function seedDatabase() {
  if (!db) return;

  // Products data
  const products = [
    // Men's Wear
    { id: 'M001', name: 'Premium Cotton T-Shirt', category: 'Men', price: 499, image: 'image/m1.jpg', description: 'Comfortable breathable cotton t-shirt', rating: 4.5, reviews: 234, material: '100% Cotton', stock: 150, colors: '["Black","White","Navy","Grey"]', sizes: '["S","M","L","XL","XXL"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'M002', name: 'Slim Fit Denim Jeans', category: 'Men', price: 1299, image: 'image/m2.webp', description: 'Premium denim with perfect stretch', rating: 4.7, reviews: 456, material: '98% Cotton, 2% Spandex', stock: 200, colors: '["Indigo","Black","Light Blue"]', sizes: '["28","30","32","34","36"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'M003', name: 'Oxford Casual Shirt', category: 'Men', price: 899, image: 'image/men3.jpg', description: 'Premium oxford cloth for casual wear', rating: 4.4, reviews: 189, material: '100% Cotton Oxford', stock: 120, colors: '["White","Blue","Cream","Maroon"]', sizes: '["S","M","L","XL"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'M004', name: 'Leather Varsity Jacket', category: 'Men', price: 4999, image: 'image/men4.jpg', description: 'Stylish genuine leather jacket', rating: 4.6, reviews: 312, material: 'Genuine Leather', stock: 45, colors: '["Black","Brown"]', sizes: '["S","M","L","XL"]', delivery: 'Free | 3-4 Days', recommended: 1 },
    { id: 'M005', name: 'Cargo Shorts', category: 'Men', price: 799, image: 'image/men5.jpg', description: 'Lightweight with multiple utility pockets', rating: 4.2, reviews: 145, material: '100% Cotton', stock: 98, colors: '["Khaki","Black","Olive"]', sizes: '["28","30","32","34"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'M006', name: 'Hoodie Sweatshirt', category: 'Men', price: 1199, image: 'image/men6.jpg', description: 'Cozy hoodie with kangaroo pocket', rating: 4.7, reviews: 378, material: 'Cotton Blend', stock: 160, colors: '["Black","Grey","Navy","Brown"]', sizes: '["S","M","L","XL"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'M007', name: 'Formal Blazer', category: 'Men', price: 3499, image: 'image/men7.jpg', description: 'Professional formal blazer', rating: 4.8, reviews: 267, material: 'Wool Blend', stock: 65, colors: '["Black","Navy","Grey"]', sizes: '["S","M","L","XL"]', delivery: 'Free | 3-4 Days', recommended: 0 },
    { id: 'M008', name: 'Running Shorts', category: 'Men', price: 599, image: 'image/men8.jpg', description: 'Lightweight with moisture-wicking technology', rating: 4.3, reviews: 198, material: 'Polyester Blend', stock: 140, colors: '["Black","Blue","Grey"]', sizes: '["S","M","L","XL"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'M009', name: 'Polo Shirt', category: 'Men', price: 749, image: 'image/men9.jpg', description: 'Classic polo with collar', rating: 4.5, reviews: 224, material: '100% Cotton', stock: 175, colors: '["White","Black","Red","Navy"]', sizes: '["S","M","L","XL"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'M010', name: 'Chinos Trousers', category: 'Men', price: 1099, image: 'image/men10.jpg', description: 'Comfortable for casual and formal wear', rating: 4.6, reviews: 289, material: '100% Cotton', stock: 130, colors: '["Beige","Khaki","Navy","Black"]', sizes: '["28","30","32","34"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    
    // Women's Wear
    { id: 'W001', name: 'Flowy Maxi Dress', category: 'Women', price: 1499, image: 'image/w1.jpg', description: 'Elegant flowing maxi dress', rating: 4.8, reviews: 567, material: 'Rayon Blend', stock: 89, colors: '["Black","Navy","Floral","White"]', sizes: '["XS","S","M","L","XL"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'W002', name: 'Fitted Bodycon Dress', category: 'Women', price: 1099, image: 'image/w2.jpg', description: 'Stunning bodycon dress', rating: 4.6, reviews: 423, material: 'Spandex Blend', stock: 76, colors: '["Black","Red","Maroon"]', sizes: '["XS","S","M","L"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'W003', name: 'Denim Jacket', category: 'Women', price: 1299, image: 'image/w3.jpg', description: 'Classic denim jacket', rating: 4.5, reviews: 301, material: '100% Denim', stock: 112, colors: '["Blue","Black","Light Wash"]', sizes: '["XS","S","M","L"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'W004', name: 'White Crop Top', category: 'Women', price: 599, image: 'image/w4.jpg', description: 'Stylish white crop top', rating: 4.4, reviews: 278, material: '100% Cotton', stock: 155, colors: '["White","Black","Beige"]', sizes: '["XS","S","M","L"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'W005', name: 'Jegging Leggings', category: 'Women', price: 649, image: 'image/w5.jpg', description: 'Comfortable denim-look jeggings', rating: 4.7, reviews: 502, material: '95% Cotton, 5% Spandex', stock: 200, colors: '["Blue","Black","Grey"]', sizes: '["XS","S","M","L","XL"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'W006', name: 'Oversized Sweater', category: 'Women', price: 1199, image: 'image/w6.jpg', description: 'Cozy oversized sweater', rating: 4.6, reviews: 334, material: 'Knit Wool', stock: 98, colors: '["Beige","Black","Grey","Cream"]', sizes: '["XS","S","M","L"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'W007', name: 'Summer Shorts', category: 'Women', price: 699, image: 'image/w7.jpg', description: 'Light and breezy summer shorts', rating: 4.3, reviews: 189, material: '100% Cotton', stock: 125, colors: '["Denim","Khaki","White"]', sizes: '["XS","S","M","L"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'W008', name: 'Yoga Pants', category: 'Women', price: 999, image: 'image/w8.jpg', description: 'Stretchy yoga pants with pockets', rating: 4.8, reviews: 445, material: 'Nylon Blend', stock: 167, colors: '["Black","Grey","Navy"]', sizes: '["XS","S","M","L"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'W009', name: 'Silk Blouse', category: 'Women', price: 1799, image: 'image/women1.webp', description: 'Premium silk blouse', rating: 4.7, reviews: 256, material: '100% Silk', stock: 54, colors: '["Black","Navy","Maroon","White"]', sizes: '["XS","S","M","L"]', delivery: 'Free | 3-4 Days', recommended: 1 },
    { id: 'W010', name: 'Traditional Saree', category: 'Women', price: 2499, image: 'image/women.webp', description: 'Traditional silk saree', rating: 4.9, reviews: 389, material: 'Silk', stock: 42, colors: '["Red","Gold","Maroon","Blue"]', sizes: '["One Size"]', delivery: 'Free | 3-4 Days', recommended: 1 },
    
    // Accessories
    { id: 'A001', name: 'Canvas Backpack', category: 'Accessories', price: 1299, image: 'image/A1.jpg', description: 'Durable canvas backpack', rating: 4.6, reviews: 312, material: 'Canvas', stock: 120, colors: '["Black","Navy","Grey"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'A002', name: 'Leather Belt', category: 'Accessories', price: 599, image: 'image/a2.jpg', description: 'Classic leather belt', rating: 4.5, reviews: 198, material: 'Genuine Leather', stock: 180, colors: '["Black","Brown","Tan"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'A003', name: 'Sunglasses UV400', category: 'Accessories', price: 899, image: 'image/a3.jpg', description: 'UV400 protection sunglasses', rating: 4.7, reviews: 267, material: 'Plastic/Glass', stock: 95, colors: '["Black","Brown","Gold"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'A004', name: 'Cotton Scarf', category: 'Accessories', price: 449, image: 'image/explore-image-02.jpg', description: 'Lightweight cotton scarf', rating: 4.4, reviews: 145, material: '100% Cotton', stock: 210, colors: '["White","Navy","Floral"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'A005', name: 'Sports Watch', category: 'Accessories', price: 2499, image: 'image/feature-image.jpg', description: 'Digital sports watch', rating: 4.8, reviews: 423, material: 'Silicone/Metal', stock: 76, colors: '["Black","White","Blue"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'A006', name: 'Wool Hat Beanie', category: 'Accessories', price: 399, image: 'image/explore-image-02.jpg', description: 'Warm wool beanie', rating: 4.6, reviews: 234, material: '100% Wool', stock: 155, colors: '["Black","Grey","Navy","Brown"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'A007', name: 'Crossbody Bag', category: 'Accessories', price: 1599, image: 'image/more-info.jpg', description: 'Stylish crossbody bag', rating: 4.5, reviews: 289, material: 'PU Leather', stock: 89, colors: '["Black","Brown","Tan","Red"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'A008', name: 'Leather Wallet', category: 'Accessories', price: 699, image: 'image/product_01.jpg', description: 'Premium leather wallet', rating: 4.7, reviews: 301, material: 'Genuine Leather', stock: 142, colors: '["Black","Brown","Navy"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 1 },
    { id: 'A009', name: 'Silk Tie', category: 'Accessories', price: 499, image: 'image/product_02.jpg', description: 'Premium silk tie', rating: 4.6, reviews: 156, material: '100% Silk', stock: 98, colors: '["Black","Navy","Maroon","Grey"]', sizes: '["One Size"]', delivery: 'Free | 2-3 Days', recommended: 0 },
    { id: 'A010', name: 'Canvas Shoes', category: 'Accessories', price: 1199, image: 'image/product_03.jpg', description: 'Comfortable canvas shoes', rating: 4.8, reviews: 478, material: 'Canvas', stock: 164, colors: '["White","Black","Navy","Red"]', sizes: '["6","7","8","9","10","11"]', delivery: 'Free | 2-3 Days', recommended: 1 }
  ];

  // Insert products
  products.forEach(product => {
    db.run(
      `INSERT OR IGNORE INTO products VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [product.id, product.name, product.category, product.price, product.image, product.description, 
       product.rating, product.reviews, product.material, product.stock, product.colors, product.sizes, 
       product.delivery, product.recommended]
    );
  });

  // Categories data
  const categories = [
    { id: 'CAT001', name: 'Men', image: 'image/team_03.jpg', description: 'Trendy mens fashion' },
    { id: 'CAT002', name: 'Women', image: 'image/team_02.jpg', description: 'Stylish womens collection' },
    { id: 'CAT003', name: 'Accessories', image: 'image/e.jpg', description: 'Premium accessories' }
  ];

  categories.forEach(cat => {
    db.run(
      `INSERT OR IGNORE INTO categories VALUES (?, ?, ?, ?)`,
      [cat.id, cat.name, cat.image, cat.description]
    );
  });
}

// Query Functions
function getAllProducts() {
  if (!db) return [];
  const results = db.exec(`SELECT * FROM products`);
  return results.length > 0 ? results[0].values.map(row => ({
    id: row[0], name: row[1], category: row[2], price: row[3], image: row[4],
    description: row[5], rating: row[6], reviews: row[7], material: row[8],
    stock: row[9], colors: JSON.parse(row[10] || '[]'), sizes: JSON.parse(row[11] || '[]'),
    delivery: row[12], recommended: row[13]
  })) : [];
}

function getProductsByCategory(category) {
  if (!db) return [];
  const results = db.exec(`SELECT * FROM products WHERE category = ?`, [category]);
  return results.length > 0 ? results[0].values.map(row => ({
    id: row[0], name: row[1], category: row[2], price: row[3], image: row[4],
    description: row[5], rating: row[6], reviews: row[7], material: row[8],
    stock: row[9], colors: JSON.parse(row[10] || '[]'), sizes: JSON.parse(row[11] || '[]'),
    delivery: row[12], recommended: row[13]
  })) : [];
}

function getRecommendedProducts(limit = 8) {
  if (!db) return [];
  const results = db.exec(`SELECT * FROM products WHERE recommended = 1 LIMIT ?`, [limit]);
  return results.length > 0 ? results[0].values.map(row => ({
    id: row[0], name: row[1], category: row[2], price: row[3], image: row[4],
    description: row[5], rating: row[6], reviews: row[7], material: row[8],
    stock: row[9], colors: JSON.parse(row[10] || '[]'), sizes: JSON.parse(row[11] || '[]'),
    delivery: row[12], recommended: row[13]
  })) : [];
}

function getProductById(id) {
  if (!db) return null;
  const results = db.exec(`SELECT * FROM products WHERE id = ?`, [id]);
  if (results.length > 0 && results[0].values.length > 0) {
    const row = results[0].values[0];
    return {
      id: row[0], name: row[1], category: row[2], price: row[3], image: row[4],
      description: row[5], rating: row[6], reviews: row[7], material: row[8],
      stock: row[9], colors: JSON.parse(row[10] || '[]'), sizes: JSON.parse(row[11] || '[]'),
      delivery: row[12], recommended: row[13]
    };
  }
  return null;
}

function searchProducts(searchTerm) {
  if (!db) return [];
  const results = db.exec(
    `SELECT * FROM products WHERE name LIKE ? OR description LIKE ?`,
    [`%${searchTerm}%`, `%${searchTerm}%`]
  );
  return results.length > 0 ? results[0].values.map(row => ({
    id: row[0], name: row[1], category: row[2], price: row[3], image: row[4],
    description: row[5], rating: row[6], reviews: row[7], material: row[8],
    stock: row[9], colors: JSON.parse(row[10] || '[]'), sizes: JSON.parse(row[11] || '[]'),
    delivery: row[12], recommended: row[13]
  })) : [];
}

function getCategories() {
  if (!db) return [];
  const results = db.exec(`SELECT * FROM categories`);
  return results.length > 0 ? results[0].values.map(row => ({
    id: row[0], name: row[1], image: row[2], description: row[3]
  })) : [];
}

// Initialize database when page loads
document.addEventListener('DOMContentLoaded', () => {
  initializeDatabase();
});
