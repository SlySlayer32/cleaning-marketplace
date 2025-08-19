export interface User {
    id: string;
    name: string;
    email: string;
    password: string; // hashed password
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
}

export enum UserRole {
    CUSTOMER = 'customer',
    PROVIDER = 'provider',
    ADMIN = 'admin',
}

export interface UserProfile {
    id: string;
    userId: string;
    phoneNumber?: string;
    address?: string;
    profilePictureUrl?: string;
    bio?: string;
    createdAt: Date;
    updatedAt: Date;
}