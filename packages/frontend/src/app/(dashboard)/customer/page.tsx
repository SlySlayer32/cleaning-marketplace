import React from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { BookingList } from '../../../components/BookingList';
import { ProfileCard } from '../../../components/ProfileCard';

const CustomerDashboard = () => {
    const { user } = useAuth();

    return (
        <div className="customer-dashboard">
            <h1>Welcome, {user?.name}</h1>
            <ProfileCard user={user} />
            <h2>Your Bookings</h2>
            <BookingList userId={user?.id} />
        </div>
    );
};

export default CustomerDashboard;