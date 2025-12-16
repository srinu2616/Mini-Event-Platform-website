const express = require('express');
const {
    getEvents,
    getEvent,
    createEvent,
    updateEvent,
    deleteEvent
} = require('../controllers/eventController');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router
    .route('/')
    .get(getEvents)
    .post(protect, upload.single('image'), createEvent);

router
    .route('/:id')
    .get(getEvent)
    .put(protect, upload.single('image'), updateEvent)
    .delete(protect, deleteEvent);

module.exports = router;
