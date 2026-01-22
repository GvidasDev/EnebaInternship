const express = require("express");
const { list } = require("./offers.controller");

const router = express.Router();

router.get("/list", list);

module.exports = router;