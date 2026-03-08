INSERT INTO users (mobile, name, role, password_hash, ward) VALUES
('7777777777','Rajesh Kumar','citizen','$2b$10$ZTq1F6kBO9v5Zb6KvYXLv.0SZ.yw.F1zHe1qX1Xab4pQ9W3G6vWEa','Ward 12'),
('9999999999','Supriya Patil','officer','$2b$10$ZTq1F6kBO9v5Zb6KvYXLv.0SZ.yw.F1zHe1qX1Xab4pQ9W3G6vWEa','Water Department'),
('8888888888','Amit Sharma','admin','$2b$10$ZTq1F6kBO9v5Zb6KvYXLv.0SZ.yw.F1zHe1qX1Xab4pQ9W3G6vWEa','PMC HQ');
-- password hash above = "demo@123" for all accounts (change in production!)

INSERT INTO advisories (title, message, type, department) VALUES
('Water Maintenance Scheduled','Supply interrupted Dec 8 6AM-2PM in Wards 10-15.','WARNING','Water'),
('Power Outage Alert','Planned outage in Sectors 3,4,7 tonight 10PM-6AM.','CRITICAL','Electricity');