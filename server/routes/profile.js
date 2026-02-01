const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');

router.get('/', profileController.getProfile);
router.get('/timeline', profileController.getTimeline);
router.get('/notifications', profileController.getNotifications);
router.get('/:id', profileController.getProfile);

module.exports = router;
