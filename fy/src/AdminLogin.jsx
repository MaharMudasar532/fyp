import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import baseUrl from './api/baseUrl';
import './AdminLogin.css';

const AdminLogin = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isLogin ? '/admin/login' : '/admin/register';
        try {
            const response = await fetch(`${baseUrl}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('adminToken', data.token);
                localStorage.setItem('adminLoggedIn', 'true');
                alert(isLogin ? 'Login successful' : 'Registration successful');
                navigate('/admin/dashboard');
            } else {
                alert(data.message || (isLogin ? 'Login failed' : 'Registration failed'));
            }
        } catch (error) {
            console.error('Auth error:', error);
            alert('An error occurred during authentication');
        }
    };

    return (
        <div className="admin-login-container d-flex align-items-center justify-content-center vh-100 bg-light">
            <div className="card p-4 shadow-sm" style={{ maxWidth: '400px', width: '100%' }}>
                <h2 className="text-center mb-4">{isLogin ? 'Admin Login' : 'Admin Sign Up'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@example.com"
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                        />
                    </div>
                    <button type="submit" className="btn btn-dark w-100 mb-3">
                        {isLogin ? 'Login' : 'Sign Up'}
                    </button>
                </form>
                <div className="text-center">
                    <button
                        className="btn btn-link text-decoration-none"
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? 'Need an account? Sign Up' : 'Already have an account? Login'}
                    </button>
                </div>
                <div className="text-center mt-2">
                    <button className="btn btn-link text-decoration-none text-secondary" onClick={() => navigate('/')}>
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
