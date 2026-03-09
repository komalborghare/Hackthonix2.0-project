const express = require('express');
const router = express.Router();
const { 
    applyForInternship, 
    getCompanyApplications, 
    getStudentApplications, 
    updateApplicationStatus 
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('Student'), applyForInternship);
router.get('/company', protect, authorize('Company'), getCompanyApplications);
router.get('/student', protect, authorize('Student'), getStudentApplications);
router.put('/:id', protect, authorize('Company'), updateApplicationStatus);

module.exports = router;
