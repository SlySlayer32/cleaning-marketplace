import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../../hooks/useAuth';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

const LoginPage = () => {
    const { login } = useAuth();
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        try {
            await login(data.email, data.password);
        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    return (
        <div className="login-container">
            <h2>Login</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                    type="email"
                    placeholder="Email"
                    {...register('email', { required: 'Email is required' })}
                    error={errors.email?.message}
                />
                <Input
                    type="password"
                    placeholder="Password"
                    {...register('password', { required: 'Password is required' })}
                    error={errors.password?.message}
                />
                <Button type="submit">Login</Button>
            </form>
        </div>
    );
};

export default LoginPage;