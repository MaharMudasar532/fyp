import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
        if (!isLoggedIn) {
            navigate('/admin');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('adminLoggedIn');
        navigate('/admin');
    };

    return (
        <div className="d-flex vh-100">
            {/* Sidebar */}
            <div className="bg-dark text-white p-3" style={{ width: '250px' }}>
                <h3 className="mb-4">Admin Panel</h3>
                <ul className="nav flex-column gap-2">
                    <li className="nav-item">
                        <a href="#" className="nav-link text-white active">Dashboard</a>
                    </li>
                    <li className="nav-item">
                        <a href="#" className="nav-link text-secondary">Users</a>
                    </li>
                    <li className="nav-item">
                        <a href="#" className="nav-link text-secondary">Settings</a>
                    </li>
                </ul>
                <div className="mt-auto pt-4">
                    <button onClick={handleLogout} className="btn btn-outline-light w-100">Logout</button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow-1 p-4 bg-light">
                <header className="mb-4 border-bottom pb-2">
                    <h2>Dashboard</h2>
                </header>

                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card shadow-sm border-0 p-3">
                            <h5 className="text-secondary">Total Users</h5>
                            <h2>1,250</h2>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card shadow-sm border-0 p-3">
                            <h5 className="text-secondary">Active Sessions</h5>
                            <h2>45</h2>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card shadow-sm border-0 p-3">
                            <h5 className="text-secondary">Revenue</h5>
                            <h2>$12,500</h2>
                        </div>
                    </div>
                </div>

                <div className="mt-5 text-center">
                    <p className="text-muted">Welcome to the admin dashboard.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/')}>Go to Main Site</button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
