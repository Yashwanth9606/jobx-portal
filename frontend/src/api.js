import axios from 'axios';

const API_GATEWAY = import.meta.env.VITE_API_GATEWAY_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_GATEWAY,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authAPI = {
    login: (data) => api.post('/users/login', data),
    register: (data) => api.post('/users/register', data),
    getProfile: () => api.get('/users/profile'),
};

export const jobAPI = {
    getAllJobs: () => api.get('/jobs'),
    getJobById: (id) => api.get(`/jobs/${id}`),
    postJob: (data) => api.post('/jobs', data),
    updateJob: (id, data) => api.put(`/jobs/${id}`, data),
    deleteJob: (id) => api.delete(`/jobs/${id}`),
};

export const applicationAPI = {
    apply: (data) => api.post('/applications', data),
    getJobApplications: (jobId) => api.get(`/applications/job/${jobId}`),
    getMyApplications: () => api.get('/applications/me'),
    updateStatus: (id, status) => api.put(`/applications/${id}`, { status }),
};

export const notificationAPI = {
    getNotifications: (userId) => api.get(`/notifications/user/${userId}`),
};

export default api;
