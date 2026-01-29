const express = require("express");
const healthRoutes = require("./routes/health.routes");
const dbTestRoutes = require("./routes/dbTest.routes");

const app = express();

app.use(express.json());

app.use("/", healthRoutes);
app.use("/", dbTestRoutes);

module.exports = app;
