const express = require("express");
const pool = require("../db/pool");

const router = express.Router();

router.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT 1 AS ok");
    res.json({ db: "connected", result: result.rows[0] });
  } catch (err) {
    res.status(500).json({ db: "error", message: err.message });
  }
});

module.exports = router;
