const express = require("express");
const router = express.Router();
const db = require("../db");

// VALIDATION HELPERS
const ALLOWED_STATUSES = ["in_progress", "on_hold", "completed", "cancelled"];

/**
 * GET /projects
 * Returns all projects using strict schema.
 * Computes `due_amount` dynamically (Single Source of Truth).
 */
router.get("/", (req, res) => {
  db.all("SELECT * FROM projects", [], (err, rows) => {
    if (err) {
      console.error("GET /projects error:", err.message);
      return res.status(500).json({ error: "Internal server error" });
    }

    // Transform rows to include computed fields
    const projects = rows.map((row) => ({
      ...row,
      due_amount: row.total_amount - row.advance_paid,
    }));

    res.json(projects);
  });
});

/**
 * POST /projects
 * Creates a new project with strict validation.
 * - Auto-sets `accepted_at` (ISO 8601).
 * - Defaults status to `in_progress`.
 */
router.post("/", (req, res) => {
  const {
    project_name,
    client_name,
    deadline,
    total_amount,
    advance_paid,
    status = "in_progress", // Default
  } = req.body;

  // 1. Required Fields
  if (!project_name || !client_name || !deadline || total_amount === undefined || advance_paid === undefined) {
    return res.status(400).json({ error: "Missing required fields (project_name, client_name, deadline, total_amount, advance_paid)" });
  }

  // 2. Data Type & Value Validation
  if (total_amount < 0 || advance_paid < 0) {
    return res.status(400).json({ error: "Financial values must be non-negative" });
  }

  if (advance_paid > total_amount) {
    return res.status(400).json({ error: "Advance paid cannot exceed total amount" });
  }

  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({ error: `Invalid status. Allowed: ${ALLOWED_STATUSES.join(", ")}` });
  }

  // 3. Auto-set Timestamps
  const accepted_at = new Date().toISOString();
  const delivered_at = null;

  const sql = `
    INSERT INTO projects
    (project_name, client_name, deadline, total_amount, advance_paid, status, accepted_at, delivered_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      project_name,
      client_name,
      deadline,
      total_amount,
      advance_paid,
      status,
      accepted_at,
      delivered_at,
    ],
    function (err) {
      if (err) {
        console.error("DB Insert Error:", err.message);
        return res.status(500).json({ error: err.message });
      }

      // Optimization: Return full object to avoid frontend reload
      db.get("SELECT * FROM projects WHERE id = ?", [this.lastID], (err, row) => {
        if (err) {
          return res.status(500).json({ error: "Failed to retrieve created project" });
        }

        const newProject = {
          ...row,
          due_amount: row.total_amount - row.advance_paid,
        };

        res.status(201).json(newProject);
      });
    }
  );
});

/**
 * PATCH /projects/:id/status
 * Updates project status with state transition rules.
 * - Cannot transition FROM `completed` or `cancelled`.
 * - Sets `delivered_at` when becoming `completed`.
 */
router.patch("/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({ error: `Invalid status. Allowed: ${ALLOWED_STATUSES.join(", ")}` });
  }

  // Fetch current state to validate transition
  db.get("SELECT status FROM projects WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Project not found" });

    const currentStatus = row.status;

    // RULE: Final states are immutable
    if (currentStatus === "completed" || currentStatus === "cancelled") {
      return res.status(400).json({
        error: `Cannot change status from final state '${currentStatus}'`,
      });
    }

    let delivered_at = null;
    let sql = "UPDATE projects SET status = ? WHERE id = ?";
    let params = [status, id];

    // RULE: Set delivered_at if completing
    if (status === "completed") {
      delivered_at = new Date().toISOString();
      sql = "UPDATE projects SET status = ?, delivered_at = ? WHERE id = ?";
      params = [status, delivered_at, id];
    }

    db.run(sql, params, function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, status, delivered_at });
    });
  });
});

/**
 * PATCH /projects/:id/payment
 * Updates `advance_paid`.
 * - Allowed ONLY if not cancelled.
 * - Allowed if completed (post-delivery payment).
 * - Must validate `advance_paid <= total_amount`.
 */
router.patch("/:id/payment", (req, res) => {
  const { id } = req.params;
  const { advance_paid } = req.body;

  if (advance_paid === undefined || advance_paid < 0) {
    return res.status(400).json({ error: "Valid advance_paid is required" });
  }

  db.get("SELECT * FROM projects WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Project not found" });

    // RULE: No updates if cancelled
    if (row.status === "cancelled") {
      return res.status(400).json({ error: "Cannot update payment for cancelled project" });
    }

    // RULE: Check bounds
    if (advance_paid > row.total_amount) {
      return res.status(400).json({ error: "Advance paid cannot exceed total amount" });
    }

    db.run(
      "UPDATE projects SET advance_paid = ? WHERE id = ?",
      [advance_paid, id],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });

        // FIX: Fetch updated row to ensure response reflects DB strict state
        db.get("SELECT * FROM projects WHERE id = ?", [id], (err, updatedRow) => {
          if (err) return res.status(500).json({ error: err.message });

          const due_amount = updatedRow.total_amount - updatedRow.advance_paid;

          res.json({
            success: true,
            advance_paid: updatedRow.advance_paid,
            due_amount,
          });
        });
      }
    );
  });
});

module.exports = router;
