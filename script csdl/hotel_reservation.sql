CREATE DATABASE hotel_booking;

USE hotel_booking;

show tables;
describe Users;
describe Roles;
select * from Roles;

-- Bảng UserAccount
CREATE TABLE Users (
    uid INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role_id INT,  -- Liên kết với bảng Roles
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active TINYINT(1) DEFAULT 1,  -- 1 là tài khoản đang hoạt động
    two_factor_code VARCHAR(6),  -- Mã 2FA, có thể null nếu không dùng
    two_factor_expires_at TIMESTAMP,  -- Thời hạn mã 2FA
    FOREIGN KEY (role_id) REFERENCES Roles(role_id)
);

alter table Users add avatar varchar(255);

-- Bảng Roles
CREATE TABLE Roles (
    role_id INT PRIMARY KEY AUTO_INCREMENT,
    role_name VARCHAR(50) NOT NULL UNIQUE  -- 'admin', 'manager', 'customer'
);
insert into Roles values(1, 'admin'),
(2, 'manager'),
(3, 'customer');
select * from Roles;

-- Bảng Customers (chỉ dành cho khách hàng)
CREATE TABLE Customers (
    cid INT PRIMARY KEY AUTO_INCREMENT,
    uid INT, 
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20),
    address VARCHAR(255),
    zip_code VARCHAR(20),
    FOREIGN KEY (uid) REFERENCES Users(uid)
);

-- Bảng Rooms (phòng khách sạn)
CREATE TABLE Rooms (
    rid INT PRIMARY KEY AUTO_INCREMENT,
    room_number VARCHAR(10) NOT NULL,
    room_type VARCHAR(50) NOT NULL,
    price_per_night DECIMAL(10,2) NOT NULL,
    capacity INT NOT NULL,
    availability BOOLEAN NOT NULL  -- Phòng có còn trống hay không
);

-- Bảng Bookings (đặt phòng)
CREATE TABLE Bookings (
    bid INT PRIMARY KEY AUTO_INCREMENT,
    cid INT,  -- Liên kết với bảng Customers
    rid INT,  -- Liên kết với bảng Rooms
    check_in_date DATE NOT NULL,
    check_out_date DATE,
    total_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (cid) REFERENCES Customers(cid),
    FOREIGN KEY (rid) REFERENCES Rooms(rid)
);

-- Bảng Payments (thanh toán)
CREATE TABLE Payments (
    pid INT PRIMARY KEY AUTO_INCREMENT,
    bid INT,  -- Liên kết với bảng Bookings
    payment_date DATE NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('Credit Card', 'Debit Card', 'On-site Payment') NOT NULL,
    FOREIGN KEY (bid) REFERENCES Bookings(bid)
);

-- Bảng Services (dịch vụ khách sạn)
CREATE TABLE Services (
    sid INT PRIMARY KEY AUTO_INCREMENT,
    service_name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL
);

-- Bảng Booking_Services (dịch vụ đặt kèm theo khi đặt phòng)
CREATE TABLE Booking_Services (
    bs_id INT PRIMARY KEY AUTO_INCREMENT,
    bid INT,  -- Liên kết với bảng Bookings
    sid INT,  -- Liên kết với bảng Services
    quantity INT NOT NULL,
    FOREIGN KEY (bid) REFERENCES Bookings(bid),
    FOREIGN KEY (sid) REFERENCES Services(sid)
);

-- Bảng Reviews (đánh giá của khách hàng)
CREATE TABLE Reviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    cid INT,  -- Liên kết với bảng Customers
    rating DECIMAL(2,1) NOT NULL,
    comment TEXT,
    review_date DATE NOT NULL,
    FOREIGN KEY (cid) REFERENCES Customers(cid)
);

-- Bảng Room_Images (hình ảnh phòng)
CREATE TABLE Room_Images (
    img_id INT PRIMARY KEY AUTO_INCREMENT,
    rid INT,  -- Liên kết với bảng Rooms
    image_url VARCHAR(255) NOT NULL,
    FOREIGN KEY (rid) REFERENCES Rooms(rid)
);


