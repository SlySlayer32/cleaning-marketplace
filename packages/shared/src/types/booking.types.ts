export interface Booking {
    id: string;
    customerId: string;
    providerId: string;
    serviceId: string;
    bookingDate: Date;
    status: BookingStatus;
    createdAt: Date;
    updatedAt: Date;
}

export enum BookingStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    COMPLETED = 'completed',
    CANCELED = 'canceled',
}

export interface CreateBookingRequest {
    customerId: string;
    providerId: string;
    serviceId: string;
    bookingDate: Date;
}

export interface UpdateBookingRequest {
    status: BookingStatus;
}