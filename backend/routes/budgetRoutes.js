const express = require("express");
const { addBudget, getBudgets } = require("../controllers/budgetController");

const router = express.Router();

router.post("/", addBudget);
router.get("/", getBudgets);

module.exports = router;
