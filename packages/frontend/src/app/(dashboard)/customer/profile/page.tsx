import React from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { UserProfile } from '../../../components/forms/UserProfile';
import { Header } from '../../../components/layout/Header';
import { Footer } from '../../../components/layout/Footer';

const ProfilePage: React.FC = () => {
    const { user, loading, error } = useAuth();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading profile: {error.message}</div>;

    return (
        <div>
            <Header />
            <main>
                <h1>Customer Profile</h1>
                {user ? (
                    <UserProfile user={user} />
                ) : (
                    <div>No user data available.</div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default ProfilePage;