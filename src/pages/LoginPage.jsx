import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

const LoginPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();

        // Simulyatsiya: Backenddan kelgan ma'lumotlar bilan tekshirish
        // Haqiqiy loyihada bu yerda fetch yoki axios orqali backendga so'rov ketadi
        const savedUser = JSON.parse(localStorage.getItem('user_data'));

        if (savedUser && savedUser.email === formData.email && savedUser.password === formData.password) {
            alert("Xush kelibsiz! Tizimga muvaffaqiyatli kirdingiz.");
            navigate('/dashboard');
        } else {
            setError("Email yoki parol noto'g'ri! Iltimos, qaytadan urinib ko'ring.");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto w-full max-w-md px-4">
                <div className="flex justify-center items-center gap-2 mb-6">
                    <BrainCircuit className="text-blue-600 size-10" />
                    <span className="text-3xl font-black tracking-tighter text-slate-950">Edu<span className="text-blue-600">Scan</span> AI</span>
                </div>
                <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900">Tizimga kirish</h2>

                {/* Xatolik xabari */}
                {error && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm flex items-center gap-2">
                        <AlertCircle className="size-4" /> {error}
                    </div>
                )}
            </div>

            <div className="mt-8 sm:mx-auto w-full max-w-md px-4">
                <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 border border-slate-100 sm:rounded-3xl sm:px-10">
                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Mail className="size-5" /></div>
                                <input type="email" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl" placeholder="example@gmail.com" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Parol</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Lock className="size-5" /></div>
                                <input type="password" required onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl" placeholder="••••••••" />
                            </div>
                        </div>
                        <button type="submit" className="w-full flex justify-center items-center gap-2 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all">
                            Kirish <LogIn className="size-4" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;