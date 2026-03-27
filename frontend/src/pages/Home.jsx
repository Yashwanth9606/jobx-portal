import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="hero">
            <h1>Scale Your Career to the Stars</h1>
            <p>
                Experience the next generation of job hunting. Find world-class opportunities, 
                network with top-tier companies, and elevate your trajectory. Powered by a robust microservices backend.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/jobs" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', textDecoration: 'none' }}>
                    Browse Openings
                </Link>
                <Link to="/register" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', textDecoration: 'none', color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
                    Create Account
                </Link>
            </div>
            
            <div style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
               <div className="glass-panel" style={{ padding: '2rem' }}>
                   <h3 style={{ color: 'var(--accent)', marginBottom: '1rem' }}>⚡ Lightning Fast</h3>
                   <p style={{ color: 'var(--text-muted)' }}>Separated microservices architecture ensures 99.9% uptime and zero latency during heavy loads.</p>
               </div>
               <div className="glass-panel" style={{ padding: '2rem' }}>
                   <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>🔒 Secure Auth</h3>
                   <p style={{ color: 'var(--text-muted)' }}>Enterprise-grade JWT token based security separating Job Seekers from Elite Recruiters.</p>
               </div>
               <div className="glass-panel" style={{ padding: '2rem' }}>
                   <h3 style={{ color: '#f59e0b', marginBottom: '1rem' }}>📬 Real-time Alerts</h3>
                   <p style={{ color: 'var(--text-muted)' }}>Get notified instantaneously when employers review your resume and update your status.</p>
               </div>
            </div>
        </div>
    );
}
