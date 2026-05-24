import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = false }) => {
    return (
        <motion.div
            whileHover={hoverEffect ? { y: -6, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.03)" } : {}}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-card p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Card;