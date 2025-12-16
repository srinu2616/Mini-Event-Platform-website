const express = require('express');
const { createRSVP, getEventRSVPs, getUserRSVPs } = require('../controllers/rsvpController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router({ mergeParams: true });

router.get('/my-rsvps', protect, getUserRSVPs);

router.route('/:eventId')
    .get(getEventRSVPs) // This matches GET /api/rsvp/:eventId
    .post(protect, createRSVP); // This matches POST /api/rsvp/:eventId

module.exports = router;
