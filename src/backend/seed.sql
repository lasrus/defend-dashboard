-- Данные по угрозам
INSERT INTO threats (day, severity, count) VALUES
('Mon', 'Critical', 12),
('Tue', 'High', 20),
('Wed', 'Medium', 15),
('Thu', 'Low', 8),
('Fri', 'Critical', 25);

-- Данные по сенсорам
INSERT INTO sensors (name, status) VALUES
('Sensor-01', 'active'),
('Sensor-02', 'active'),
('Sensor-03', 'inactive'),
('Sensor-04', 'active');

-- Данные по алертам
INSERT INTO alerts (message) VALUES
('🔥 Intrusion detected from IP 192.168.1.45'),
('⚡ DDoS attack on port 443'),
('🚨 Suspicious activity by user admin'),
('🐍 Malware signature detected'),
('🌐 Unusual login from Russia');
