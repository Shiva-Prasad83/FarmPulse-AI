const { callAI } = require('../services/aiService');

const chat = async (req, res) => {
  try {
    const { message, context } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ message: 'Message is required.' });
    }

    const reply = await callAI(message.trim(), context || {});
    return res.json({ reply });
  } catch (err) {
    console.error('AI chat error:', err.message);
    return res.status(500).json({
      reply: 'AI assistant is temporarily unavailable. Please try again shortly.',
    });
  }
};

module.exports = { chat };
