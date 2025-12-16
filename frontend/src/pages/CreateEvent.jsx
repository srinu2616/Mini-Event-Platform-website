import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createEvent, resetEventState } from '../store/eventSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaImage } from 'react-icons/fa';

const CreateEvent = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        capacity: '',
        category: 'Other'
    });
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading, error, success } = useSelector((state) => state.events);

    const { title, description, date, time, location, capacity, category } = formData;

    useEffect(() => {
        if (error) {
            toast.error(error);
        }

        if (success) {
            toast.success('Event created successfully!');
            dispatch(resetEventState());
            navigate('/dashboard');
        }
    }, [error, success, dispatch, navigate]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value
        }));
    };

    const onFileChange = (e) => {
        const file = e.target.files[0];
        setImage(file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };

    const onSubmit = (e) => {
        e.preventDefault();

        const eventData = new FormData();
        eventData.append('title', title);
        eventData.append('description', description);
        eventData.append('date', date);
        eventData.append('time', time);
        eventData.append('location', location);
        eventData.append('capacity', capacity);
        eventData.append('category', category);
        if (image) {
            eventData.append('image', image);
        }

        dispatch(createEvent(eventData));
    };

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Create New Event</h1>
            <form onSubmit={onSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                    <input
                        type="text"
                        name="title"
                        value={title}
                        onChange={onChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        placeholder="e.g. Summer Music Festival"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={date}
                            onChange={onChange}
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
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
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            name="category"
                            value={category}
                            onChange={onChange}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        >
                            <option value="Music">Music</option>
                            <option value="Technology">Technology</option>
                            <option value="Health">Health</option>
                            <option value="Business">Business</option>
                            <option value="Education">Education</option>
                            <option value="Social">Social</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                        <input
                            type="number"
                            name="capacity"
                            value={capacity}
                            onChange={onChange}
                            required
                            min="1"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        placeholder="e.g. 123 Main St, New York, NY"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        name="description"
                        value={description}
                        onChange={onChange}
                        required
                        rows="5"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                        placeholder="Tell people what your event is about..."
                    ></textarea>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Event Image</label>
                    <div className="flex items-center space-x-4">
                        <label className="cursor-pointer bg-gray-50 border border-gray-300 hover:bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-lg transition flex items-center shadow-sm">
                            <FaImage className="mr-2" />
                            <span>Upload Image</span>
                            <input
                                type="file"
                                onChange={onFileChange}
                                className="hidden"
                                accept="image/*"
                            />
                        </label>
                        {preview && (
                            <div className="h-20 w-32 relative rounded-lg overflow-hidden shadow-md">
                                <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                            </div>
                        )}
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition shadow-md disabled:opacity-70"
                    >
                        {isLoading ? 'Creating Event...' : 'Create Event'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateEvent;
