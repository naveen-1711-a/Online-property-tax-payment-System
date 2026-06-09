const express = require('express');
const router = express.Router();
const { createTaxRecord, getMyTaxRecords, getAllTaxRecords, updateTaxRecordStatus, searchTaxRecord, getSampleIds, deleteTaxRecord } = require('../controllers/taxController');
const { protect, admin, optionalProtect } = require('../middleware/authMiddleware');

router.get('/samples', getSampleIds);
router.post('/', optionalProtect, createTaxRecord);
router.get('/myrecords', protect, getMyTaxRecords);
router.get('/all', protect, admin, getAllTaxRecords);
router.get('/search/:pid', searchTaxRecord);
router.put('/:id', optionalProtect, updateTaxRecordStatus);
router.delete('/:id', protect, admin, deleteTaxRecord);

module.exports = router;
