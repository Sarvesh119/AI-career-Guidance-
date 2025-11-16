const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const chatbotRoutes = require("./routes/chatbot");

require('dotenv').config();

const auth = require('./routes/auth');
const profiles = require('./routes/profiles');
const careers = require('./routes/careers');
const { authenticateToken } = require('./middleware/auth');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use("/api/chatbot", chatbotRoutes);

const PORT = process.env.PORT || 6000;

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai_careers')
  .then(() => {
    console.log('MongoDB connected');

    // public auth routes
    app.use('/api/auth', auth);

    // protect profile and recommendation endpoints
    app.use('/api/profiles', authenticateToken, profiles);
    app.use('/api/careers', authenticateToken, careers);

    // Optionally expose public catalog if you want:
    // app.get('/api/careers/catalog', (req, res) => { ... });

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('MongoDB connection error', err));
