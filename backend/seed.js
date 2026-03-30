const mysql = require('mysql2/promise');

async function seedDatabase() {
    console.log('Starting dummyjson seed process...');
    
    // Connect to MySQL server (without specifying DB so we can create it)
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'root', // Default MAMP settings
        port: 8889        // Default MAMP MySQL Port
    });

    try {
        console.log('Connected to MySQL server.');

        // 1. Create Database
        await connection.query('CREATE DATABASE IF NOT EXISTS ecommerce_db');
        console.log('Database ecommerce_db created or already exists.');
        
        await connection.query('USE ecommerce_db');

        // 2. Create Users Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(100) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL
            )
        `);
        console.log('Users table ready.');

        // 3. Create Products Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                description TEXT,
                price DECIMAL(10, 2) NOT NULL,
                image VARCHAR(255)
            )
        `);
        console.log('Products table ready.');
        
        // 4. Fetch Products from DummyJSON
        console.log('Fetching products from DummyJSON API...');
        const res = await fetch('https://dummyjson.com/products?limit=20');
        const data = await res.json();
        const products = data.products;
        
        // 5. Insert Products
        console.log(`Inserting ${products.length} products into the database...`);
        for (const p of products) {
            // Check if product already exists to avoid duplicate seed issues
            const [existing] = await connection.query('SELECT id FROM products WHERE name = ?', [p.title]);
            if (existing.length === 0) {
                await connection.query(
                    'INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)',
                    [p.title, p.description, p.price, p.thumbnail || p.images[0]]
                );
            }
        }
        
        console.log('Seeding completed successfully!');
    } catch (err) {
        console.error('Error during seeding:', err);
    } finally {
        await connection.end();
    }
}

seedDatabase();
