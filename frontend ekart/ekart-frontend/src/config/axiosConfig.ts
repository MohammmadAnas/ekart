import axios from 'axios';
const API = axios.create({
    baseURL: 'http://localhost:4000/Ekart',
    headers: {
        'Content-Type': 'application/json',
    },
});


// Request interceptor — adds JWT token to every request
API.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem('ekart_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);
// Response interceptor — handle 401 and redirect to login
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            sessionStorage.removeItem('ekart_token');
            sessionStorage.removeItem('ekart_user');
            window.location.href = '/login';


        }
        return Promise.reject(error);
    }
);
export default API;