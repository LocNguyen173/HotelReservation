CREATE TABLE `Amenities` (
   `amenity_id` int NOT NULL AUTO_INCREMENT,
   `amenity_name` varchar(100) NOT NULL,
   `description` text,
   PRIMARY KEY (`amenity_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


CREATE TABLE `BookingServices` (
   `booking_service_id` int NOT NULL AUTO_INCREMENT,
   `booking_id` int DEFAULT NULL,
   `service_id` int DEFAULT NULL,
   `quantity` int NOT NULL,
   PRIMARY KEY (`booking_service_id`),
   KEY `booking_id` (`booking_id`),
   KEY `service_id` (`service_id`),
   CONSTRAINT `BookingServices_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `Bookings` (`booking_id`),
   CONSTRAINT `BookingServices_ibfk_2` FOREIGN KEY (`service_id`) REFERENCES `Services` (`service_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `Bookings` (
   `booking_id` int NOT NULL AUTO_INCREMENT,
   `user_id` int DEFAULT NULL,
   `room_id` int DEFAULT NULL,
   `check_in_date` date NOT NULL,
   `check_out_date` date NOT NULL,
   `total_price` decimal(10,2) NOT NULL,
   `booking_status` enum('Pending','Confirmed','Cancelled','Completed') DEFAULT 'Pending',
   `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
   `promotion_id` int DEFAULT NULL,
   PRIMARY KEY (`booking_id`),
   KEY `user_id` (`user_id`),
   KEY `room_id` (`room_id`),
   KEY `promotion_id` (`promotion_id`),
   CONSTRAINT `Bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `Users` (`user_id`),
   CONSTRAINT `Bookings_ibfk_2` FOREIGN KEY (`room_id`) REFERENCES `Rooms` (`room_id`),
   CONSTRAINT `Bookings_ibfk_3` FOREIGN KEY (`promotion_id`) REFERENCES `Promotions` (`promotion_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `MaintenanceLogs` (
   `log_id` int NOT NULL AUTO_INCREMENT,
   `room_id` int DEFAULT NULL,
   `maintenance_date` date DEFAULT NULL,
   `description` text,
   `resolved` tinyint(1) DEFAULT '0',
   PRIMARY KEY (`log_id`),
   KEY `room_id` (`room_id`),
   CONSTRAINT `MaintenanceLogs_ibfk_1` FOREIGN KEY (`room_id`) REFERENCES `Rooms` (`room_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `Payments` (
   `payment_id` int NOT NULL AUTO_INCREMENT,
   `booking_id` int DEFAULT NULL,
   `amount` decimal(10,2) NOT NULL,
   `payment_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
   `payment_method` enum('Credit Card','Debit Card','Cash','Bank Transfer') DEFAULT NULL,
   `transaction_id` varchar(100) DEFAULT NULL,
   `payment_status` enum('Pending','Completed','Failed') DEFAULT 'Pending',
   PRIMARY KEY (`payment_id`),
   KEY `booking_id` (`booking_id`),
   CONSTRAINT `Payments_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `Bookings` (`booking_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `Promotions` (
   `promotion_id` int NOT NULL AUTO_INCREMENT,
   `promo_code` varchar(20) DEFAULT NULL,
   `discount_percent` decimal(5,2) DEFAULT NULL,
   `start_date` date DEFAULT NULL,
   `end_date` date DEFAULT NULL,
   `description` text,
   PRIMARY KEY (`promotion_id`),
   UNIQUE KEY `promo_code` (`promo_code`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `Reviews` (
   `review_id` int NOT NULL AUTO_INCREMENT,
   `booking_id` int DEFAULT NULL,
   `rating` int NOT NULL,
   `comment` text,
   `review_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
   PRIMARY KEY (`review_id`),
   KEY `booking_id` (`booking_id`),
   CONSTRAINT `Reviews_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `Bookings` (`booking_id`),
   CONSTRAINT `Reviews_chk_1` CHECK ((`rating` between 1 and 5))
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `Roles` (
   `role_id` int NOT NULL AUTO_INCREMENT,
   `role_name` varchar(50) NOT NULL,
   PRIMARY KEY (`role_id`),
   UNIQUE KEY `role_name` (`role_name`)
 ) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `RoomImages` (
   `image_id` int NOT NULL AUTO_INCREMENT,
   `room_type_id` int DEFAULT NULL,
   `image_url` varchar(255) NOT NULL,
   PRIMARY KEY (`image_id`),
   KEY `room_type_id` (`room_type_id`),
   CONSTRAINT `RoomImages_ibfk_1` FOREIGN KEY (`room_type_id`) REFERENCES `RoomTypes` (`room_type_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `RoomTypeAmenities` (
   `room_type_id` int NOT NULL,
   `amenity_id` int NOT NULL,
   PRIMARY KEY (`room_type_id`,`amenity_id`),
   KEY `amenity_id` (`amenity_id`),
   CONSTRAINT `RoomTypeAmenities_ibfk_1` FOREIGN KEY (`room_type_id`) REFERENCES `RoomTypes` (`room_type_id`),
   CONSTRAINT `RoomTypeAmenities_ibfk_2` FOREIGN KEY (`amenity_id`) REFERENCES `Amenities` (`amenity_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `RoomTypes` (
   `room_type_id` int NOT NULL AUTO_INCREMENT,
   `type_name` varchar(50) NOT NULL,
   `description` text,
   `base_price` decimal(10,2) NOT NULL,
   `capacity` int NOT NULL,
   PRIMARY KEY (`room_type_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `Rooms` (
   `room_id` int NOT NULL AUTO_INCREMENT,
   `room_number` varchar(10) NOT NULL,
   `room_type_id` int DEFAULT NULL,
   `status` enum('Available','Occupied','Maintenance') DEFAULT 'Available',
   PRIMARY KEY (`room_id`),
   UNIQUE KEY `room_number` (`room_number`),
   KEY `room_type_id` (`room_type_id`),
   CONSTRAINT `Rooms_ibfk_1` FOREIGN KEY (`room_type_id`) REFERENCES `RoomTypes` (`room_type_id`)
 ) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `Services` (
   `service_id` int NOT NULL AUTO_INCREMENT,
   `service_name` varchar(100) NOT NULL,
   `description` text,
   `price` decimal(10,2) NOT NULL,
   PRIMARY KEY (`service_id`)
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
 
CREATE TABLE `Users` (
   `user_id` int NOT NULL AUTO_INCREMENT,
   `phone_number` varchar(20) NOT NULL,
   `password_hash` varchar(255) NOT NULL,
   `email` varchar(100) NOT NULL,
   `full_name` varchar(100) NOT NULL,
   `role_id` int DEFAULT NULL,
   `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
   `is_active` tinyint(1) DEFAULT '1',
   `address` varchar(255) DEFAULT NULL,
   PRIMARY KEY (`user_id`),
   UNIQUE KEY `phone_number` (`phone_number`),
   UNIQUE KEY `email` (`email`),
   KEY `role_id` (`role_id`),
   CONSTRAINT `Users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `Roles` (`role_id`)
 ) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;