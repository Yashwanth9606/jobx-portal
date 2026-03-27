import React, { useState } from 'react';
import { authAPI } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Job Seeker' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            await authAPI.register(form);
            alert('Registration Successful');
            navigate('/login');
        } catch (error) {
            alert(error.response?.data?.message || 'Registration Failed');
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel form-container">
            <h2>Join the Platform</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Create an account to start applying or posting jobs.
            </p>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                <input 
                    name="name" 
                    placeholder="Full Name" 
                    className="form-input" 
                    onChange={handleChange} 
                    required 
                />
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
                <select name="role" className="form-input" onChange={handleChange} style={{ color: '#fff', background: 'rgba(255,255,255,0.05)' }}>
                    <option value="Job Seeker" style={{ color: '#000' }}>I am a Job Seeker</option>
                    <option value="Recruiter" style={{ color: '#000' }}>I am a Recruiter</option>
                </select>
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '1rem', padding: '1rem' }}>
                    {loading ? 'Creating Account...' : 'Create Account'}
                </button>
            </form>
        </div>
    );
}
