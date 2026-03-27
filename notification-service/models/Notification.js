const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    userId: { type: String, required: true }, // Recipient ID
    message: { type: String, required: true },
    type: { type: String, required: true }, // e.g., 'NEW_APPLICATION', 'STATUS_UPDATE'
    read: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
