import nodemailer from 'nodemailer';
import { EmailOptions } from '../types/index';
import { logger } from '../utils/logger';

class EmailService {
    private transporter: nodemailer.Transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: Number(process.env.EMAIL_PORT),
            secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }

    public async sendEmail(options: EmailOptions): Promise<void> {
        try {
            const info = await this.transporter.sendMail({
                from: options.from,
                to: options.to,
                subject: options.subject,
                text: options.text,
                html: options.html,
            });
            logger.info(`Email sent: ${info.messageId}`);
        } catch (error) {
            logger.error(`Error sending email: ${error}`);
            throw new Error('Email could not be sent');
        }
    }
}

export default new EmailService();