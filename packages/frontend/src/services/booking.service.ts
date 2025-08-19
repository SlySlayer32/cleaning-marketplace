import axios from 'axios';
import { Booking } from '../types'; // Adjust the import based on your types file structure

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const createBooking = async (bookingData: Booking): Promise<Booking> => {
    try {
        const response = await axios.post(`${API_URL}/bookings`, bookingData);
        return response.data;
    } catch (error) {
        console.error('Error creating booking:', error);
        throw new Error('Could not create booking. Please try again later.');
    }
};

export const getBookings = async (userId: string): Promise<Booking[]> => {
    try {
        const response = await axios.get(`${API_URL}/bookings?userId=${userId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching bookings:', error);
        throw new Error('Could not fetch bookings. Please try again later.');
    }
};

export const cancelBooking = async (bookingId: string): Promise<void> => {
    try {
        await axios.delete(`${API_URL}/bookings/${bookingId}`);
    } catch (error) {
        console.error('Error canceling booking:', error);
        throw new Error('Could not cancel booking. Please try again later.');
    }
};