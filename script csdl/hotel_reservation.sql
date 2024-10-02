CREATE DATABASE hotel_booking_system;

USE hotel_booking_system;

-- Bảng Hotels
CREATE TABLE Hotels (
    hid INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    zip_code VARCHAR(20) NOT NULL, -- Mã bưu cục 
    phone_number VARCHAR(20),
    email VARCHAR(100),
    max_capacity INT NOT NULL,
    description TEXT
);

-- Bảng Rooms
CREATE TABLE Rooms (
    rid INT PRIMARY KEY AUTO_INCREMENT,
    hid INT,
    room_number VARCHAR(10) NOT NULL,
    room_type VARCHAR(50) NOT NULL,
    price_per_night DECIMAL(10,2) NOT NULL,
    capacity INT NOT NULL, -- Sức chứa  
    availability BOOLEAN NOT NULL, -- Phòng còn/đã đặt
    FOREIGN KEY (hid) REFERENCES Hotels(hid)
);

-- Bảng Customers
CREATE TABLE Customers (
    cid INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20),
    address VARCHAR(255),
    zip_code VARCHAR(20)
);

-- Bảng Bookings
CREATE TABLE Bookings (
    bid INT PRIMARY KEY AUTO_INCREMENT,
    cid INT,
    rid INT,
    check_in_date DATE NOT NULL,
    check_out_date DATE,
    total_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES Customers(customer_id),
    FOREIGN KEY (rid) REFERENCES Rooms(rid)
);

-- Bảng Payments
CREATE TABLE Payments (
    pid INT PRIMARY KEY AUTO_INCREMENT,
    bid INT,
    payment_date DATE NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('Credit Card', 'Debit Card', 'On-site Payment') NOT NULL,
    FOREIGN KEY (bid) REFERENCES Bookings(bid)
);

-- Bảng Transactions 

-- Bảng Services (dịch vụ khách sạn)
CREATE TABLE Services (
    sid INT PRIMARY KEY AUTO_INCREMENT,
    hid INT,
    service_name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (hid) REFERENCES Hotels(hid)
);

-- Bảng Booking_Services (dịch vụ đặt phòng)
CREATE TABLE Booking_Services (
    bs_id INT PRIMARY KEY AUTO_INCREMENT,
    bid INT,
    sid INT,
    quantity INT NOT NULL,
    FOREIGN KEY (bid) REFERENCES Bookings(bid),
    FOREIGN KEY (sid) REFERENCES Services(sid)
);

-- Bảng Reviews
CREATE TABLE Reviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    hid INT,
    cid INT,
    rating DECIMAL(2,1) NOT NULL,
    comment TEXT,
    review_date DATE NOT NULL,
    FOREIGN KEY (hid) REFERENCES Hotels(hid),
    FOREIGN KEY (cid) REFERENCES Customers(cid)
);


-- Bảng Room_Images
CREATE TABLE Room_Images (
    img_id INT PRIMARY KEY AUTO_INCREMENT,
    rid INT,
    image_url VARCHAR(255) NOT NULL,
    FOREIGN KEY (rid) REFERENCES Rooms(rid)
);

