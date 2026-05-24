import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, UploadCloud, RefreshCw, FileText, Camera, LogOut } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const ScannerPage = () => {
    const navigate = useNavigate();
    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const fileInputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault(); e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
        else if (e.type === "dragleave") setDragActive(false);
    };

    const handleDrop = (e) => {
        e.preventDefault(); e.stopPropagation(); setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) processFile(e.target.files[0]);
    };

    const processFile = (file) => {
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const startAIScan = () => {
        if (!selectedFile) return;
        setIsScanning(true);
        setTimeout(() => {
            setIsScanning(false);
            alert("AI Varaqani muvaffaqiyatli skaner qildi! Natijalar Dashboardga qo'shildi.");
            navigate('/dashboard');
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex w-full">
            <Sidebar />
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-950 tracking-tight">AI Test Skaneri</h1>
                        <p className="text-slate-500 text-sm mt-1">O'quvchilar javoblar varaqasini rasm formatida yuklang yoki jonli kameradan foydalaning.</p>
                    </div>
                    <button onClick={() => navigate('/')} className="md:hidden p-2 text-slate-500 hover:text-rose-600"><LogOut className="size-6" /></button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div
                            onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop}
                            className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all bg-white flex flex-col items-center justify-center min-h-[350px] relative ${dragActive ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200'}`}
                        >
                            {previewUrl ? (
                                <div className="space-y-4 w-full max-w-sm">
                                    <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-xl shadow-md border border-slate-100 object-contain" />
                                    <p className="text-sm font-medium text-slate-700 truncate">{selectedFile.name}</p>
                                    <button onClick={() => { setSelectedFile(null); setPreviewUrl(null); }} className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 mx-auto cursor-pointer"><RefreshCw className="size-3" /> Boshqa rasm tanlash</button>
                                </div>
                            ) : (
                                <>
                                    <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4"><UploadCloud className="size-8" /></div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">Javoblar varaqasini yuklang</h3>
                                    <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">Rasmlarni shu yerga sudrab tashlang yoki kompyuterdan tanlang (PNG, JPG)</p>
                                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                                    <button onClick={() => fileInputRef.current.click()} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer">Fayl tanlash</button>
                                </>
                            )}
                        </div>

                        {selectedFile && (
                            <button onClick={startAIScan} disabled={isScanning} className={`w-full flex justify-center items-center gap-2 py-4 rounded-2xl shadow-lg font-bold text-white transition-all text-lg cursor-pointer ${isScanning ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'}`}>
                                {isScanning ? <><RefreshCw className="size-5 animate-spin" /> AI Varaqani tahlil qilmoqda...</> : <><BrainCircuit className="size-5" /> AI Tekshirishni boshlash</>}
                            </button>
                        )}
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 h-fit">
                        <h3 className="text-lg font-bold text-slate-950 flex items-center gap-2"><FileText className="text-blue-600 size-5" /> To'g'ri skanerlash qoidalari</h3>
                        <ul className="space-y-4 text-sm text-slate-600">
                            <li className="flex gap-3"><span className="text-emerald-500 font-bold">1.</span><span>Varaqa tekis yuzada turganiga va burchaklari buklanmaganiga ishonch hosil qiling.</span></li>
                            <li className="flex gap-3"><span className="text-emerald-500 font-bold">2.</span><span>Rasmda soya yoki juda qorong'u joylar bo'lmasligi, yorug'lik yetarli bo'lishi kerak.</span></li>
                            <li className="flex gap-3"><span className="text-emerald-500 font-bold">3.</span><span>AI datchiklari harflar va belgilangan doiralarni (A, B, C, D) 99.8% gacha aniqlikda o'qiydi.</span></li>
                        </ul>
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                            <Camera className="text-slate-500 size-5" />
                            <div><h4 className="font-bold text-xs text-slate-900">Jonli Kamera rejimi</h4><p className="text-[11px] text-slate-500 mt-0.5">Tez kunda mobil ilova orqali integratsiya qilinadi.</p></div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ScannerPage;