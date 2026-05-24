import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ScanLine, CheckCircle, AlertCircle, TrendingUp, LogOut } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import Sidebar from '../components/Sidebar';

const DashboardPage = () => {
    const navigate = useNavigate();

    const chartData = {
        labels: ['1-Hafta', '2-Hafta', '3-Hafta', '4-Hafta', '5-Hafta', '6-Hafta'],
        datasets: [
            {
                label: "O'rtacha o'zlashtirish (%)",
                data: [65, 70, 75, 72, 80, 85],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const chartOptions = { responsive: true, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100 } } };

    const tableData = [
        { id: '1', name: 'Alex Johnson', class: '9-A', score: '32/40', status: 'Strong', color: 'text-emerald-600 bg-emerald-50' },
        { id: '2', name: 'Sophie Davis', class: '9-B', score: '38/40', status: 'Excellent', color: 'text-blue-600 bg-blue-50' },
        { id: '3', name: 'Mark Wilson', class: '9-A', score: '20/40', status: 'Needs Review', color: 'text-rose-600 bg-rose-50' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex w-full">
            <Sidebar />
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-950 tracking-tight">Xush kelibsiz, Ustoz!</h1>
                        <p className="text-slate-500 text-sm mt-1">Bugungi tekshirilgan testlar va umumiy analitika natijalari.</p>
                    </div>
                    <button onClick={() => navigate('/')} className="md:hidden p-2 text-slate-500 hover:text-rose-600"><LogOut className="size-6" /></button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div><p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Jami Skanerlandi</p><h3 className="text-3xl font-black text-slate-950 mt-2">1,240 ta</h3></div>
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><ScanLine className="size-6" /></div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div><p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">O'rtacha Aniqlik</p><h3 className="text-3xl font-black text-slate-950 mt-2">94.2%</h3></div>
                        <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600"><CheckCircle className="size-6" /></div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div><p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Kamchiliklar (AI)</p><h3 className="text-3xl font-black text-slate-950 mt-2">12 ta varaq</h3></div>
                        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600"><AlertCircle className="size-6" /></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm lg:col-span-2 flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-4"><h3 className="text-lg font-bold text-slate-950">O'zlashtirish Dinamikasi</h3><TrendingUp className="text-blue-600 size-5" /></div>
                        <div className="h-64 flex items-center justify-center"><Line data={chartData} options={chartOptions} /></div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                        <h3 className="text-lg font-bold text-slate-950 mb-4">Oxirgi Tekshirilganlar</h3>
                        <div className="space-y-4 flex-1">
                            {tableData.map((student) => (
                                <div key={student.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                                    <div><h4 className="font-bold text-sm text-slate-950">{student.name}</h4><p className="text-xs text-slate-500 mt-0.5">Sinf: {student.class}</p></div>
                                    <div className="text-right"><span className="text-sm font-bold text-slate-900 block">{student.score}</span><span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md mt-1 ${student.color}`}>{student.status}</span></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardPage;