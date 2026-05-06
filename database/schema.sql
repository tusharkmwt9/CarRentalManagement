-- Car Rental Management System Database Schema
-- Database: car_rental_db

-- Create Database
CREATE DATABASE IF NOT EXISTS car_rental_db;
USE car_rental_db;

-- 1. CUSTOMER TABLE
CREATE TABLE customer (
    Customer_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Address VARCHAR(255),
    Phone VARCHAR(15) UNIQUE,
    Email VARCHAR(100) UNIQUE,
    Created_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_name (Name),
    INDEX idx_email (Email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. CAR TABLE
CREATE TABLE car (
    Car_ID INT AUTO_INCREMENT PRIMARY KEY,
    Model VARCHAR(100) NOT NULL,
    Make VARCHAR(100) NOT NULL,
    Year INT,
    Availability BOOLEAN DEFAULT TRUE,
    Daily_Rate DECIMAL(10, 2),
    Created_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_model (Model),
    INDEX idx_availability (Availability)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. RESERVATION TABLE
CREATE TABLE reservation (
    Reservation_ID INT AUTO_INCREMENT PRIMARY KEY,
    Start_Date DATE NOT NULL,
    End_Date DATE NOT NULL,
    Customer_ID INT NOT NULL,
    Car_ID INT NOT NULL,
    Status VARCHAR(20) DEFAULT 'ACTIVE',
    Created_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (Customer_ID) REFERENCES customer(Customer_ID) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (Car_ID) REFERENCES car(Car_ID) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_customer (Customer_ID),
    INDEX idx_car (Car_ID),
    INDEX idx_dates (Start_Date, End_Date),
    CONSTRAINT chk_dates CHECK (End_Date > Start_Date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. PAYMENT TABLE
CREATE TABLE payment (
    Payment_ID INT AUTO_INCREMENT PRIMARY KEY,
    Amount DECIMAL(10, 2) NOT NULL,
    Payment_Date DATE NOT NULL,
    Payment_Method VARCHAR(50),
    Status VARCHAR(20) DEFAULT 'COMPLETED',
    Reservation_ID INT NOT NULL,
    Created_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (Reservation_ID) REFERENCES reservation(Reservation_ID) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_reservation (Reservation_ID),
    INDEX idx_payment_date (Payment_Date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. INVOICE TABLE
CREATE TABLE invoice (
    Invoice_ID INT AUTO_INCREMENT PRIMARY KEY,
    Invoice_Date DATE NOT NULL,
    Total_Amount DECIMAL(10, 2) NOT NULL,
    Details TEXT,
    Payment_ID INT NOT NULL,
    Created_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (Payment_ID) REFERENCES payment(Payment_ID) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_payment (Payment_ID),
    INDEX idx_invoice_date (Invoice_Date),
    UNIQUE KEY unique_payment_invoice (Payment_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sample Data for Testing
INSERT INTO customer (Name, Address, Phone, Email) VALUES
('Kartik Sharma', 'Sector 15, Gurgaon, Haryana', '9876543211', 'kartik.sharma@email.com'),
('Chirag Mehta', 'Andheri West, Mumbai', '9876543212', 'chirag.m@email.com'),
('Gourav Singh', 'Saket, New Delhi', '9876543213', 'gourav.singh@email.com'),
('Vishal Patel', 'Satellite, Ahmedabad', '9876543214', 'vishal.patel@email.com'),
('Anjali Gupta', 'Indiranagar, Bangalore', '9876543215', 'anjali.gupta@email.com');

INSERT INTO car (Model, Make, Year, Availability, Daily_Rate) VALUES
('Civic', 'Honda', 2023, TRUE, 45.00),
('Corolla', 'Toyota', 2023, TRUE, 50.00),
('Mustang', 'Ford', 2022, TRUE, 75.00),
('Altima', 'Nissan', 2023, FALSE, 55.00),
('Accord', 'Honda', 2021, TRUE, 48.00),
('Camry', 'Toyota', 2022, TRUE, 60.00),
('F-150', 'Ford', 2023, TRUE, 85.00),
('Ram 1500', 'RAM', 2023, FALSE, 90.00);

INSERT INTO reservation (Start_Date, End_Date, Customer_ID, Car_ID, Status) VALUES
('2026-05-05', '2026-05-10', 1, 1, 'ACTIVE'),
('2026-05-06', '2026-05-12', 2, 2, 'ACTIVE'),
('2026-05-08', '2026-05-15', 3, 3, 'ACTIVE'),
('2026-05-10', '2026-05-20', 4, 5, 'ACTIVE'),
('2026-05-03', '2026-05-05', 5, 7, 'COMPLETED');

INSERT INTO payment (Amount, Payment_Date, Payment_Method, Status, Reservation_ID) VALUES
(225.00, '2026-05-03', 'Credit Card', 'COMPLETED', 5),
(270.00, '2026-05-06', 'Credit Card', 'COMPLETED', 1),
(360.00, '2026-05-06', 'Debit Card', 'COMPLETED', 2),
(525.00, '2026-05-08', 'Credit Card', 'COMPLETED', 3),
(600.00, '2026-05-10', 'Bank Transfer', 'COMPLETED', 4);

INSERT INTO invoice (Invoice_Date, Total_Amount, Details, Payment_ID) VALUES
(NOW(), 225.00, 'Invoice for Reservation #5 - 2 days rental', 1),
(NOW(), 270.00, 'Invoice for Reservation #1 - 5 days rental', 2),
(NOW(), 360.00, 'Invoice for Reservation #2 - 6 days rental', 3),
(NOW(), 525.00, 'Invoice for Reservation #3 - 7 days rental', 4),
(NOW(), 600.00, 'Invoice for Reservation #4 - 10 days rental', 5);

-- Verify Tables Created
SHOW TABLES;
