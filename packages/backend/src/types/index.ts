export type User = {
    id: string;
    name: string;
    email: string;
    password: string;
    role: 'customer' | 'provider';
    createdAt: Date;
    updatedAt: Date;
};

export type Booking = {
    id: string;
    userId: string;
    providerId: string;
    serviceId: string;
    date: Date;
    status: 'pending' | 'confirmed' | 'completed' | 'canceled';
    createdAt: Date;
    updatedAt: Date;
};

export type Service = {
    id: string;
    name: string;
    description: string;
    price: number;
    duration: number; // in minutes
    createdAt: Date;
    updatedAt: Date;
};

export type Payment = {
    id: string;
    bookingId: string;
    amount: number;
    method: 'credit_card' | 'paypal' | 'bank_transfer';
    status: 'pending' | 'completed' | 'failed';
    createdAt: Date;
    updatedAt: Date;
};