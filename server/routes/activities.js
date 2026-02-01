const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');
// const upload = require('../middleware/upload'); // mocking upload for now

router.get('/', activityController.getStudentActivities);
router.post('/', activityController.uploadActivity); // Add upload middleware later

module.exports = router;
