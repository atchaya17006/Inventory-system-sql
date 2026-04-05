CREATE DATABASE inventory_db;
USE inventory_db;
CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    qty INT,
    price DECIMAL(10,2)
);
INSERT INTO products (name, qty, price) VALUES ('Laptop', 10, 50000);