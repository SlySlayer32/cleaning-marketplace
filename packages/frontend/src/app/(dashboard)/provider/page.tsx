import React from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { useBookings } from '../../../hooks/useBookings';
import BookingCard from '../../../components/ui/Card';

const ProviderDashboard = () => {
    const { user } = useAuth();
    const { bookings } = useBookings();

    return (
        <div>
            <h1>Welcome, {user?.name}</h1>
            <h2>Your Bookings</h2>
            <div>
                {bookings.length > 0 ? (
                    bookings.map((booking) => (
                        <BookingCard key={booking.id} booking={booking} />
                    ))
                ) : (
                    <p>No bookings available.</p>
                )}
            </div>
        </div>
    );
};

export default ProviderDashboard;