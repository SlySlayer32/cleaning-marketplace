import { PaymentRequest, PaymentResponse } from '../types/payment.types';
import { logger } from '../utils/logger';
import { processPayment } from '../utils/paymentGateway'; // Assume this is a utility for interacting with a payment gateway
import { BadRequestError, InternalServerError } from '../utils/errors';

/**
 * Service for handling payment processing.
 */
class PaymentService {
    /**
     * Processes a payment.
     * @param {PaymentRequest} paymentRequest - The payment request object containing payment details.
     * @returns {Promise<PaymentResponse>} - The response object containing payment status and details.
     */
    async processPayment(paymentRequest: PaymentRequest): Promise<PaymentResponse> {
        try {
            // Validate payment request
            if (!paymentRequest.amount || !paymentRequest.method) {
                throw new BadRequestError('Payment amount and method are required.');
            }

            // Call the payment gateway to process the payment
            const paymentResponse = await processPayment(paymentRequest);

            // Log the successful payment processing
            logger.info(`Payment processed successfully: ${JSON.stringify(paymentResponse)}`);

            return paymentResponse;
        } catch (error) {
            // Log the error and throw an internal server error
            logger.error(`Payment processing failed: ${error.message}`);
            throw new InternalServerError('Payment processing failed. Please try again later.');
        }
    }
}

export const paymentService = new PaymentService();