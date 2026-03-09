const express = require('express');
const router = express.Router();
const { createInternship, getInternships, getInternshipById, deleteInternship } = require('../controllers/internshipController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(getInternships)
    .post(protect, authorize('Company', 'Admin'), createInternship);

router.route('/:id')
    .get(getInternshipById)
    .delete(protect, authorize('Company', 'Admin'), deleteInternship);

module.exports = router;
