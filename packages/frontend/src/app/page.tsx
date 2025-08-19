import React from 'react';
import { Header } from '../components/layout';
import { Footer } from '../components/layout';

const HomePage: React.FC = () => {
    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to the Cleaning Marketplace</h1>
                <p>Connect with professional cleaners in your area.</p>
                <p>Find the best cleaning services tailored to your needs.</p>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;