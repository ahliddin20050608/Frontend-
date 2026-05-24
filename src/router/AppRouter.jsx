import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute'; // ProtectedRoute komponentingiz

import Home from '../pages/Home';
import Dashboard from '../pages/DashboardPage';
import Login from '../pages/LoginPage';
import Register from '../pages/RegisterPage';
import Scanner from '../pages/ScannerPage';
import Results from '../pages/Results';

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Ochiq sahifalar */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Himoyalangan sahifalar (Faqat tizimga kirganlar uchun) */}
                <Route path="/dashboard" element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                } />
                <Route path="/scanner" element={
                    <ProtectedRoute>
                        <Scanner />
                    </ProtectedRoute>
                } />
                <Route path="/results" element={
                    <ProtectedRoute>
                        <Results />
                    </ProtectedRoute>
                } />

                {/* 404 sahifasi yoki bosh sahifaga yo'naltirish */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;