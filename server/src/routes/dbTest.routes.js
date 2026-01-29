const express = require("express");
const { dbTestController } = require("../controllers/dbTest.controller");

const router = express.Router();

router.get("/db-test", dbTestController);

module.exports = router;
