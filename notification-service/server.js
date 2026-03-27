const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/notification_service_db', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('Notification Service DB connected'))
  .catch(err => console.error('DB connection error:', err));

const notificationRoutes = require('./routes/notificationRoutes');
app.use('/', notificationRoutes);

const PORT = process.env.PORT || 5004;
app.listen(PORT, () => {
    console.log(`Notification Service running on port ${PORT}`);
});
