const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/application_service_db', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('Application Service DB connected'))
  .catch(err => console.error('DB connection error:', err));

const applicationRoutes = require('./routes/applicationRoutes');
app.use('/', applicationRoutes);

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => {
    console.log(`Application Service running on port ${PORT}`);
});
