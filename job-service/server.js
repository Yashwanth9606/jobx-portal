const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/job_service_db', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('Job Service DB connected'))
  .catch(err => console.error('DB connection error:', err));

const jobRoutes = require('./routes/jobRoutes');
app.use('/', jobRoutes);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
    console.log(`Job Service running on port ${PORT}`);
});
