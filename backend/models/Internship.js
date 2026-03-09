const mongoose = require('mongoose');

const internshipSchema = mongoose.Schema({
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    companyName: { type: String, required: true },
    role: { type: String, required: true },
    location: { type: String, required: true },
    duration: { type: String, required: true },
    stipend: { type: String, required: true },
    requiredSkills: [String],
    type: { type: String, enum: ['Remote', 'Hybrid', 'Onsite'], default: 'Onsite' },
    description: { type: String },
    postedAt: { type: Date, default: Date.now }
}, {
    timestamps: true
});

const Internship = mongoose.model('Internship', internshipSchema);
module.exports = Internship;
