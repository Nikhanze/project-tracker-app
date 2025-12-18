const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Use absolute path to ensure consistency
const dbPath = path.resolve(__dirname, "projects.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Database connection error:", err.message);
  } else {
    console.log("Connected to SQLite database at", dbPath);
  }
});

// Enforce foreign keys (good practice) and synchronous usage to prevent races during init
db.serialize(() => {
  // STRICT Schema with Check Constraints
  db.run(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      project_name TEXT NOT NULL,
      total_amount REAL NOT NULL CHECK(total_amount >= 0),
      advance_paid REAL NOT NULL CHECK(advance_paid >= 0),
      status TEXT NOT NULL CHECK(status IN ('in_progress', 'on_hold', 'completed', 'cancelled')),
      deadline TEXT NOT NULL,
      accepted_at TEXT NOT NULL,
      delivered_at TEXT,
      CHECK(advance_paid <= total_amount)
    );
  `, (err) => {
    if (err) {
      console.error("Error creating table:", err.message);
    } else {
      console.log("Projects table ready (Strict Schema)");
    }
  });
});

module.exports = db;
