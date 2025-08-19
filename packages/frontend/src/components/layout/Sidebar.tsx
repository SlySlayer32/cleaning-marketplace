import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css'; // Assuming you have a CSS file for styling

const Sidebar: React.FC = () => {
    return (
        <div className="sidebar">
            <h2>Marketplace</h2>
            <nav>
                <ul>
                    <li>
                        <Link to="/dashboard/customer">Customer Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/dashboard/provider">Provider Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/bookings">Bookings</Link>
                    </li>
                    <li>
                        <Link to="/profile">Profile</Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;