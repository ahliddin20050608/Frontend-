import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ScanText, BrainCircuit, BarChart3, Users, Settings, FileSpreadsheet, Activity, Zap, Languages, Download, Award, BotMessageSquare } from 'lucide-react';

const Home = () => {
    const fadeIn = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    };

    const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

    const featureCards = [
        { icon: ScanText, title: 'OCR Test Scanner', desc: 'Scan handwritten or printed sheets automatically.' },
        { icon: BrainCircuit, title: 'Automatic Answer Detection', desc: 'AI identifies and validates specific answers.' },
        { icon: BarChart3, title: 'AI Result Analysis', desc: 'In-depth performance insights from raw data.' },
        { icon: Users, title: 'Student Ranking System', desc: 'Instantly generate comparative ranking tables.' },
        { icon: Settings, title: 'Error Detection', desc: 'AI flags unclear answers or potential scoring errors.' },
        { icon: FileSpreadsheet, title: 'PDF & Excel Export', desc: 'Export full results in professional formats.' },
        { icon: Activity, title: 'Real-time Analytics', desc: 'Monitor scoring progress as it happens.' },
        { icon: Zap, title: 'AI Prediction System', desc: 'Forecast student performance trends.' },
        { icon: Languages, title: 'Multi-language Support', desc: 'Process tests in different languages.' },
    ];

    const studentsResults = [
        { name: 'Alex Johnson', score: 3200, percent: 90, c: 55, w: 5, ai: 'Strong conceptual clarity, focus on details.' },
        { name: 'Sophie Davis', score: 1000, percent: 80, c: 12, w: 0, ai: 'Perfect accuracy in this set, excellent job.' },
        { name: 'Mark Wilson', score: 7040, percent: 50, c: 50, w: 50, ai: 'Improve speed & accuracy. Review core topics.' },
    ];

    const pricing = [
        { title: 'Basic', price: '49', desc: 'For individual teachers or small classes.', features: ['100 scans/month', 'PDF export', 'Basic analytics'], icon: Award },
        { title: 'Pro', price: '199', desc: 'For academic departments and startups.', features: ['10,000 scans/month', 'Excel/PDF export', 'Full AI prediction', 'API access'], icon: Zap, popular: true },
        { title: 'Enterprise', price: 'Custom', desc: 'For large universities and global organizations.', features: ['Unlimited scans', 'On-premise option', 'SLA support', 'Custom AI models'], icon: BotMessageSquare },
    ];

    return (
        <div className="bg-white min-h-screen text-slate-900 overflow-x-hidden relative isolate">

            {/* 🛑 ORQA FON EFFEKTLARI ENDI z-0 ICHIDA JIDDIY CHEKLANGAN, TUGMALARGA TA'SIR QILMAYDI */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-50 pointer-events-none -z-10"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-100 rounded-full filter blur-3xl opacity-40 pointer-events-none -z-10"></div>

            {/* --- NAVBAR --- */}
            <nav className="sticky top-0 z-[999] bg-white/80 backdrop-blur-md px-6 lg:px-20 py-4 flex items-center justify-between border-b border-slate-100 pointer-events-auto">
                <div className="flex items-center gap-2">
                    <BrainCircuit className="text-blue-600 size-8" />
                    <h1 className="text-2xl font-extrabold tracking-tighter text-slate-950">Edu<span className="text-blue-600">Scan</span> AI</h1>
                </div>
                <div className="flex items-center gap-6 text-slate-700 font-medium">
                    <a href="#features" className="text-slate-600 hover:text-blue-600 transition-colors">Features</a>
                    <Link to="/dashboard" className="text-slate-600 hover:text-blue-600 transition-colors">Dashboard Demo</Link>

                    {/* ✅ KAFOLATLANGAN SIGN UP TUGMASI */}
                    <Link
                        to="/register"
                        style={{ pointerEvents: 'auto', position: 'relative', zIndex: 9999 }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md shadow-blue-200 hover:bg-blue-700 transition-all text-center inline-block cursor-pointer"
                    >
                        Sign up
                    </Link>
                </div>
            </nav>

            {/* --- HERO SECTION --- */}
            <section className="px-6 lg:px-20 py-24 text-center max-w-5xl mx-auto space-y-8 relative z-50 pointer-events-auto">
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-6xl lg:text-7xl font-black tracking-tight text-slate-950">
                    AI Powered <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-purple-500 bg-clip-text text-transparent">Automatic</span> Test Checking Platform
                </motion.h1>
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 max-w-2xl mx-auto">
                    Upload test sheets, scan answers, and analyze results automatically in seconds using advanced AI and OCR.
                </motion.p>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex gap-4 justify-center relative z-50">

                    {/* ✅ KAFOLATLANGAN START SCANNING TUGMASI */}
                    <Link
                        to="/scanner"
                        style={{ pointerEvents: 'auto', position: 'relative', zIndex: 9999 }}
                        className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-blue-200 hover:scale-105 transition-all text-center cursor-pointer inline-block"
                    >
                        Start Scanning
                    </Link>

                    <Link
                        to="/dashboard"
                        style={{ pointerEvents: 'auto', position: 'relative', zIndex: 9999 }}
                        className="bg-slate-50 text-slate-700 px-8 py-4 rounded-2xl text-lg font-semibold border border-slate-200 hover:scale-105 transition-all text-center cursor-pointer inline-block"
                    >
                        Watch Demo
                    </Link>
                </motion.div>
            </section>

            {/* --- PREMIUM FEATURES SECTION --- */}
            <section id="features" className="px-6 lg:px-20 py-20 bg-slate-50/50 border-t border-slate-100 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center tracking-tight text-slate-950 mb-12">Premium Features</h2>
                    <motion.div variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {featureCards.map((feat) => (
                            <motion.div variants={fadeIn} key={feat.title} whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-all">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                                    <feat.icon className="size-6" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-950 mb-2">{feat.title}</h3>
                                <p className="text-slate-600">{feat.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* --- TEST RESULT PAGE --- */}
            <section className="px-6 lg:px-20 py-20 bg-white relative z-10">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center tracking-tight text-slate-950 mb-12">Elegant Test Results</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {studentsResults.map(res => (
                            <div key={res.name} className="p-6 rounded-2xl bg-slate-50/50 border border-slate-100 flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-full bg-blue-600/10 text-blue-600 flex items-center justify-center font-bold text-xl mb-4">{res.name[0]}</div>
                                <h3 className="text-lg font-bold text-slate-950">{res.name}</h3>
                                <p className="text-sm text-slate-500 mb-4">Accuracy: {res.percent}%</p>
                                <div className="flex gap-4 text-sm font-semibold mb-4 w-full justify-center">
                                    <span className="text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">Correct: {res.c}</span>
                                    <span className="text-rose-600 bg-rose-50 px-3 py-1 rounded-lg">Wrong: {res.w}</span>
                                </div>
                                <p className="text-xs text-slate-600 italic bg-white p-3 rounded-xl border border-slate-100 w-full mb-4">" {res.ai} "</p>
                                <button className="mt-auto text-sm font-bold text-blue-600 flex items-center gap-1 hover:underline cursor-pointer">
                                    <Download className="size-4" /> Export
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- PRICING SECTION --- */}
            <section className="px-6 lg:px-20 py-20 bg-slate-50/50 border-t border-slate-100 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center tracking-tight text-slate-950 mb-12">Simple, Predictable Pricing</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {pricing.map(plan => (
                            <div key={plan.title} className={`p-8 rounded-3xl bg-white border ${plan.popular ? 'border-blue-500 shadow-md' : 'border-slate-200'} relative flex flex-col`}>
                                {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-bold">POPULAR</span>}
                                <h3 className="text-2xl font-bold text-slate-950 mb-2">{plan.title}</h3>
                                <p className="text-slate-500 text-sm mb-6">{plan.desc}</p>
                                <div className="text-4xl font-black text-slate-950 mb-6">${plan.price}<span className="text-sm font-normal text-slate-500">/mo</span></div>
                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map(f => <li key={f} className="text-sm text-slate-600 flex items-center gap-2">✓ {f}</li>)}
                                </ul>

                                {/* ✅ KAFOLATLANGAN GET STARTED TUGMASI */}
                                <Link
                                    to="/register"
                                    style={{ pointerEvents: 'auto', position: 'relative', zIndex: 9999 }}
                                    className={`w-full py-3 rounded-xl font-bold text-sm text-center cursor-pointer transition-all ${plan.popular ? 'bg-blue-600 text-white shadow-lg shadow-blue-100 hover:bg-blue-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                                >
                                    Get Started
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- FOOTER --- */}
            <footer className="bg-white border-t border-slate-100 text-center py-8 text-sm text-slate-500 relative z-10">
                <p>© 2026 EduScan AI. All rights reserved. Silicon Valley EdTech Startup.</p>
            </footer>
        </div>
    );
};

export default Home;