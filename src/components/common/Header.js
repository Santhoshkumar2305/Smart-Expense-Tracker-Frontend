import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = ({ title }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <header className="app-header">
            <h1>{title}</h1>
            {(location.pathname === '/expenses' || location.pathname === '/dashboard') && (
                <button onClick={handleLogout} className="btn btn-danger btn-logout">
                    Logout
                </button>
            )}
        </header>
    );
};

export default Header;