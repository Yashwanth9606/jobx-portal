const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    skills: { type: [String], required: true },
    salary: { type: String },
    recruiterId: { type: String, required: true }, // From User Service token
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
