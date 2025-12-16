import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || (import.meta.env.MODE === 'production' ? '/api' : 'http://localhost:5000/api'),
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        // Token logic handled by httpOnly cookies mostly? 
        // User requested JWT storage in localStorage/httpOnly cookies options.
        // My authController implementation used httpOnly cookie for security.
        // However, standard MERN often uses localStorage if not same-domain strict.
        // If using httpOnly cookie, browser handles it automatically for same-domain or CORS credentials=true.
        // If my controller Sends cookie, I should set `withCredentials: true`.
        // BUT, controller also sent token in JSON response.
        // Let's support localStorage for flexibility if cookie fails or cross-origin.
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
