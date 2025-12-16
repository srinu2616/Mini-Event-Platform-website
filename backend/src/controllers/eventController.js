const Event = require('../models/Event');
const RSVP = require('../models/RSVP');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const apiFeatures = require('../utils/apiFeatures');

// @desc    Get all events
// @route   GET /api/events
// @access  Public
exports.getEvents = catchAsync(async (req, res, next) => {
    // Execute query
    const features = new apiFeatures(Event.find().populate('createdBy', 'username'), req.query)
        .search()
        .filter()
        .sort()
        .limitFields()
        .paginate();

    const events = await features.query;

    res.status(200).json({
        success: true,
        count: events.length,
        data: events
    });
});

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
exports.getEvent = catchAsync(async (req, res, next) => {
    const event = await Event.findById(req.params.id).populate('createdBy', 'username');

    if (!event) {
        return next(new AppError(`Event not found with id of ${req.params.id}`, 404));
    }

    res.status(200).json({
        success: true,
        data: event
    });
});

// @desc    Create new event
// @route   POST /api/events
// @access  Private
exports.createEvent = catchAsync(async (req, res, next) => {
    // Add user to req.body
    req.body.createdBy = req.user.id;

    // If file uploaded, add path to body
    if (req.file) {
        req.body.image = req.file.path;
    }

    const event = await Event.create(req.body);

    res.status(201).json({
        success: true,
        data: event
    });
});

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private
exports.updateEvent = catchAsync(async (req, res, next) => {
    let event = await Event.findById(req.params.id);

    if (!event) {
        return next(new AppError(`Event not found with id of ${req.params.id}`, 404));
    }

    // Make sure user is event owner or admin
    if (event.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
        return next(new AppError(`User ${req.user.id} is not authorized to update this event`, 401));
    }

    // If file uploaded, add path to body
    if (req.file) {
        req.body.image = req.file.path;
    }

    event = await Event.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        success: true,
        data: event
    });
});

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private
exports.deleteEvent = catchAsync(async (req, res, next) => {
    const event = await Event.findById(req.params.id);

    if (!event) {
        return next(new AppError(`Event not found with id of ${req.params.id}`, 404));
    }

    // Make sure user is event owner or admin
    if (event.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
        return next(new AppError(`User ${req.user.id} is not authorized to delete this event`, 401));
    }

    await event.deleteOne();

    // Remove RSVPs? Usually yes, but simple delete logic for now.
    await RSVP.deleteMany({ event: req.params.id });

    res.status(200).json({
        success: true,
        data: {}
    });
});
