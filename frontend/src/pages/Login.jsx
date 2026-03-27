import React, { useState } from 'react';
import { authAPI } from '../api';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await authAPI.login(form);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            window.location.href = '/';
        } catch (error) {
            alert(error.response?.data?.message || 'Login Failed');
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel form-container">
            <h2>Welcome Back</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Enter your credentials to access your account.
            </p>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                <input 
                    name="email" 
                    type="email" 
                    placeholder="Email Address" 
                    className="form-input" 
                    onChange={handleChange} 
                    required 
                />
                <input 
                    name="password" 
                    type="password" 
                    placeholder="Password" 
                    className="form-input" 
                    onChange={handleChange} 
                    required 
                />
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '1rem', padding: '1rem' }}>
                    {loading ? 'Authenticating...' : 'Sign In'}
                </button>
            </form>
        </div>
    );
}
