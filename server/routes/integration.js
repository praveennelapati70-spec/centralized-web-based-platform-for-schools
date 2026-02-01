const express = require('express');
const router = express.Router();

router.post('/lms', (req, res) => {
    // Webhook receiver for LMS data
    console.log("Received LMS Data:", req.body);
    res.json({ status: 'received', recordsProcessed: 1 });
});

module.exports = router;
