import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers['x-auth-token'] = token;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export const loginUser = (formData) => api.post('/auth/login', formData);
export const signupUser = (formData) => api.post('/auth/signup', formData);

export const getExpenses = () => api.get('/expenses');
export const addExpense = (expenseData) => api.post('/expenses', expenseData);
export const updateExpense = (id, expenseData) => api.put(`/expenses/${id}`, expenseData);
export const deleteExpense = (id) => api.delete(`/expenses/${id}`);
export const setBudget = (budget) => api.put('/expenses/budget', { budget });

export const getAIInsight = (data) => api.post('/ai/simple-insight', data);
export const getAIFeedback = (data) => api.post('/ai/detailed-feedback', data);

export default api;