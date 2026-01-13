const Shoe = require('../models/shoe');

exports.addShoe = async (req, res) => {
  try {
    const shoe = new Shoe(req.body);
    await shoe.save();
    res.status(201).json(shoe);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getShoes = async (req, res) => {
  const shoes = await Shoe.find();
  res.json(shoes);
};