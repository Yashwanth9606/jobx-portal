const Notification = require('../models/Notification');
const nodemailer = require('nodemailer');

const createNotification = async (req, res) => {
    try {
        const { recipientId, message, type } = req.body;

        const notification = new Notification({ userId: recipientId, message, type });
        await notification.save();

        // Check if environment variables for Email exist to send a demo real email, else just log it
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            let transporter = nodemailer.createTransport({
                host: process.env.EMAIL_HOST,
                port: process.env.EMAIL_PORT,
                auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
            });
            await transporter.sendMail({
                from: '"Job Portal Notification" <no-reply@jobportal.com>',
                to: 'mockuser@example.com', // In a real app we would get the user email
                subject: 'Job Portal Update',
                text: message
            });
        }

        console.log(`Notification created for ${recipientId}: ${message}`);
        res.status(201).json({ message: 'Notification sent successfully' });
    } catch (error) {
        console.error('Notification error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getUserNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { createNotification, getUserNotifications };
