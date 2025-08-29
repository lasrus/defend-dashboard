-- Таблица угроз
CREATE TABLE threats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    day TEXT NOT NULL,
    severity TEXT NOT NULL,
    count INTEGER NOT NULL
);

-- Таблица сенсоров
CREATE TABLE sensors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    status TEXT NOT NULL,
    last_seen DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Таблица алертов
CREATE TABLE alerts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
