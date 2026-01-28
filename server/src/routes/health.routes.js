const express = require('express');

const router = express.Router();

// Route de test
router.get("/", (req, res) => {
  res.json({ message: "API MyJobTracker is running" });
});

module.exports = router;