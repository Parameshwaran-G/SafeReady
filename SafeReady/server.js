const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./server/config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static folder
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/auth', require('./server/routes/authRoutes'));
app.use('/api/disasters', require('./server/routes/disasterRoutes'));
app.use('/api/contacts', require('./server/routes/contactRoutes'));
app.use('/api/quiz', require('./server/routes/quizRoutes'));
app.use('/api/resources', require('./server/routes/resourceRoutes'));

// Fallback to index.html for SPA (though we are using multiple static pages, it helps)
// Actually passing on to specific routes later.

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));
