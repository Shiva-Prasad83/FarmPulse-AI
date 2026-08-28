const router = require('express').Router();
const { analyzeAndRecommend } = require('../controllers/recommendationController');

// Auth is optional — works for both logged-in and guest users
router.post('/analyze', analyzeAndRecommend);

module.exports = router;
