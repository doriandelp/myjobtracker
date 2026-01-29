const pool = require("../db/pool");

async function dbTest() {
    const result = await pool.query("SELECT 1 AS ok");
    return result.rows[0];
}

module.exports = { dbTest };