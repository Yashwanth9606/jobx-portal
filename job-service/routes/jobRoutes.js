const express = require('express');
const router = express.Router();
const { postJob, getAllJobs, getJobById, updateJob, deleteJob } = require('../controllers/jobController');
const jwt = require('jsonwebtoken');

// Auth middleware to verify token passed from Gateway
const auth = (req, res, next) => {
    const token = req.header('Authorization')?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey_jobportal');
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

router.post('/', auth, postJob);
router.get('/', getAllJobs);
router.get('/:id', getJobById);
router.put('/:id', auth, updateJob);
router.delete('/:id', auth, deleteJob);

module.exports = router;
