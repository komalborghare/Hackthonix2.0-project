const Application = require('../models/Application');
const Internship = require('../models/Internship');

// @desc    Apply for internship
// @route   POST /api/applications
// @access  Private/Student
exports.applyForInternship = async (req, res) => {
    const { internshipId, skillMatchPercentage } = req.body;

    try {
        const internship = await Internship.findById(internshipId);
        if (!internship) {
            return res.status(404).json({ message: 'Internship not found' });
        }

        const alreadyApplied = await Application.findOne({
            internship: internshipId,
            student: req.user._id
        });

        if (alreadyApplied) {
            return res.status(400).json({ message: 'Already applied for this internship' });
        }

        const application = new Application({
            internship: internshipId,
            student: req.user._id,
            skillMatchPercentage
        });

        const createdApplication = await application.save();
        res.status(201).json(createdApplication);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get applications for a company
// @route   GET /api/applications/company
// @access  Private/Company
exports.getCompanyApplications = async (req, res) => {
    try {
        // Find internships posted by this company
        const internships = await Internship.find({ company: req.user._id });
        const internshipIds = internships.map(i => i._id);

        const applications = await Application.find({ internship: { $in: internshipIds } })
            .populate('student', 'name email skills resume')
            .populate('internship', 'role companyName');

        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get applications for a student
// @route   GET /api/applications/student
// @access  Private/Student
exports.getStudentApplications = async (req, res) => {
    try {
        const applications = await Application.find({ student: req.user._id })
            .populate('internship', 'role companyName location stipend status');
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update application status
// @route   PUT /api/applications/:id
// @access  Private/Company
exports.updateApplicationStatus = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id).populate('internship');

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Check if the company owns the internship
        if (application.internship.company.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        application.status = req.body.status || application.status;
        const updatedApplication = await application.save();

        res.json(updatedApplication);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
