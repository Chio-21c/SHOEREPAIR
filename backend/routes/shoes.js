const express = require('express');
const router = express.Router();
const { addShoe, getShoes } = require('../controllers/shoecontroller');

router.post('/', addShoe);
router.get('/', getShoes);

module.exports = router;