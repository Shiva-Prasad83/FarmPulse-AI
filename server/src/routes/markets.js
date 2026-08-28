const router = require('express').Router();
const { getMarkets, getPriceHistory, getWeather } = require('../controllers/marketsController');

router.get('/', getMarkets);
router.get('/price-history', getPriceHistory);
router.get('/weather', getWeather);

module.exports = router;
