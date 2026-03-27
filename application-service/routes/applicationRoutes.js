const express = require('express');
const router = express.Router();
const { applyForJob, getApplicationsForJob, getUserApplications, updateApplicationStatus } = require('../controllers/applicationController');
const jwt = require('jsonwebtoken');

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

router.post('/', auth, applyForJob);
router.get('/job/:jobId', auth, getApplicationsForJob);
router.get('/me', auth, getUserApplications);
router.put('/:id', auth, updateApplicationStatus);

module.exports = router;
