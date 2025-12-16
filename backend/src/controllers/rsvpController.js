const RSVP = require('../models/RSVP');
const Event = require('../models/Event');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const mongoose = require('mongoose');

// @desc    RSVP to an event
// @route   POST /api/rsvp/:eventId
// @access  Private
exports.createRSVP = catchAsync(async (req, res, next) => {
    const { eventId } = req.params;
    const userId = req.user.id;

    // Start session for transaction
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        // Check for existing RSVP (duplicate prevention)
        const existingRSVP = await RSVP.findOne({ user: userId, event: eventId });
        if (existingRSVP) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ error: 'Already RSVPed to this event' });
        }

        // Atomic update with condition - Prevents race conditions
        const event = await Event.findByIdAndUpdate(
            eventId,
            {
                $inc: { currentAttendees: 1 },
                $set: { updatedAt: Date.now() } // Force update to help with locking if versioning used, mostly ensures write
            },
            {
                session,
                new: true,
                runValidators: true
            }
        );

        if (!event) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ error: 'Event not found' });
        }

        // Capacity check AFTER atomic update
        // Note: In highly concurrent scenarios with simple findOneAndUpdate and inc, 
        // we might increment past capacity if we don't check BEFORE or use query condition.
        // Better approach for strict capacity: findByIdAndUpdate({_id: eventId, currentAttendees: {$lt: capacity}})
        // But user provided code uses check AFTER update. 
        // If we strictly follow user provided snippet:
        if (event.currentAttendees > event.capacity) {
            // Rollback if simple increment pushed it over
            // Actually, if we use transaction, we can just abort. 
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ error: 'Event is full' });
        }

        // Wait, the user provided snippet does check AFTER update.
        // "Capacity check AFTER atomic update" -> if (event.currentAttendees > event.capacity)
        // This relies on the fact that if 5 people click at once, they all increment. 
        // 4 of them might fit, 5th makes it overflow. 5th checks overflow, aborts. 
        // But wait, the transaction isolates. MongoDB transactions will handle write conflicts if document modified.
        // So this logic is generally sound for optimistic concurrency with transactions.

        // Create RSVP record
        const rsvp = await RSVP.create([{
            user: userId,
            event: eventId,
            status: 'going'
        }], { session });

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            success: true,
            data: rsvp[0],
            message: 'Successfully RSVPed to event'
        });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
});

// @desc    Get RSVPs for an event
// @route   GET /api/events/:eventId/rsvp
// @access  Public
exports.getEventRSVPs = catchAsync(async (req, res, next) => {
    const rsvps = await RSVP.find({ event: req.params.eventId }).populate('user', 'username');

    res.status(200).json({
        success: true,
        count: rsvps.length,
        data: rsvps
    });
});

// @desc    Get logged in user's RSVPs
// @route   GET /api/rsvp/my-rsvps
// @access  Private
exports.getUserRSVPs = catchAsync(async (req, res, next) => {
    // Find all RSVPs by this user and populate the event details
    const rsvps = await RSVP.find({ user: req.user.id })
        .populate({
            path: 'event',
            select: 'title date time location image capacity currentAttendees'
        });

    res.status(200).json({
        success: true,
        count: rsvps.length,
        data: rsvps
    });
});
