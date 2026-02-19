const express = require("express");
const loginControl = require("../controllers/loginControl");

const router = express.Router();

router.post("/admin", loginControl);

module.exports = router;