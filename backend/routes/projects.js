const express = require("express");
const router = express.Router();
const db = require("../db");

// TEST ROUTE
router.get("/test", (req, res) => {
  res.json({ message: "Projects route working" });
});

// ADD PROJECT
router.post("/", (req, res) => {
  console.log("POST /projects body:", req.body);

  const {
    project_name,
    client_name,
    description,
    deadline,
    total_amount,
    advance_paid,
    due_amount,
    status,
  } = req.body;

  if (!client_name || !deadline) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const sql = `
    INSERT INTO projects
    (project_name, client_name, description, deadline, total_amount, advance_paid, due_amount, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      project_name,
      client_name,
      description,
      deadline,
      total_amount,
      advance_paid,
      due_amount,
      status,
    ],
    function (err) {
      if (err) {
        console.error("DB error:", err.message);
        return res.status(500).json({ error: err.message });
      }

      res.json({ success: true, id: this.lastID });
    }
  );
});

// GET ALL PROJECTS
router.get("/", (req, res) => {
  db.all("SELECT * FROM projects", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

module.exports = router;
