import { Booking } from '../models'; // Import the Booking model
import { BookingRequest, BookingResponse } from '../types'; // Import types for request and response
import { NotFoundError, ValidationError } from '../utils/errors'; // Import custom error classes
import { logger } from '../utils/logger'; // Import logger for logging

class BookingService {
    // Create a new booking
    async createBooking(bookingData: BookingRequest): Promise<BookingResponse> {
        try {
            const booking = await Booking.create(bookingData);
            return this.formatBookingResponse(booking);
        } catch (error) {
            logger.error('Error creating booking:', error);
            throw new ValidationError('Invalid booking data');
        }
    }

    // Retrieve a booking by ID
    async getBookingById(bookingId: string): Promise<BookingResponse> {
        const booking = await Booking.findById(bookingId);
        if (!booking) {
            throw new NotFoundError('Booking not found');
        }
        return this.formatBookingResponse(booking);
    }

    // Update an existing booking
    async updateBooking(bookingId: string, bookingData: BookingRequest): Promise<BookingResponse> {
        const booking = await Booking.findByIdAndUpdate(bookingId, bookingData, { new: true });
        if (!booking) {
            throw new NotFoundError('Booking not found');
        }
        return this.formatBookingResponse(booking);
    }

    // Delete a booking
    async deleteBooking(bookingId: string): Promise<void> {
        const result = await Booking.findByIdAndDelete(bookingId);
        if (!result) {
            throw new NotFoundError('Booking not found');
        }
    }

    // Format the booking response
    private formatBookingResponse(booking: Booking): BookingResponse {
        return {
            id: booking.id,
            customerId: booking.customerId,
            providerId: booking.providerId,
            serviceType: booking.serviceType,
            date: booking.date,
            status: booking.status,
        };
    }
}

export const bookingService = new BookingService();