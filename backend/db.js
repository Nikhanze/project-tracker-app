const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./projects.db", (err) => {
  if (err) {
    console.error("Database connection error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.run(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_name TEXT,
    client_name TEXT,
    description TEXT,
    deadline TEXT,
    total_amount REAL,
    advance_paid REAL,
    due_amount REAL,
    status TEXT
  )
`);

module.exports = db;
