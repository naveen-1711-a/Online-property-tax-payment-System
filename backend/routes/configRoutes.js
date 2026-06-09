const express = require('express');
const router = express.Router();
const { getConfig, updateConfig, getAllConfigs, getPublicConfigs } = require('../controllers/configController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/all_public', getPublicConfigs);
router.get('/all', protect, admin, getAllConfigs);
router.get('/:key', getConfig);
router.put('/:key', protect, admin, updateConfig);

module.exports = router;
