import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ExpensesPage from './pages/ExpensesPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/common/ProtectedRoute';
import './styles/main.css';
import './styles/components.css';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/expenses" element={<ExpensesPage />} />
                    <Route path="/dashboard" element={<DashboardPage />} />
                </Route>

                <Route path="/" element={<Navigate to="/expenses" replace />} />
                <Route path="*" element={<Navigate to="/expenses" replace />} />
            </Routes>
        </Router>
    );
};

export default App;