import React from 'react';
import { RegisterForm } from '../../../components/forms/RegisterForm';
import { useAuth } from '../../../hooks/useAuth';

const RegisterPage: React.FC = () => {
    const { register } = useAuth();

    const handleRegister = async (data: any) => {
        try {
            await register(data);
            // Handle successful registration (e.g., redirect to login)
        } catch (error) {
            // Handle registration error (e.g., show error message)
        }
    };

    return (
        <div>
            <h1>Register</h1>
            <RegisterForm onSubmit={handleRegister} />
        </div>
    );
};

export default RegisterPage;