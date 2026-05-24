import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="relative z-50 bg-white/70 backdrop-blur-md px-6 lg:px-20 py-4 flex items-center justify-between border-b border-slate-100">

            {/* Logotip bosilganda Bosh sahifaga o'tadi */}
            <Link to="/" className="flex items-center gap-2 group relative z-50">
                <BrainCircuit className="text-blue-600 size-8 group-hover:scale-105 transition-transform" />
                <h1 className="text-2xl font-extrabold tracking-tighter text-slate-950">
                    Edu<span className="text-blue-600">Scan</span> AI
                </h1>
            </Link>

            <div className="flex items-center gap-6 text-slate-700 font-medium relative z-50">
                <Link to="/" className="text-slate-600 hover:text-blue-600 transition-colors">
                    Features
                </Link>
                <Link to="/dashboard" className="text-slate-600 hover:text-blue-600 transition-colors">
                    Dashboard Demo
                </Link>

                {/* ✅ SIGN UP TUGMASI - ENDI ANIQ ISHLAYDI */}
                <Link
                    to="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md shadow-blue-200 hover:bg-blue-700 transition-all text-center inline-block relative z-50"
                >
                    Sign up
                </Link>
            </div>

        </nav>
    );
};

export default Navbar;