import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, AtSign, CheckCircle } from 'lucide-react';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Register form, 2: Code verification
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', username: '', email: '', phone: '', password: '', confirmPassword: ''
    });
    const [verificationCode, setVerificationCode] = useState('');

    const handleRegister = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Parollar mos emas!");
            return;
        }
        // Bu yerda API orqali email, username, phone tekshiriladi
        console.log("Bazada tekshirilmoqda...", formData);
        alert("Kodingiz emailga yuborildi!");
        setStep(2);
    };

    const verifyCode = () => {
        if (verificationCode === "1234") { // Simulyatsiya qilingan kod
            alert("Tabriklaymiz! Ro'yxatdan o'tdingiz.");
            navigate('/login');
        } else {
            alert("Kod noto'g'ri!");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg border border-slate-100">
                {step === 1 ? (
                    <form onSubmit={handleRegister} className="space-y-4">
                        <h2 className="text-2xl font-bold mb-6">Ro'yxatdan o'tish</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="Ism" required className="p-3 border rounded-xl" onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                            <input type="text" placeholder="Familiya" required className="p-3 border rounded-xl" onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                        </div>
                        <input type="text" placeholder="Username" required className="w-full p-3 border rounded-xl" onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                        <input type="email" placeholder="Email" required className="w-full p-3 border rounded-xl" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                        <input type="tel" placeholder="Telefon raqam" required className="w-full p-3 border rounded-xl" onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                        <input type="password" placeholder="Parol" required className="w-full p-3 border rounded-xl" onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                        <input type="password" placeholder="Parolni tasdiqlash" required className="w-full p-3 border rounded-xl" onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} />
                        <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold">Davom etish</button>
                    </form>
                ) : (
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold">Kod tasdiqlash</h2>
                        <p className="text-slate-600 text-sm">Emailingizga kelgan 4 xonali kodni kiriting (2 minut ichida)</p>
                        <input type="text" maxLength="4" className="w-full p-3 border rounded-xl text-center text-2xl tracking-widest" onChange={(e) => setVerificationCode(e.target.value)} />
                        <button onClick={verifyCode} className="w-full py-3 bg-green-600 text-white rounded-xl font-bold">Tasdiqlash</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RegisterPage;