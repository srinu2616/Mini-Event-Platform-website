import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { FaCalendarAlt, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-100">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2 text-indigo-600 font-bold text-xl">
                    <FaCalendarAlt />
                    <span>EventPlat</span>
                </Link>

                <div className="flex items-center space-x-6">
                    <Link to="/" className="text-gray-600 hover:text-indigo-600 font-medium transition">
                        Explore
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link to="/create-event" className="text-gray-600 hover:text-indigo-600 font-medium transition">
                                Create Event
                            </Link>
                            <Link to="/dashboard" className="flex items-center space-x-1 text-gray-600 hover:text-indigo-600 font-medium transition">
                                <FaUserCircle />
                                <span>Dashboard</span>
                            </Link>
                            <button
                                onClick={onLogout}
                                className="flex items-center space-x-1 text-red-500 hover:text-red-600 font-medium transition"
                            >
                                <FaSignOutAlt />
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium transition">
                                Login
                            </Link>
                            <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
