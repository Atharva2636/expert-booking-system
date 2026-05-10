const Expert = require('../models/Expert');

exports.getExperts = async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};
    
    if (search) query.name = { $regex: search, $options: 'i' };
    if (category) query.category = category;

    const experts = await Expert.find(query);
    res.status(200).json(experts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};