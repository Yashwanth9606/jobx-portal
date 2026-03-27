const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

// Define Microservice URLs from environment variables
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:5001';
const JOB_SERVICE_URL = process.env.JOB_SERVICE_URL || 'http://localhost:5002';
const APP_SERVICE_URL = process.env.APPLICATION_SERVICE_URL || 'http://localhost:5003';
const NOTIF_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5004';

// API Gateway routes proxying to corresponding microservices
app.use('/api/users', createProxyMiddleware({ target: USER_SERVICE_URL, changeOrigin: true }));
app.use('/api/jobs', createProxyMiddleware({ target: JOB_SERVICE_URL, changeOrigin: true }));
app.use('/api/applications', createProxyMiddleware({ target: APP_SERVICE_URL, changeOrigin: true }));
app.use('/api/notifications', createProxyMiddleware({ target: NOTIF_SERVICE_URL, changeOrigin: true }));

app.get('/', (req, res) => {
    res.send('API Gateway is running. Routes: /api/users, /api/jobs, /api/applications, /api/notifications');
});

app.listen(PORT, () => {
    console.log(`API Gateway is running on port ${PORT}`);
});
