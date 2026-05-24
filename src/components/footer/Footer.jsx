import React from 'react';
import { BrainCircuit } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-100 py-16 px-6 lg:px-20 relative z-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
                <div className="space-y-4 max-w-sm">
                    <div className="flex items-center gap-2">
                        <BrainCircuit className="text-blue-600 size-6" />
                        <span className="text-lg font-black tracking-tight text-slate-900">EduScan AI</span>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Enterprise-grade automated exam and response vector analysis systems for world-class technical institutes and modern classrooms.
                    </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 text-sm text-slate-600">
                    <div>
                        <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
                        <ul className="space-y-2.5">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">OCR Engine</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Analytics System</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Enterprise Security</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
                        <ul className="space-y-2.5">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Charter</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">FERPA Compliance</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
                <p>© 2026 EduScan AI Inc. Built for hyper-speed digital grading infrastructure.</p>
                <p>Silicon Valley EdTech Framework.</p>
            </div>
        </footer>
    );
};

export default Footer;