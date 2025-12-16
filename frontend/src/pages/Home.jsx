import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEvents } from '../store/eventSlice';
import { Link } from 'react-router-dom';
import { FaCalendar, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';

const Home = () => {
    const dispatch = useDispatch();
    const { events, isLoading, error } = useSelector((state) => state.events);

    useEffect(() => {
        dispatch(fetchEvents());
    }, [dispatch]);

    const [keyword, setKeyword] = useState('');

    const searchHandler = (e) => {
        e.preventDefault();
        dispatch(fetchEvents(keyword));
    };

    return (
        <div className="space-y-8">
            <section className="text-center space-y-4 py-8">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    Discover Amazing Events
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Join the community and attend events that matter to you. From tech meetups to social gatherings, find it all here.
                </p>
                <div className="flex justify-center">
                    <form onSubmit={searchHandler} className="w-full max-w-md">
                        <input
                            type="text"
                            placeholder="Search events..."
                            className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                    </form>
                </div>
            </section>

            {isLoading ? (
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent"></div>
                </div>
            ) : error ? (
                <div className="text-center text-red-500 py-12">
                    {typeof error === 'string' ? error : 'Something went wrong'}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => (
                        <div key={event._id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100 flex flex-col">
                            <div className="h-48 bg-gray-200 relative overflow-hidden group">
                                <img
                                    src={event.image || 'https://via.placeholder.com/800x400'}
                                    alt={event.title}
                                    className="w-full h-full object-cover transition transform group-hover:scale-105"
                                />
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm uppercase tracking-wide">
                                    {event.category}
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col space-y-4">
                                <div className="flex-grow">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{event.title}</h3>
                                    <p className="text-gray-500 text-sm line-clamp-2">{event.description}</p>
                                </div>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <div className="flex items-center space-x-2">
                                        <FaCalendar className="text-indigo-400" />
                                        <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <FaMapMarkerAlt className="text-indigo-400" />
                                        <span>{event.location}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <FaUsers className="text-indigo-400" />
                                        <span>{event.currentAttendees} / {event.capacity} attending</span>
                                    </div>
                                </div>
                                <Link
                                    to={`/events/${event._id}`} // Wait, I haven't implemented detail page yet, but link is good
                                    className="block w-full text-center bg-gray-50 text-indigo-600 font-semibold py-2 rounded-lg hover:bg-indigo-50 transition border border-indigo-200"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
