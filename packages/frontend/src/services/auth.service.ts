import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/auth';

const authService = {
    register: async (userData) => {
        try {
            const response = await axios.post(`${API_URL}/register`, userData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Registration failed');
        }
    },

    login: async (credentials) => {
        try {
            const response = await axios.post(`${API_URL}/login`, credentials);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Login failed');
        }
    },

    logout: async () => {
        try {
            await axios.post(`${API_URL}/logout`);
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Logout failed');
        }
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem('user'));
    },

    setUser: (user) => {
        localStorage.setItem('user', JSON.stringify(user));
    },

    clearUser: () => {
        localStorage.removeItem('user');
    }
};

export default authService;