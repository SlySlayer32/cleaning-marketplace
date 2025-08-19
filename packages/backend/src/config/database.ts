import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const connectToDatabase = async () => {
    try {
        await prisma.$connect();
        console.log('Database connection established successfully.');
    } catch (error) {
        console.error('Error connecting to the database:', error);
        throw new Error('Database connection failed');
    }
};

const disconnectFromDatabase = async () => {
    try {
        await prisma.$disconnect();
        console.log('Database connection closed.');
    } catch (error) {
        console.error('Error disconnecting from the database:', error);
    }
};

export { connectToDatabase, disconnectFromDatabase };