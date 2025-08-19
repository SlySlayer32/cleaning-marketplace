import React, { useState } from 'react';
import { Button, Input } from '../ui';
import { useBookings } from '../../hooks/useBookings';
import { Booking } from '../../types';

const BookingForm: React.FC = () => {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [serviceType, setServiceType] = useState('');
    const [error, setError] = useState<string | null>(null);
    const { createBooking } = useBookings();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!date || !time || !serviceType) {
            setError('All fields are required.');
            return;
        }

        const booking: Booking = { date, time, serviceType };

        try {
            await createBooking(booking);
            // Reset form fields after successful booking
            setDate('');
            setTime('');
            setServiceType('');
        } catch (err) {
            setError('Failed to create booking. Please try again.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Book a Cleaning Service</h2>
            {error && <p className="error">{error}</p>}
            <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="Select Date"
                required
            />
            <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="Select Time"
                required
            />
            <Input
                type="text"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                placeholder="Service Type"
                required
            />
            <Button type="submit">Book Now</Button>
        </form>
    );
};

export default BookingForm;