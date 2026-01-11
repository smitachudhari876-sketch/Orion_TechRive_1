import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    Coffee,
    Users,
    BookOpen,
    Settings,
    HelpCircle,
    ChevronRight,
    Circle
} from 'lucide-react';

export default function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { icon: <LayoutDashboard size={19} />, label: 'Dashboard', path: '/dashboard' },
        { icon: <FileText size={19} />, label: 'Leave System', path: '/leave' },
        { icon: <Coffee size={19} />, label: 'Canteen', path: '/food' },
        { icon: <Users size={19} />, label: 'Teammates', path: '/team' },
        { icon: <BookOpen size={19} />, label: 'Archives', path: '/notes' },
    ];

    const isActive = (path) => location.pathname.startsWith(path);

    return (
        <aside className="w-[280px] h-[calc(100vh-80px)] sticky top-20 bg-white border-r border-slate-100 flex flex-col pt-10 pb-8 px-5 z-40">
            <div className="flex-1 space-y-1.5">
                <p className="px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] mb-6">Master Library</p>
                {menuItems.map((item) => (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className={`
                            w-full flex items-center justify-between px-5 py-3.5 rounded-2xl
                            transition-all duration-400 group relative
                            ${isActive(item.path)
                                ? 'bg-[#2E5AAC08] text-[#2E5AAC] shadow-[0_4px_12px_rgba(46,90,172,0.03)]'
                                : 'text-slate-500 hover:bg-slate-50/80 hover:text-slate-900'}
                        `}
                    >
                        {isActive(item.path) && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#2E5AAC] rounded-r-full animate-fade-in"></div>
                        )}
                        <div className="flex items-center gap-3.5">
                            <div className={`
                                transition-all duration-300
                                ${isActive(item.path) ? 'text-[#2E5AAC] scale-110' : 'text-slate-500 group-hover:text-[#2E5AAC] group-hover:scale-110'}
                            `}>
                                {item.icon}
                            </div>
                            <span className={`text-sm tracking-tight transition-all ${isActive(item.path) ? 'font-black' : 'font-bold'}`}>{item.label}</span>
                        </div>
                        {isActive(item.path) ? (
                            <Circle size={6} className="text-[#2E5AAC] fill-[#2E5AAC] mr-1" />
                        ) : (
                            <ChevronRight size={14} className="text-slate-200 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        )}
                    </button>
                ))}
            </div>

            <div className="pt-8 mt-8 border-t border-slate-50 space-y-1.5">
                <p className="px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] mb-4">Operations</p>
                <button className="w-full flex items-center gap-3.5 px-5 py-3 rounded-2xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all font-bold text-sm group">
                    <Settings size={19} className="text-slate-500 group-hover:rotate-45 transition-transform" />
                    <span>Control Panel</span>
                </button>
                <button className="w-full flex items-center gap-3.5 px-5 py-3 rounded-2xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all font-bold text-sm group">
                    <HelpCircle size={19} className="text-slate-500 group-hover:scale-110 transition-transform" />
                    <span>Support Mesh</span>
                </button>
            </div>

            <div className="mt-10 px-2">
                <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2E5AAC] p-6 rounded-[2rem] text-white relative overflow-hidden group transition-all hover:shadow-2xl hover:shadow-[#2E5AAC20]">
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="relative z-10">
                        <div className="text-[9px] font-black uppercase tracking-widest text-[#4A90E2] mb-1">Academic Cycle 01/26</div>
                        <h4 className="text-[13px] font-black mb-4 leading-tight">University Enterprise Gold Pass</h4>
                        <div className="flex items-center justify-between">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-[#1A1A1A] bg-slate-400"></div>)}
                            </div>
                            <span className="text-[10px] font-black opacity-60">+24 Nodes</span>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
