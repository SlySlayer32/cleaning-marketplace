export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
    // Password must be at least 8 characters long and contain at least one number and one letter
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return passwordRegex.test(password);
};

export const validateBookingDate = (date: string): boolean => {
    const bookingDate = new Date(date);
    const today = new Date();
    return bookingDate >= today;
};

export const validateRequiredField = (value: string): boolean => {
    return value.trim().length > 0;
};