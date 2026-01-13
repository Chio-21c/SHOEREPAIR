const express = require('express');
const router = express.Router();
const { addTransaction, getTransactions, getDailySummary, getMonthlySummary } = require('../controllers/transactioncontroller');

router.post('/', addTransaction);
router.get('/', getTransactions);
router.get('/summary/daily/:date', getDailySummary);
router.get('/summary/monthly/:month/:year', getMonthlySummary);

module.exports = router;