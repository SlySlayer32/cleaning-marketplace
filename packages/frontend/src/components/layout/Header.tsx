import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Assuming you have a CSS file for styling

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="logo">
                <Link to="/">Cleaning Marketplace</Link>
            </div>
            <nav className="navigation">
                <ul>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                    <li>
                        <Link to="/register">Register</Link>
                    </li>
                    <li>
                        <Link to="/dashboard/customer">Customer Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/dashboard/provider">Provider Dashboard</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;