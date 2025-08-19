import React from 'react';
import { useBookings } from '../../../hooks/useBookings';
import { BookingCard } from '../../../components/ui/Card';
import { Loader } from '../../../components/ui/Loader';

const BookingsPage = () => {
    const { bookings, isLoading, error } = useBookings();

    if (isLoading) {
        return <Loader />;
    }

    if (error) {
        return <div>Error loading bookings: {error.message}</div>;
    }

    return (
        <div>
            <h1>Your Bookings</h1>
            {bookings.length === 0 ? (
                <p>No bookings found.</p>
            ) : (
                <div>
                    {bookings.map((booking) => (
                        <BookingCard key={booking.id} booking={booking} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookingsPage;