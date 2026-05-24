import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className="px-6 lg:px-20 py-24 text-center max-w-5xl mx-auto space-y-8 relative z-30">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl lg:text-7xl font-black tracking-tight text-slate-950"
            >
                AI Powered <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-purple-500 bg-clip-text text-transparent">Automatic</span> Test Checking Platform
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl text-slate-600 max-w-2xl mx-auto"
            >
                Upload test sheets, scan answers, and analyze results automatically in seconds using advanced AI and OCR.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex gap-4 justify-center relative z-40"
            >
                {/* ✅ START SCANNING TUGMASI */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/scanner');
                    }}
                    className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-blue-200 hover:scale-105 transition-all cursor-pointer relative z-50"
                >
                    Start Scanning
                </button>

                <button
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/dashboard');
                    }}
                    className="bg-slate-50 text-slate-700 px-8 py-4 rounded-2xl text-lg font-semibold border border-slate-200 hover:scale-105 transition-all cursor-pointer relative z-50"
                >
                    Watch Demo
                </button>
            </motion.div>
        </section>
    );
};

export default Hero;