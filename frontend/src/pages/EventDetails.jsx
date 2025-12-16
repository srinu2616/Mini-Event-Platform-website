import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getEvent, rsvpToEvent } from '../store/eventSlice';
import { toast } from 'react-toastify';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

const EventDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { currentEvent, isLoading, error } = useSelector((state) => state.events);
    const { isAuthenticated, user } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(getEvent(id));
    }, [dispatch, id]);

    const handleRSVP = async () => {
        if (!isAuthenticated) {
            toast.error('Please login to RSVP');
            return;
        }

        try {
            // Check if already created by user (optional UI check)
            if (currentEvent.createdBy._id === user._id) {
                toast.info("You are hosting this event!");
                return;
            }

            const resultAction = await dispatch(rsvpToEvent(id));
            if (rsvpToEvent.fulfilled.match(resultAction)) {
                toast.success('Successfully RSVPed!');
            } else {
                if (resultAction.payload) {
                    toast.error(resultAction.payload);
                }
            }
        } catch (err) {
            toast.error('RSVP Failed');
        }
    };

    if (isLoading || !currentEvent) {
        return <div className="text-center py-12">Loading...</div>;
    }

    if (error) {
        return <div className="text-center text-red-500 py-12">{error}</div>;
    }

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="h-64 md:h-80 bg-gray-200 relative">
                <img
                    src={currentEvent.image || 'https://via.placeholder.com/1200x500'}
                    alt={currentEvent.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                    <Link to="/" className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg text-gray-800 font-medium hover:bg-white transition flex items-center shadow-sm">
                        <FaArrowLeft className="mr-2" /> Back
                    </Link>
                </div>
                <div className="absolute top-4 right-4 bg-indigo-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-sm uppercase tracking-wider">
                    {currentEvent.category}
                </div>
            </div>

            <div className="p-8 space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{currentEvent.title}</h1>
                        <p className="text-gray-500">Hosted by <span className="text-indigo-600 font-medium">{currentEvent.createdBy?.username || 'Unknown'}</span></p>
                    </div>

                    {isAuthenticated ? (
                        <button
                            onClick={handleRSVP}
                            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-700 hover:shadow-xl transition transform hover:-translate-y-0.5"
                        >
                            RSVP Now
                        </button>
                    ) : (
                        <Link to="/login" className="bg-gray-800 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-900 transition">
                            Login to RSVP
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Event Details</h3>
                            <div className="space-y-4 text-gray-600">
                                <div className="flex items-start space-x-3">
                                    <FaCalendar className="text-indigo-500 mt-1 text-lg" />
                                    <div>
                                        <p className="font-medium text-gray-900">Date & Time</p>
                                        <p>{new Date(currentEvent.date).toLocaleDateString()} at {currentEvent.time}</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <FaMapMarkerAlt className="text-indigo-500 mt-1 text-lg" />
                                    <div>
                                        <p className="font-medium text-gray-900">Location</p>
                                        <p>{currentEvent.location}</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <FaUsers className="text-indigo-500 mt-1 text-lg" />
                                    <div>
                                        <p className="font-medium text-gray-900">Capacity</p>
                                        <p>{currentEvent.currentAttendees} / {currentEvent.capacity} Attendees</p>
                                        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                                            <div
                                                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
                                                style={{ width: `${Math.min((currentEvent.currentAttendees / currentEvent.capacity) * 100, 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">About this Event</h3>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                            {currentEvent.description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
