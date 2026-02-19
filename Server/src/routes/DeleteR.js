const express = require("express");
const DelC = require("../controllers/DelC");
const authMiddleware = require("../middleware/authMiddleware")
const router = express.Router();

router.delete("/:id",authMiddleware , DelC);

module.exports = router;