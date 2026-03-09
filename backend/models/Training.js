const mongoose = require('mongoose');

const trainingSchema = mongoose.Schema({
    mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    skillsCovered: [String],
    courseUrl: { type: String },
    suggestedForSkills: [String]
}, {
    timestamps: true
});

const Training = mongoose.model('Training', trainingSchema);
module.exports = Training;
