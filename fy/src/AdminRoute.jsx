import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';
import AdminLogin from './AdminLogin';

// This component decides whether to show the dashboard (if logged in) or the login page
const AdminRoute = () => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';

    if (isLoggedIn) {
        return <AdminDashboard />;
    } else {
        return <AdminLogin />;
    }
};

export default AdminRoute;
