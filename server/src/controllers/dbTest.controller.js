const { dbTest } = require("../services/dbTest.service");

async function dbTestController(req, res) {
  try {
    const row = await dbTest();
    res.json({ db: "connected", result: row });
  } catch (err) {
    res.status(500).json({ db: "error", message: err.message });
  }
}

module.exports = { dbTestController };
