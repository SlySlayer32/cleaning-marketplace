import axios from 'axios';
import { Payment } from '../types'; // Adjust the import based on your types definition

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api'; // Ensure to set this in your .env file

/**
 * Initiates a payment process.
 * @param paymentData - The payment details to be processed.
 * @returns A promise that resolves to the payment response.
 */
export const initiatePayment = async (paymentData: Payment): Promise<any> => {
    try {
        const response = await axios.post(`${API_URL}/payments/initiate`, paymentData);
        return response.data;
    } catch (error) {
        console.error('Error initiating payment:', error);
        throw new Error('Payment initiation failed. Please try again later.');
    }
};

/**
 * Confirms a payment after processing.
 * @param paymentId - The ID of the payment to confirm.
 * @returns A promise that resolves to the confirmation response.
 */
export const confirmPayment = async (paymentId: string): Promise<any> => {
    try {
        const response = await axios.post(`${API_URL}/payments/confirm`, { paymentId });
        return response.data;
    } catch (error) {
        console.error('Error confirming payment:', error);
        throw new Error('Payment confirmation failed. Please try again later.');
    }
};

/**
 * Retrieves the payment status.
 * @param paymentId - The ID of the payment to check.
 * @returns A promise that resolves to the payment status.
 */
export const getPaymentStatus = async (paymentId: string): Promise<any> => {
    try {
        const response = await axios.get(`${API_URL}/payments/status/${paymentId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching payment status:', error);
        throw new Error('Failed to fetch payment status. Please try again later.');
    }
};