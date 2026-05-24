import React, { useState } from 'react';
import { Search, UserPlus, SlidersHorizontal, LogOut, CheckCircle2, XCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';

const StudentsPage = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    // Kengaytirilgan talabalar ma'lumotlar bazasi prototipi
    const studentsData = [
        { id: 1, name: 'Alex Johnson', class: '9-A', parentPhone: '+998 90 123 45 67', totalTests: 15, avgScore: '85%', status: 'Active' },
        { id: 2, name: 'Sophie Davis', class: '9-B', parentPhone: '+998 93 456 78 90', totalTests: 14, avgScore: '92%', status: 'Active' },
        { id: 3, name: 'Mark Wilson', class: '9-A', parentPhone: '+998 91 789 12 34', totalTests: 12, avgScore: '58%', status: 'Needs Attention' },
        { id: 4, name: 'Emily Brown', class: '10-C', parentPhone: '+998 94 321 65 43', totalTests: 18, avgScore: '79%', status: 'Active' },
        { id: 5, name: 'Daniel Miller', class: '10-C', parentPhone: '+998 97 654 32 10', totalTests: 16, avgScore: '45%', status: 'Needs Attention' },
    ];

    const filteredStudents = studentsData.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.class.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 flex w-full">
            <Sidebar />
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-950 tracking-tight">O'quvchilar Ro'yxati</h1>
                        <p className="text-slate-500 text-sm mt-1">Sinflar kesimida o'quvchilar ko'rsatkichlari va kontakt ma'lumotlari.</p>
                    </div>
                    <button onClick={() => navigate('/')} className="md:hidden p-2 text-slate-500 hover:text-rose-600"><LogOut className="size-6" /></button>
                </header>

                {/* FILTR VA QIDIRUV PANELI */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6 w-full">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
                        <input
                            type="text"
                            placeholder="O'quvchi ismi yoki sinfi bo'yicha qidirish..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 shadow-sm"
                        />
                    </div>
                    <div className="flex gap-3 w-full sm:w-auto justify-end">
                        <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-3 rounded-2xl font-semibold text-sm hover:bg-slate-50 cursor-pointer shadow-sm"><SlidersHorizontal className="size-4" /> Filtrlar</button>
                        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-2xl font-bold text-sm hover:bg-blue-700 cursor-pointer shadow-lg shadow-blue-200"><UserPlus className="size-4" /> Yangi o'quvchi</button>
                    </div>
                </div>

                {/* JADVAL (Table) */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                                    <th className="py-4 px-6">F.I.Sh</th>
                                    <th className="py-4 px-6">Sinfi</th>
                                    <th className="py-4 px-6">Ota-ona telefoni</th>
                                    <th className="py-4 px-6 text-center">Jami Testlar</th>
                                    <th className="py-4 px-6 text-center">O'rtacha ball</th>
                                    <th className="py-4 px-6 text-center">Holat</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm text-slate-700 font-medium">
                                {filteredStudents.length > 0 ? filteredStudents.map((student) => (
                                    <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="py-4 px-6 text-slate-950 font-bold">{student.name}</td>
                                        <td className="py-4 px-6"><span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold">{student.class}</span></td>
                                        <td className="py-4 px-6 text-slate-500 font-normal">{student.parentPhone}</td>
                                        <td className="py-4 px-6 text-center text-slate-600">{student.totalTests} marta</td>
                                        <td className="py-4 px-6 text-center text-blue-600 font-bold">{student.avgScore}</td>
                                        <td className="py-4 px-6 text-center">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${student.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                                                {student.status === 'Active' ? <CheckCircle2 className="size-3.5" /> : <XCircle className="size-3.5" />}
                                                {student.status}
                                            </span>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="6" className="py-12 text-center text-slate-400 font-medium">Hech qanday o'quvchi topilmadi.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StudentsPage;