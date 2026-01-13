const Transaction = require('../models/transaction.js');

// Add transaction
exports.addTransaction = async (req, res) => {
  try {
    const transaction = new Transaction(req.body);
    await transaction.save();
    res.status(201).json(transaction);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all transactions
exports.getTransactions = async (req, res) => {
  const transactions = await Transaction.find();
  res.json(transactions);
};

// Daily summary
exports.getDailySummary = async (req, res) => {
  const { date } = req.params;
  const start = new Date(date);
  const end = new Date(date);
  end.setHours(23, 59, 59);

  const transactions = await Transaction.find({ date: { $gte: start, $lte: end } });

  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  res.json({ income, expenses, profit: income - expenses });
};

// Monthly summary
exports.getMonthlySummary = async (req, res) => {
  const { month, year } = req.params;
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0);

  const transactions = await Transaction.find({ date: { $gte: start, $lte: end } });

  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  res.json({ income, expenses, profit: income - expenses });
};