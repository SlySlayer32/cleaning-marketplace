import * as Yup from 'yup';

export const userValidationSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters long')
    .max(20, 'Username cannot exceed 20 characters'),
  email: Yup.string()
    .required('Email is required')
    .email('Email must be a valid email address'),
  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters long')
    .matches(/[a-zA-Z]/, 'Password can only contain Latin letters.'),
});

export const bookingValidationSchema = Yup.object().shape({
  serviceId: Yup.string()
    .required('Service ID is required'),
  date: Yup.date()
    .required('Date is required')
    .min(new Date(), 'Date must be in the future'),
  time: Yup.string()
    .required('Time is required'),
});

export const paymentValidationSchema = Yup.object().shape({
  amount: Yup.number()
    .required('Amount is required')
    .positive('Amount must be a positive number'),
  paymentMethod: Yup.string()
    .required('Payment method is required'),
});