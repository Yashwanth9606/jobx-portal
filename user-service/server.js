const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/user_service_db', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('User Service DB connected'))
  .catch(err => console.error('DB connection error:', err));

const userRoutes = require('./routes/userRoutes');
app.use('/', userRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
});
