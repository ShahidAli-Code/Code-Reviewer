const aiService = require('../services/ai.service')

exports.getReview = async (req, res) => {
  try {
    const code = req.body.code;
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    const response = await aiService(code);
    res.send(response);
  } catch (error) {
    console.error('AI Service Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
