import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axiosConfig';

// Get all events
export const fetchEvents = createAsyncThunk('events/fetchAll', async (keyword = '', thunkAPI) => {
    try {
        let url = '/events';
        if (keyword) {
            url += `?keyword=${keyword}`;
        }
        const response = await api.get(url);
        return response.data; // { success: true, count: N, data: [] }
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || 'Failed to fetch events');
    }
});

// Create event
export const createEvent = createAsyncThunk('events/create', async (eventData, thunkAPI) => {
    try {
        // eventData should be FormData for file upload
        const response = await api.post('/events', eventData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || 'Failed to create event');
    }
});

// Get single event
export const getEvent = createAsyncThunk('events/getOne', async (eventId, thunkAPI) => {
    try {
        const response = await api.get(`/events/${eventId}`);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || 'Failed to fetch event');
    }
});

// RSVP to event
export const rsvpToEvent = createAsyncThunk('events/rsvp', async (eventId, thunkAPI) => {
    try {
        const response = await api.post(`/rsvp/${eventId}`);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || 'RSVP failed');
    }
});


// Fetch events user is attending
export const fetchAttendingEvents = createAsyncThunk('events/fetchAttendingEvents', async (_, thunkAPI) => {
    try {
        const response = await api.get('/rsvp/my-rsvps');
        return response.data.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.error || 'Failed to fetch attending events');
    }
});

const initialState = {
    events: [],
    currentEvent: null,
    attendingEvents: [], // New state
    isLoading: false,
    error: null,
    success: false // useful for redirection after create
};

const eventSlice = createSlice({
    name: 'events',
    initialState,
    reducers: {
        resetEventState: (state) => {
            state.isLoading = false;
            state.error = null;
            state.success = false;
            state.currentEvent = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch All Events
            .addCase(fetchEvents.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchEvents.fulfilled, (state, action) => {
                state.isLoading = false;
                state.events = action.payload.data;
            })
            .addCase(fetchEvents.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // Fetch Attending Events
            .addCase(fetchAttendingEvents.pending, (state) => {
                // optionally set loading, or separate loading state
            })
            .addCase(fetchAttendingEvents.fulfilled, (state, action) => {
                state.attendingEvents = action.payload;
            })
            .addCase(fetchAttendingEvents.rejected, (state, action) => {
                // handle error
            })
            // Create Event
            .addCase(createEvent.pending, (state) => {
                state.isLoading = true;
                state.success = false;
            })
            .addCase(createEvent.fulfilled, (state, action) => {
                state.isLoading = false;
                state.success = true;
                state.events.push(action.payload.data);
            })
            .addCase(createEvent.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // Get Single Event
            .addCase(getEvent.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.currentEvent = null;
            })
            .addCase(getEvent.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentEvent = action.payload.data;
            })
            .addCase(getEvent.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // RSVP
            .addCase(rsvpToEvent.fulfilled, (state, action) => {
                // Update currentAttendees in currentEvent
                if (state.currentEvent) {
                    state.currentEvent.currentAttendees += 1;
                }
                // Also update in list if present
                const event = state.events.find(e => e._id === action.meta.arg);
                if (event) {
                    event.currentAttendees += 1;
                }
                state.success = true; // reusing success flag or use new one?
            });
    }
});

export const { resetEventState } = eventSlice.actions;
export default eventSlice.reducer;
