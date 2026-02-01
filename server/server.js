const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const activityRoutes = require('./routes/activities');
const adminRoutes = require('./routes/admin');
const pdfRoutes = require('./routes/pdf');

const integrationRoutes = require('./routes/integration');
const aiRoutes = require('./routes/ai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Static Uploads (mock)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/activities', activityRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/pdf', pdfRoutes);
app.use('/api/integration', integrationRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', require('./routes/auth'));
app.use('/api/profile', require('./routes/profile'));

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
