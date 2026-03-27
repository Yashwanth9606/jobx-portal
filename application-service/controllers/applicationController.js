const Application = require('../models/Application');
const axios = require('axios');

const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5004';

const applyForJob = async (req, res) => {
    try {
        if (req.user.role !== 'Job Seeker') {
            return res.status(403).json({ message: 'Only job seekers can apply for jobs' });
        }

        const { jobId, recruiterId, resumeLink } = req.body;
        const application = new Application({ jobId, userId: req.user.id, recruiterId, resumeLink });
        await application.save();

        // Trigger Notification Service
        try {
            await axios.post(`${NOTIFICATION_SERVICE_URL}/notify`, {
                type: 'NEW_APPLICATION',
                recipientId: recruiterId,
                message: `New application received for job ID: ${jobId}`
            });
        } catch (notifErr) {
            console.error('Failed to send notification: ', notifErr.message);
        }

        res.status(201).json({ message: 'Applied successfully', application });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const getApplicationsForJob = async (req, res) => {
    try {
        if (req.user.role !== 'Recruiter') return res.status(403).json({ message: 'Not authorized' });

        const applications = await Application.find({ jobId: req.params.jobId, recruiterId: req.user.id });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const getUserApplications = async (req, res) => {
    try {
        const applications = await Application.find({ userId: req.user.id });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const updateApplicationStatus = async (req, res) => {
    try {
        if (req.user.role !== 'Recruiter') return res.status(403).json({ message: 'Not authorized' });

        const { status } = req.body;
        const application = await Application.findOneAndUpdate(
            { _id: req.params.id, recruiterId: req.user.id },
            { status },
            { new: true }
        );

        if (!application) return res.status(404).json({ message: 'Application not found or not yours' });

        // Trigger Notification Service
        try {
            await axios.post(`${NOTIFICATION_SERVICE_URL}/notify`, {
                type: 'STATUS_UPDATE',
                recipientId: application.userId,
                message: `Your application status for job ID: ${application.jobId} has been updated to: ${status}`
            });
        } catch (notifErr) {
            console.error('Failed to send notification: ', notifErr.message);
        }

        res.json({ message: 'Status updated', application });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { applyForJob, getApplicationsForJob, getUserApplications, updateApplicationStatus };
