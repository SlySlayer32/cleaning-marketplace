import { Request, Response } from 'express';
import { BookingService } from '../services/booking.service';
import { validateBooking } from '../validators/booking.validator';
import { logger } from '../utils/logger';

export class BookingController {
    private bookingService: BookingService;

    constructor() {
        this.bookingService = new BookingService();
    }

    public async createBooking(req: Request, res: Response): Promise<void> {
        try {
            const { error } = validateBooking(req.body);
            if (error) {
                res.status(400).json({ message: error.details[0].message });
                return;
            }

            const booking = await this.bookingService.createBooking(req.body);
            res.status(201).json(booking);
        } catch (err) {
            logger.error('Error creating booking:', err);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    public async getBooking(req: Request, res: Response): Promise<void> {
        try {
            const bookingId = req.params.id;
            const booking = await this.bookingService.getBookingById(bookingId);

            if (!booking) {
                res.status(404).json({ message: 'Booking not found' });
                return;
            }

            res.status(200).json(booking);
        } catch (err) {
            logger.error('Error fetching booking:', err);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    public async updateBooking(req: Request, res: Response): Promise<void> {
        try {
            const bookingId = req.params.id;
            const { error } = validateBooking(req.body);
            if (error) {
                res.status(400).json({ message: error.details[0].message });
                return;
            }

            const updatedBooking = await this.bookingService.updateBooking(bookingId, req.body);
            if (!updatedBooking) {
                res.status(404).json({ message: 'Booking not found' });
                return;
            }

            res.status(200).json(updatedBooking);
        } catch (err) {
            logger.error('Error updating booking:', err);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    public async deleteBooking(req: Request, res: Response): Promise<void> {
        try {
            const bookingId = req.params.id;
            const deleted = await this.bookingService.deleteBooking(bookingId);

            if (!deleted) {
                res.status(404).json({ message: 'Booking not found' });
                return;
            }

            res.status(204).send();
        } catch (err) {
            logger.error('Error deleting booking:', err);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}