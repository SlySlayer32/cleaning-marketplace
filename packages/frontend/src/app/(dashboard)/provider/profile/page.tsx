import React from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { useBookings } from '../../../hooks/useBookings';
import { Button, Card } from '../../../components/ui';

const ProviderProfilePage = () => {
    const { user } = useAuth();
    const { bookings } = useBookings();

    if (!user) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Provider Profile</h1>
            <Card>
                <h2>{user.name}</h2>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <Button onClick={() => alert('Edit Profile')}>Edit Profile</Button>
            </Card>
            <h2>Your Bookings</h2>
            {bookings.length > 0 ? (
                bookings.map((booking) => (
                    <Card key={booking.id}>
                        <p>Booking ID: {booking.id}</p>
                        <p>Date: {booking.date}</p>
                        <p>Status: {booking.status}</p>
                    </Card>
                ))
            ) : (
                <p>No bookings found.</p>
            )}
        </div>
    );
};

export default ProviderProfilePage;