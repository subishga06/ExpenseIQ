const Transaction = require("../models/Transaction");

// Get summary of income, expenses
exports.getSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find();
    let income = 0;
    let expenses = 0;

    transactions.forEach(tx => {
      if (tx.amount > 0) income += tx.amount;
      else expenses += Math.abs(tx.amount);
    });

    res.json({ income, expenses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
