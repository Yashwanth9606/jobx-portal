const Job = require('../models/Job');

const postJob = async (req, res) => {
    try {
        // req.user comes from auth middleware
        if (req.user.role !== 'Recruiter') {
            return res.status(403).json({ message: 'Only recruiters can post jobs' });
        }

        const job = new Job({ ...req.body, recruiterId: req.user.id });
        await job.save();
        res.status(201).json({ message: 'Job posted successfully', job });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: 'Job not found' });
        res.json(job);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const updateJob = async (req, res) => {
    try {
        if (req.user.role !== 'Recruiter') {
            return res.status(403).json({ message: 'Only recruiters can update jobs' });
        }

        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        if (job.recruiterId !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to update this job' });
        }

        Object.assign(job, req.body);
        await job.save();

        res.json({ message: 'Job updated successfully', job });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteJob = async (req, res) => {
    try {
        if (req.user.role !== 'Recruiter') {
            return res.status(403).json({ message: 'Only recruiters can delete jobs' });
        }

        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        if (job.recruiterId !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to delete this job' });
        }

        await job.deleteOne();
        res.json({ message: 'Job deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { postJob, getAllJobs, getJobById, updateJob, deleteJob };
