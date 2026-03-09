const Internship = require('../models/Internship');

// @desc    Create new internship
// @route   POST /api/internships
// @access  Private/Company
exports.createInternship = async (req, res) => {
    const { role, location, duration, stipend, requiredSkills, type, description } = req.body;

    try {
        const internship = new Internship({
            company: req.user._id,
            companyName: req.user.companyName || req.user.name,
            role,
            location,
            duration,
            stipend,
            requiredSkills,
            type,
            description
        });

        const createdInternship = await internship.save();
        res.status(201).json(createdInternship);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all internships
// @route   GET /api/internships
// @access  Public
exports.getInternships = async (req, res) => {
    try {
        const internships = await Internship.find({}).sort({ postedAt: -1 });
        res.json(internships);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get internship by ID
// @route   GET /api/internships/:id
// @access  Public
exports.getInternshipById = async (req, res) => {
    try {
        const internship = await Internship.findById(req.params.id);
        if (internship) {
            res.json(internship);
        } else {
            res.status(404).json({ message: 'Internship not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete internship
// @route   DELETE /api/internships/:id
// @access  Private/Company/Admin
exports.deleteInternship = async (req, res) => {
    try {
        const internship = await Internship.findById(req.params.id);

        if (internship) {
            if (internship.company.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
                return res.status(401).json({ message: 'User not authorized' });
            }
            await internship.deleteOne();
            res.json({ message: 'Internship removed' });
        } else {
            res.status(404).json({ message: 'Internship not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
