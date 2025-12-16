import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEvents, fetchAttendingEvents } from '../store/eventSlice';
import { Link } from 'react-router-dom';
import { FaPlus, FaCalendarAlt } from 'react-icons/fa';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);
    const { events, attendingEvents, isLoading } = useSelector((state) => state.events);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchEvents());
        dispatch(fetchAttendingEvents());
    }, [dispatch]);

    // Simple client-side filtering since we store all events in state mostly
    // Ideally we should have a specific endpoint for user events if list is huge
    const myEvents = events.filter(event =>
        event.createdBy?._id === user?._id || event.createdBy === user?._id
    );

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.username}!</h1>
                    <p className="text-gray-500">Manage your events and RSVPs</p>
                </div>
                <Link
                    to="/create-event"
                    className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm font-medium"
                >
                    <FaPlus />
                    <span>Create Event</span>
                </Link>
            </div>

            {/* My Events Section */}
            <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <FaCalendarAlt className="mr-2 text-indigo-500" />
                    My Events
                </h2>

                {isLoading ? (
                    <div className="text-center py-8">Loading...</div>
                ) : myEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {myEvents.map(event => (
                            <div key={event._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                                <div className="h-32 bg-gray-200">
                                    <img
                                        src={event.image || 'https://via.placeholder.com/400x200'}
                                        alt={event.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-lg mb-1">{event.title}</h3>
                                    <p className="text-gray-500 text-sm mb-3">
                                        {new Date(event.date).toLocaleDateString()}
                                    </p>
                                    <div className="text-sm text-gray-600 mb-3">
                                        Attendees: {event.currentAttendees} / {event.capacity}
                                    </div>
                                    <div className="flex space-x-2">
                                        <Link
                                            to={`/events/${event._id}`}
                                            className="flex-1 text-center bg-gray-100 text-gray-700 py-1.5 rounded hover:bg-gray-200 text-sm transition"
                                        >
                                            View
                                        </Link>
                                        <Link
                                            to={`/edit-event/${event._id}`}
                                            className="flex-1 text-center bg-indigo-50 text-indigo-600 py-1.5 rounded hover:bg-indigo-100 text-sm transition"
                                        >
                                            Edit
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                        <p className="text-gray-500 mb-4">You haven't created any events yet.</p>
                        <Link to="/create-event" className="text-indigo-600 font-medium hover:underline">
                            Create your first event
                        </Link>
                    </div>
                )}
            </div>

            {/* Attending Events */}
            <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Events You're Attending</h2>
                {attendingEvents && attendingEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {attendingEvents.map(({ event }) => (
                            event && (
                                <div key={event._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                                    <div className="h-32 bg-gray-200">
                                        <img
                                            src={event.image || 'https://via.placeholder.com/400x200'}
                                            alt={event.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold text-lg mb-1">{event.title}</h3>
                                        <p className="text-gray-500 text-sm mb-3">
                                            {new Date(event.date).toLocaleDateString()}
                                        </p>
                                        <div className="text-sm text-gray-600 mb-3">
                                            Location: {event.location}
                                        </div>
                                        <Link
                                            to={`/events/${event._id}`}
                                            className="block text-center bg-gray-100 text-gray-700 py-2 rounded hover:bg-gray-200 text-sm transition"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center text-gray-500">
                        You are not attending any events yet. <Link to="/" className="text-indigo-600 hover:underline">Browse events</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
