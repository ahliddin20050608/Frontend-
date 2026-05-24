import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BrainCircuit, LayoutDashboard, ScanLine, Users, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/scanner', label: 'AI Scanner', icon: ScanLine },
        { path: '/students', label: 'Students', icon: Users },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-slate-400 p-6 flex flex-col justify-between hidden md:flex shrink-0 min-h-screen">
            <div className="space-y-8">
                {/* Logo */}
                <div className="flex items-center gap-2 text-white">
                    <BrainCircuit className="text-blue-500 size-8" />
                    <span className="text-xl font-black tracking-tighter">EduScan AI</span>
                </div>

                {/* Menyu */}
                <nav className="space-y-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive ? 'text-white bg-blue-600 shadow-md shadow-blue-950/50' : 'hover:bg-slate-800 hover:text-white'}`}
                            >
                                <Icon className="size-5" /> {item.label}
                            </Link>
                        );
                    })}
                    <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 hover:text-white rounded-xl font-medium transition-all">
                        <Settings className="size-5" /> Settings
                    </a>
                </nav>
            </div>

            {/* Chiqish */}
            <button
                onClick={() => navigate('/')}
                className="flex items-center gap-3 px-4 py-3 hover:bg-rose-950/40 hover:text-rose-400 rounded-xl font-medium transition-all text-left cursor-pointer"
            >
                <LogOut className="size-5" /> Log Out
            </button>
        </aside>
    );
};

export default Sidebar;