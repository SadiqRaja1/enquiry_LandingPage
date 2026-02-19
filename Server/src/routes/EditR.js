const express = require("express");
const EditGetC = require("../controllers/EditGetC");
const EditUpdateC =  require("../controllers/EditUpdateC");
const authMiddleware = require("../middleware/authMiddleware")
const router = express.Router();

router.get("/:id",authMiddleware, EditGetC);
router.put("/:id",authMiddleware, EditUpdateC);

module.exports = router;