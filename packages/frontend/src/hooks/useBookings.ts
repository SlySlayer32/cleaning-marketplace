import { useEffect, useState } from 'react';
import { getBookings, createBooking, cancelBooking } from '../services/booking.service';
import { Booking } from '../types';

const useBookings = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const fetchedBookings = await getBookings();
                setBookings(fetchedBookings);
            } catch (err) {
                setError('Failed to fetch bookings');
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    const addBooking = async (bookingData: Booking) => {
        try {
            const newBooking = await createBooking(bookingData);
            setBookings((prev) => [...prev, newBooking]);
        } catch (err) {
            setError('Failed to create booking');
        }
    };

    const removeBooking = async (bookingId: string) => {
        try {
            await cancelBooking(bookingId);
            setBookings((prev) => prev.filter((booking) => booking.id !== bookingId));
        } catch (err) {
            setError('Failed to cancel booking');
        }
    };

    return {
        bookings,
        loading,
        error,
        addBooking,
        removeBooking,
    };
};

export default useBookings;