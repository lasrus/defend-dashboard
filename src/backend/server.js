import express from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const app = express();
app.use(express.json());

// подключение к SQLite
const dbPromise = open({
  filename: "./src/backend/db.sqlite",
  driver: sqlite3.Database
});

// создаём таблицу при старте
dbPromise.then(async (db) => {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      value TEXT
    )
  `);
});

// GET — получить все записи
app.get("/api/data", async (req, res) => {
  const db = await dbPromise;
  const rows = await db.all("SELECT * FROM data");
  res.json(rows);
});

// POST — добавить запись
app.post("/api/data", async (req, res) => {
  const db = await dbPromise;
  const { name, value } = req.body;
  const result = await db.run("INSERT INTO data (name, value) VALUES (?, ?)", [name, value]);
  res.json({ id: result.lastID, name, value });
});

// DELETE — удалить запись
app.delete("/api/data/:id", async (req, res) => {
  const db = await dbPromise;
  const { id } = req.params;
  await db.run("DELETE FROM data WHERE id = ?", [id]);
  res.json({ success: true });
});

// запуск сервера
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
