const mysql = require('mysql2');

// Configure MySQL connection
// Assuming default MAMP settings (root user, root password)
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    port: 8889,
    database: 'ecommerce_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection
db.getConnection((err, connection) => {
    if (err) {
        if (err.code === 'ER_BAD_DB_ERROR') {
            console.error('Database ecommerce_db not found! Please run the db.sql script in XAMPP phpMyAdmin first.');
        } else {
            console.error('Error connecting to MySQL:', err.message);
        }
    } else {
        console.log('Successfully connected to MySQL database: ecommerce_db');
        connection.release();
    }
});

module.exports = db.promise();
