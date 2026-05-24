import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button', disabled = false }) => {
    const baseStyles = "px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-blue-600 text-white shadow-lg shadow-blue-600/15 hover:bg-blue-700 hover:shadow-blue-600/25 active:scale-98",
        secondary: "bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-slate-100 hover:text-slate-900 active:scale-98",
        glass: "glass-panel text-blue-700 hover:bg-white/80 border border-blue-200/40 shadow-sm active:scale-98"
    };

    return (
        // Button.jsx tarkibidagi eng pastki qism aynan shunday bo'lsin:
        <motion.button
            whileHover={disabled ? {} : { y: -1 }}
            whileTap={disabled ? {} : { scale: 0.98 }}
            type={type}
            disabled={disabled}
            onClick={onClick} // 👈 SHU QATOR BORLIGIGA ISHONCH HOSIL QILING!
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </motion.button>
    );
};

export default Button;