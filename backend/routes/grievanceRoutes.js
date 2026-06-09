const express = require('express');
const router = express.Router();
const { 
    createGrievance, 
    getGrievances, 
    getUserGrievances, 
    updateGrievanceStatus,
    trackGrievance
} = require('../controllers/grievanceController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', createGrievance);
router.get('/my-grievances', protect, getUserGrievances);
router.get('/track/:id', trackGrievance);
router.get('/', protect, admin, getGrievances);
router.put('/:id/status', protect, admin, updateGrievanceStatus);

module.exports = router;
