import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptors for request and response
apiClient.interceptors.request.use(
  (config) => {
    // Add any custom logic before sending the request
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Handle errors globally
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Example API calls
export const fetchServices = async () => {
  return await apiClient.get('/services');
};

export const fetchBookings = async (userId) => {
  return await apiClient.get(`/bookings/${userId}`);
};

export const createBooking = async (bookingData) => {
  return await apiClient.post('/bookings', bookingData);
};

export const fetchUserProfile = async (userId) => {
  return await apiClient.get(`/users/${userId}`);
};

export const updateUserProfile = async (userId, profileData) => {
  return await apiClient.put(`/users/${userId}`, profileData);
};