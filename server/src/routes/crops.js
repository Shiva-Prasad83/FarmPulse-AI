const router = require('express').Router();
const { getCrops, getBuyers } = require('../controllers/cropsController');

router.get('/', getCrops);
router.get('/buyers', getBuyers);

module.exports = router;
