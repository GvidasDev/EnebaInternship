const express = require("express");
const { getStatus } = require("./status.controller");

const router = express.Router();

router.get("/status", getStatus);

module.exports = router;