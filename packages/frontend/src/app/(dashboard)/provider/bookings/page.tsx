import React from 'react';
import { useBookings } from '../../../hooks/useBookings';
import { BookingCard } from '../../../components/ui/Card';
import { Header } from '../../../components/layout/Header';
import { Footer } from '../../../components/layout/Footer';

const ProviderBookingsPage = () => {
    const { bookings, isLoading, error } = useBookings();

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error loading bookings: {error.message}</div>;
    }

    return (
        <div>
            <Header />
            <h1>Your Bookings</h1>
            <div>
                {bookings.length === 0 ? (
                    <p>No bookings found.</p>
                ) : (
                    bookings.map((booking) => (
                        <BookingCard key={booking.id} booking={booking} />
                    ))
                )}
            </div>
            <Footer />
        </div>
    );
};

export default ProviderBookingsPage;