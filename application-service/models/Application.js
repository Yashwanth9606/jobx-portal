const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    jobId: { type: String, required: true }, // Referencing Job ID from Job Service
    userId: { type: String, required: true }, // The applicant
    recruiterId: { type: String, required: true }, // The recruiter who posted the job
    resumeLink: { type: String, required: true },
    status: { type: String, enum: ['Applied', 'Reviewed', 'Accepted', 'Rejected'], default: 'Applied' }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
