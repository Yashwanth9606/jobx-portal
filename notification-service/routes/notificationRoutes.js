const express = require('express');
const router = express.Router();
const { createNotification, getUserNotifications } = require('../controllers/notificationController');

// In a real microservice cluster, /notify might be protected via a shared secret or internal network policy.
// We are skipping JWT verification here so other services can call it easily without user tokens.
router.post('/', createNotification);
router.get('/user/:userId', getUserNotifications);

module.exports = router;
