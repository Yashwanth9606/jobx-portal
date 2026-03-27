import React, { useState, useEffect } from 'react';
import { jobAPI, applicationAPI } from '../api';

export default function JobBoard() {
    const [jobs, setJobs] = useState([]);
    
    // Form state
    const [editingJobId, setEditingJobId] = useState(null);
    const [jobForm, setJobForm] = useState({ title: '', company: '', location: '', skills: '' });
    const [loading, setLoading] = useState(false);
    
    // Modal state for viewing applications
    const [viewingAppsFor, setViewingAppsFor] = useState(null); // stores Job object

    let user = null;
    try { user = JSON.parse(localStorage.getItem('user')); } catch (e) {}

    useEffect(() => { fetchJobs(); }, []);

    const fetchJobs = async () => {
        try {
            const res = await jobAPI.getAllJobs();
            const fetchedJobs = res.data;

            // If user is a recruiter, fetch applications for their jobs
            if (user?.role === 'Recruiter') {
                for (let job of fetchedJobs) {
                    if (job.recruiterId === user.id) {
                        try {
                            const appsRes = await applicationAPI.getJobApplications(job._id);
                            job.applications = appsRes.data; // Attach application count
                        } catch (e) {
                            console.error('Error fetching applications for job', job._id);
                            job.applications = [];
                        }
                    }
                }
            }
            setJobs(fetchedJobs);
        } catch (error) {
            console.error(error);
        }
    };

    const handlePostOrUpdateJob = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const skillsArr = Array.isArray(jobForm.skills) 
                ? jobForm.skills 
                : jobForm.skills.split(',').map(s => s.trim());

            if (editingJobId) {
                // Update
                await jobAPI.updateJob(editingJobId, { ...jobForm, skills: skillsArr });
                alert('Job Updated Successfully!');
            } else {
                // Create
                await jobAPI.postJob({ ...jobForm, skills: skillsArr });
                alert('Job Posted Successfully!');
            }
            setJobForm({ title: '', company: '', location: '', skills: '' });
            setEditingJobId(null);
            fetchJobs();
        } catch (error) {
            alert('Failed to save job. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = (job) => {
        setJobForm({
            title: job.title,
            company: job.company,
            location: job.location,
            skills: job.skills.join(', ')
        });
        setEditingJobId(job._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteClick = async (id) => {
        if (!window.confirm("Are you sure you want to delete this job posting?")) return;
        try {
            await jobAPI.deleteJob(id);
            alert("Job Deleted");
            fetchJobs();
        } catch (e) {
            alert("Failed to delete job");
        }
    };

    const handleApply = async (job) => {
        const resumeLink = prompt('Enter the URL to your resume (e.g., LinkedIn, Google Drive):');
        if (!resumeLink) return;
        try {
            await applicationAPI.apply({
                jobId: job._id,
                recruiterId: job.recruiterId,
                resumeLink
            });
            alert('Application submitted successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to apply. Ensure you are logged in as a Job Seeker.');
        }
    };

    return (
        <div style={{ marginTop: '2rem', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Explore Opportunities</h2>
                <span style={{ color: 'var(--text-muted)' }}>{jobs.length} jobs available</span>
            </div>

            {user?.role === 'Recruiter' && (
                <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', border: editingJobId ? '2px solid var(--accent)' : '' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ color: editingJobId ? 'var(--accent)' : 'var(--primary-color)' }}>
                            {editingJobId ? 'Update Job Position' : 'Post a New Position'}
                        </h3>
                        {editingJobId && (
                            <button onClick={() => { setEditingJobId(null); setJobForm({title:'',company:'',location:'',skills:''}); }} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem' }}>
                                Cancel Edit
                            </button>
                        )}
                    </div>
                    <form onSubmit={handlePostOrUpdateJob} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <input className="form-input" placeholder="Job Title" required value={jobForm.title} onChange={e => setJobForm({...jobForm, title: e.target.value})} />
                        <input className="form-input" placeholder="Company Name" required value={jobForm.company} onChange={e => setJobForm({...jobForm, company: e.target.value})} />
                        <input className="form-input" placeholder="Location" required value={jobForm.location} onChange={e => setJobForm({...jobForm, location: e.target.value})} />
                        <input className="form-input" placeholder="Skills (comma separated)" required value={jobForm.skills} onChange={e => setJobForm({...jobForm, skills: e.target.value})} />
                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ gridColumn: 'span 2', padding: '1rem', background: editingJobId ? 'var(--accent)' : '' }}>
                            {loading ? 'Saving...' : (editingJobId ? 'Save Changes' : 'Publish Job Listing')}
                        </button>
                    </form>
                </div>
            )}

            <div className="jobs-grid">
                {jobs.map(job => (
                    <div key={job._id} className="glass-panel job-card">
                        <div>
                            <div className="job-company">{job.company}</div>
                            <div className="job-title">{job.title}</div>
                            <div className="job-detail">📍 {job.location}</div>
                            <div className="job-detail">📅 Posted: {new Date(job.createdAt).toLocaleDateString()}</div>
                            
                            <div className="skill-pills">
                                {job.skills?.map((skill, i) => (
                                    <span key={i} className="skill-pill">{skill}</span>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {user?.role === 'Job Seeker' ? (
                                <button onClick={() => handleApply(job)} className="btn btn-primary" style={{ width: '100%' }}>
                                    Apply Now
                                </button>
                            ) : null}
                            
                            {user?.role === 'Recruiter' && job.recruiterId === user.id ? (
                                <>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                                        <button onClick={() => handleEditClick(job)} className="btn btn-outline" style={{ flex: 1, borderColor: '#fbbf24', color: '#fbbf24' }}>
                                            Edit
                                        </button>
                                        <button onClick={() => handleDeleteClick(job._id)} className="btn btn-outline" style={{ flex: 1, borderColor: '#ef4444', color: '#ef4444' }}>
                                            Delete
                                        </button>
                                    </div>
                                    <button onClick={() => setViewingAppsFor(job)} className="btn btn-primary" style={{ width: '100%', background: 'var(--bg-color)', border: '1px solid var(--primary-color)' }}>
                                        View Applications ({job.applications ? job.applications.length : 0})
                                    </button>
                                </>
                            ) : null}

                            {!user && (
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', width: '100%', textAlign: 'center' }}>
                                    Log in to apply
                                </span>
                            )}
                        </div>
                    </div>
                ))}
                {jobs.length === 0 && (
                    <div style={{ gridColumn: 'span 3', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                        <h3>No jobs posted yet. Check back later!</h3>
                    </div>
                )}
            </div>

            {/* Applications Modal */}
            {viewingAppsFor && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
                    background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', 
                    alignItems: 'center', zIndex: 1000
                }}>
                    <div className="glass-panel" style={{ padding: '2rem', width: '600px', maxHeight: '80vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ color: '#fff' }}>Applications for {viewingAppsFor.title}</h3>
                            <button onClick={() => setViewingAppsFor(null)} className="btn btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444', padding: '0.3rem 0.8rem' }}>Close</button>
                        </div>

                        {(!viewingAppsFor.applications || viewingAppsFor.applications.length === 0) ? (
                            <p style={{ color: 'var(--text-muted)' }}>No applications received yet.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {viewingAppsFor.applications.map(app => (
                                    <div key={app._id} style={{ padding: '1rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', background: 'rgba(255,255,255,0.02)' }}>
                                        <p><strong>Applicant ID:</strong> {app.userId}</p>
                                        <p><strong>Status:</strong> <span style={{ color: 'var(--accent)' }}>{app.status}</span></p>
                                        <p><strong>Applied On:</strong> {new Date(app.createdAt).toLocaleString()}</p>
                                        <a href={app.resumeLink} target="_blank" rel="noreferrer" style={{ color: 'var(--primary-color)', display: 'inline-block', marginTop: '0.5rem' }}>
                                            View Resume Link
                                        </a>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
