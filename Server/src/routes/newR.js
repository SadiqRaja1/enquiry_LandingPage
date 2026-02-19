const express = require("express");
const NewC = require("../controllers/newC");
const allDataC = require("../controllers/allDataC");
const authMiddleware = require("../middleware/authMiddleware")

const router = express.Router();

router.post("/new", NewC);
router.get("/all",authMiddleware, allDataC)

module.exports = router;