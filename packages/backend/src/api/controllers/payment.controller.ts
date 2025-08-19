import { Request, Response } from 'express';
import { PaymentService } from '../services/payment.service';
import { validatePayment } from '../validators/payment.validator';
import { handleError } from '../utils/errors';

export class PaymentController {
    private paymentService: PaymentService;

    constructor() {
        this.paymentService = new PaymentService();
    }

    public async createPayment(req: Request, res: Response): Promise<void> {
        try {
            const { error } = validatePayment(req.body);
            if (error) {
                res.status(400).json({ message: error.details[0].message });
                return;
            }

            const paymentData = req.body;
            const payment = await this.paymentService.processPayment(paymentData);
            res.status(201).json(payment);
        } catch (err) {
            handleError(err, res);
        }
    }

    public async getPayment(req: Request, res: Response): Promise<void> {
        try {
            const paymentId = req.params.id;
            const payment = await this.paymentService.getPaymentById(paymentId);
            if (!payment) {
                res.status(404).json({ message: 'Payment not found' });
                return;
            }
            res.status(200).json(payment);
        } catch (err) {
            handleError(err, res);
        }
    }

    public async refundPayment(req: Request, res: Response): Promise<void> {
        try {
            const paymentId = req.params.id;
            const refund = await this.paymentService.refundPayment(paymentId);
            if (!refund) {
                res.status(404).json({ message: 'Payment not found or refund failed' });
                return;
            }
            res.status(200).json(refund);
        } catch (err) {
            handleError(err, res);
        }
    }
}