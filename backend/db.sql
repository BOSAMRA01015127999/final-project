-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255)
);

-- Insert sample products
INSERT INTO products (name, description, price, image) VALUES
('Wireless Headphones', 'High quality sound and noise cancellation.', 99.99, 'https://dummyimage.com/400x400/000/fff&text=Headphones'),
('Smartwatch', 'Track your daily activities with this sleek smartwatch.', 149.50, 'https://dummyimage.com/400x400/000/fff&text=Smartwatch'),
('Gaming Keyboard', 'Mechanical keyboard with RGB lighting.', 59.00, 'https://dummyimage.com/400x400/000/fff&text=Keyboard'),
('Bluetooth Speaker', 'Portable speaker with surprisingly loud sound.', 35.75, 'https://dummyimage.com/400x400/000/fff&text=Speaker'),
('Laptop Stand', 'Ergonomic aluminum laptop stand.', 25.99, 'https://dummyimage.com/400x400/000/fff&text=Stand'),
('Wireless Mouse', 'Ergonomic wireless mouse for everyday use.', 19.99, 'https://dummyimage.com/400x400/000/fff&text=Mouse');
