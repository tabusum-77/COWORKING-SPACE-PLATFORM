-- Migration: Fix notifications table schema (rename reserved keyword column 'read' to 'is_read')
DROP TABLE IF EXISTS notifications;
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    message VARCHAR(500) NOT NULL,
    type VARCHAR(255) NOT NULL,
    is_read TINYINT(1) NOT NULL DEFAULT 0,
    created_at DATETIME(6),
    PRIMARY KEY (id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Seed Roles
INSERT IGNORE INTO roles (id, name) VALUES (1, 'ROLE_USER');
INSERT IGNORE INTO roles (id, name) VALUES (2, 'ROLE_ADMIN');

-- Seed Admin User (password: Admin@123)
-- BCrypt of Admin@123 is $2a$10$eY/v7.j74l.9R.t8mYpXOuQ6Mug.8.v71j1w/c5F9F1/4F6Z0h3mK
INSERT IGNORE INTO users (id, first_name, last_name, email, password, phone, active, email_verified, bio, avatar_url, created_at, updated_at) 
VALUES (1, 'Admin', 'User', 'admin@alphaspacex.com', '$2a$10$eY/v7.j74l.9R.t8mYpXOuQ6Mug.8.v71j1w/c5F9F1/4F6Z0h3mK', '+919999999999', true, true, 'Alpha SpaceX Administrator', 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150', NOW(), NOW());

-- Map Admin to ROLE_ADMIN and ROLE_USER
INSERT IGNORE INTO user_roles (user_id, role_id) VALUES (1, 1);
INSERT IGNORE INTO user_roles (user_id, role_id) VALUES (1, 2);

-- Seed Sample Workspaces
DELETE FROM workspace_images;
DELETE FROM workspace_amenities;

INSERT IGNORE INTO workspaces (id, name, description, address, city, state, country, latitude, longitude, category, capacity, price_per_hour, price_per_day, average_rating, total_reviews, active, created_at, updated_at)
VALUES 
(1, 'Premium Glass Cabin', 'Fully equipped private cabin with modern styling, panoramic city views, high-speed fiber internet, and premium ergonomic furniture.', 'Bandra Kurla Complex', 'Mumbai', 'Maharashtra', 'India', 19.0629, 72.8687, 'PRIVATE_CABIN', 4, 350.00, 2500.00, 4.8, 12, true, NOW(), NOW()),
(2, 'Executive Conference Hall', 'State-of-the-art conference room equipped with 4K UHD smart TV, interactive digital whiteboard, modern microphone array, and soundproofing.', 'Connaught Place', 'Delhi', 'Delhi', 'India', 28.6304, 77.2177, 'CONFERENCE_HALL', 12, 800.00, 6000.00, 4.9, 8, true, NOW(), NOW()),
(3, 'Agile Open Desk', 'Hot desks in a vibrant community environment. Includes access to shared kitchen amenities, printing facilities, and networking events.', 'Koramangala 5th Block', 'Bangalore', 'Karnataka', 'India', 12.9348, 77.6247, 'OPEN_DESK', 1, 100.00, 750.00, 4.6, 24, true, NOW(), NOW()),
(4, 'Collaborative Meeting Room', 'Perfect setup for agile standups, brainstorming sessions, and client presentations. Contains magnetic whiteboard and projection system.', 'Viman Nagar', 'Pune', 'Maharashtra', 'India', 18.5679, 73.9143, 'MEETING_ROOM', 6, 250.00, 1800.00, 4.5, 15, true, NOW(), NOW()),
(5, 'Sleek Event Hall', 'Spacious open area customizable for tech meetups, hackathons, workshops, and startup launch events. Includes high-end sound and lights.', 'Gachibowli', 'Hyderabad', 'Telangana', 'India', 17.4483, 78.3488, 'EVENT_SPACE', 50, 1500.00, 12000.00, 4.7, 5, true, NOW(), NOW()),
(6, 'Sky Lounge Premium Suite', 'An ultra-exclusive lounge setup offering complimentary gourmet coffee, snacks, high-speed Wi-Fi, and plush leather sofa seating.', 'BKC Area', 'Mumbai', 'Maharashtra', 'India', 19.0645, 72.8690, 'PREMIUM_LOUNGE', 15, 600.00, 4500.00, 4.9, 10, true, NOW(), NOW()),
(7, 'Dedicated Desk Space', 'Assigned desk with lockable storage drawers, dual monitors, high-speed LAN connectivity, and 24/7 access control.', 'Sector 62', 'Noida', 'Uttar Pradesh', 'India', 28.6273, 77.3725, 'OPEN_DESK', 1, 120.00, 900.00, 4.4, 18, true, NOW(), NOW()),
(8, 'VIP Soundproof Cabin', 'Designed for confidentiality and focus. Perfect for executives, traders, and high-profile team meetings.', 'MG Road', 'Bangalore', 'Karnataka', 'India', 12.9756, 77.6068, 'PRIVATE_CABIN', 2, 400.00, 3000.00, 4.7, 7, true, NOW(), NOW()),
(9, 'Boardroom Suite', 'Stunning corporate boardroom with plush leather chairs, 85-inch smart display, video conferencing integration, and catering option.', 'Guindy', 'Chennai', 'Tamil Nadu', 'India', 13.0067, 80.2206, 'CONFERENCE_HALL', 20, 1200.00, 9500.00, 4.8, 4, true, NOW(), NOW()),
(10, 'Creative Studio Space', 'Inspiring creative room featuring natural lighting, adjustable desk tables, pinboards, color projectors, and casual seating layouts.', 'Salt Lake Sector V', 'Kolkata', 'West Bengal', 'India', 22.5735, 88.4331, 'EVENT_SPACE', 30, 1000.00, 8000.00, 4.5, 9, true, NOW(), NOW());

-- Seed Workspace Images
INSERT INTO workspace_images (workspace_id, image_url) VALUES 
(1, 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800'),
(2, 'https://images.unsplash.com/photo-1517502884422-41eaead0168?w=800'),
(3, 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800'),
(4, 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800'),
(5, 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800'),
(6, 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800'),
(7, 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800'),
(8, 'https://images.unsplash.com/photo-1502920514313-52581002a659?w=800'),
(9, 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800'),
(10, 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800');

-- Seed Workspace Amenities
INSERT IGNORE INTO workspace_amenities (workspace_id, amenity) VALUES 
(1, 'High-Speed Wi-Fi'), (1, 'Ergonomic Chairs'), (1, 'AC'), (1, 'Complimentary Coffee'), (1, 'Lockable Cabinets'),
(2, '4K Smart TV'), (2, 'Whiteboard'), (2, 'Soundproofing'), (2, 'Video Conferencing'), (2, 'Projector'),
(3, 'Shared Kitchen'), (3, 'Lounge Area'), (3, 'High-Speed Wi-Fi'), (3, 'Printing & Scanning'), (3, 'Tea/Coffee'),
(4, 'AC'), (4, 'Whiteboard'), (4, 'Projector'), (4, 'High-Speed Wi-Fi'), (4, 'Marker Set'),
(5, 'PA System'), (5, 'Stage'), (5, 'Custom Lights'), (5, 'Microphone'), (5, 'Catering Setup'),
(6, 'Plush Seating'), (6, 'Gourmet Cafeteria'), (6, 'Air Conditioning'), (6, 'Newspapers & Books'), (6, 'High-Speed Wi-Fi'),
(7, 'Assigned Desk'), (7, 'Dual Monitors'), (7, 'Power Backup'), (7, 'Locker Facility'), (7, 'Ethernet Port'),
(8, 'AC'), (8, 'Soundproofing'), (8, 'Comfortable Seating'), (8, 'Privacy Blinds'), (8, 'Whiteboard'),
(9, 'Video Conferencing'), (9, 'Mic Array'), (9, 'High-End Projector'), (9, 'Valet Parking'), (9, 'Wait Staff'),
(10, 'Natural Light'), (10, 'Artistic Design'), (10, 'Casual Sofa Setup'), (10, 'Pinboard Panel'), (10, 'Idea Boards');

-- Seed Coupons
INSERT IGNORE INTO coupons (id, code, discount_type, discount_value, min_booking_amount, active, expiry_date) VALUES
(1, 'COWORK10', 'PERCENTAGE', 10.00, 100.00, true, '2030-12-31 23:59:59'),
(2, 'STARTUP50', 'FLAT', 500.00, 1500.00, true, '2030-12-31 23:59:59'),
(3, 'WELCOME100', 'FLAT', 100.00, 500.00, true, '2030-12-31 23:59:59');

