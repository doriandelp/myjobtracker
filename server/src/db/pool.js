const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.DB_HOST || "db",
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    datebase: process.env.DB_NAME || "myjobtracker",
});

module.exports = pool;