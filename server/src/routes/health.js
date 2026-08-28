const router = require('express').Router();

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'FarmPulse AI',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
