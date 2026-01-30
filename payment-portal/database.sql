CREATE DATABASE school_payments;
USE school_payments;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50),
    password VARCHAR(50),
    role VARCHAR(20)
);

INSERT INTO users(username, password, role)
VALUES ("admin", "1234", "admin");

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(20),
    name VARCHAR(50),
    balance FLOAT
);

INSERT INTO students(student_id, name, balance) VALUES
("STU101", "John Doe", 1200),
("STU102", "Mary Smith", 900);

CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(20),
    amount FLOAT,
    payment_method VARCHAR(20),
    reference VARCHAR(100),
    refunded TINYINT DEFAULT 0
);
