const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [1000, 'Description cannot be more than 1000 characters']
    },
    date: {
        type: Date,
        required: [true, 'Please add a date']
    },
    time: {
        type: String,
        required: [true, 'Please add a time']
    },
    location: {
        type: String,
        required: [true, 'Please add a location']
    },
    capacity: {
        type: Number,
        required: [true, 'Please add capacity'],
        min: [1, 'Capacity must be at least 1']
    },
    currentAttendees: {
        type: Number,
        default: 0
    },
    image: {
        type: String,
        default: 'no-photo.jpg'
    },
    category: {
        type: String, // e.g., 'Music', 'Tech', 'Health'
        required: true,
        enum: ['Music', 'Technology', 'Health', 'Business', 'Education', 'Social', 'Other']
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Event', eventSchema);
