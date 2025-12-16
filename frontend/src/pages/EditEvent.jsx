import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getEvent, fetchEvents } from '../store/eventSlice'; // Assuming you have updateEvent action, if not will create
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axiosConfig'; // Direct API call for update if action not exists

const EditEvent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { currentEvent, isLoading, error } = useSelector((state) => state.events);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        capacity: '',
        category: '',
        image: null
    });
    const [preview, setPreview] = useState(null);

    const { title, description, date, time, location, capacity, category } = formData;

    useEffect(() => {
        dispatch(getEvent(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (currentEvent && currentEvent._id === id) {
            // Format date for input
            const dateObj = new Date(currentEvent.date);
            const formattedDate = dateObj.toISOString().split('T')[0];

            setFormData({
                title: currentEvent.title,
                description: currentEvent.description,
                date: formattedDate,
                time: currentEvent.time,
                location: currentEvent.location,
                capacity: currentEvent.capacity,
                category: currentEvent.category,
                image: currentEvent.image // Keep URL string if no new file
            });
            setPreview(currentEvent.image);
        }
    }, [currentEvent, id]);

    const onChange = (e) => {
        if (e.target.name === 'image') {
            const file = e.target.files[0];
            setFormData((prevState) => ({
                ...prevState,
                image: file
            }));
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            if (file) {
                reader.readAsDataURL(file);
            }
        } else {
            setFormData((prevState) => ({
                ...prevState,
                [e.target.name]: e.target.value
            }));
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        const eventData = new FormData();
        eventData.append('title', title);
        eventData.append('description', description);
        eventData.append('date', date);
        eventData.append('time', time);
        eventData.append('location', location);
        eventData.append('capacity', capacity);
        eventData.append('category', category);
        if (formData.image instanceof File) {
            eventData.append('image', formData.image);
        }

        try {
            // Check if updateEvent thunk exists, if not use direct API
            // For now, doing direct API to ensure it works then dispatch fetchEvents
            const res = await api.put(`/events/${id}`, eventData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (res.data.success) {
                toast.success('Event Updated Successfully');
                dispatch(fetchEvents()); // Refresh list
                navigate('/dashboard');
            }
        } catch (err) {
            toast.error(err.response?.data?.error || 'Failed to update event');
        }
    };

    if (isLoading) return <div className="text-center mt-10">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto mt-10 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Event</h2>
            <form onSubmit={onSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                    <input
                        type="text"
                        name="title"
                        value={title}
                        onChange={onChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        name="description"
                        value={description}
                        onChange={onChange}
                        required
                        rows="4"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                    ></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={date}
                            onChange={onChange}
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                        <input
                            type="time"
                            name="time"
                            value={time}
                            onChange={onChange}
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                        type="text"
                        name="location"
                        value={location}
                        onChange={onChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                        <input
                            type="number"
                            name="capacity"
                            value={capacity}
                            onChange={onChange}
                            required
                            min="1"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            name="category"
                            value={category}
                            onChange={onChange}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                            <option value="General">General</option>
                            <option value="Music">Music</option>
                            <option value="Tech">Tech</option>
                            <option value="Sports">Sports</option>
                            <option value="Education">Education</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Image</label>
                    <input
                        type="file"
                        name="image"
                        onChange={onChange}
                        accept="image/*"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    {preview && (
                        <div className="mt-4">
                            <img src={preview} alt="Preview" className="h-40 w-full object-cover rounded-lg" />
                        </div>
                    )}
                </div>
                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                >
                    Update Event
                </button>
            </form>
        </div>
    );
};

export default EditEvent;
