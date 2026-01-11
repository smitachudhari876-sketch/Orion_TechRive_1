import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../firebase';
import { LogOut, Bell, Search, GraduationCap, Grid, CircleCheck, Clock, FileText } from 'lucide-react';

export default function Navbar() {
    const navigate = useNavigate();
    const user = auth.currentUser;
    const [showNotifications, setShowNotifications] = useState(false);
    const notificationRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [notificationRef]);

    const handleLogout = () => {
        auth.signOut();
        localStorage.clear();
        navigate('/login');
    };

    return (
        <nav className="h-20 bg-white/70 backdrop-blur-2xl sticky top-0 z-50 px-10 flex items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate('/dashboard')}>
                    <div className="w-11 h-11 bg-[#2E5AAC] rounded-[1rem] flex items-center justify-center text-white shadow-xl shadow-[#2E5AAC20] transition-transform group-hover:rotate-6">
                        <GraduationCap size={26} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-[#1A1A1A] tracking-tighter leading-none">E-SIGN<span className="text-[#2E5AAC]">+.</span></h1>
                        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mt-1">Institutional Node</p>
                    </div>
                </div>

                <div className="hidden lg:flex items-center h-8 w-[1px] bg-slate-100 mx-6"></div>

                <div className="hidden lg:flex items-center gap-2 text-[11px] font-black text-slate-600 uppercase tracking-widest">
                    <Grid size={14} className="text-[#2E5AAC]" /> System Root
                </div>
            </div>

            <div className="hidden md:flex items-center bg-slate-50 px-5 py-2.5 rounded-full border border-slate-100 group focus-within:bg-white focus-within:border-[#2E5AAC40] focus-within:shadow-xl focus-within:shadow-[#2E5AAC05] transition-all">
                <Search className="text-slate-500 group-focus-within:text-[#2E5AAC] transition-colors" size={18} />
                <input
                    type="text"
                    placeholder="Search records, modules..."
                    className="bg-transparent border-none px-4 text-sm font-bold text-slate-800 outline-none w-64 placeholder:text-slate-500"
                />
                <div className="px-2 py-1 bg-white rounded-md text-[9px] font-black text-slate-400 border border-slate-100 group-focus-within:opacity-0 transition-opacity">
                    COMMAND + K
                </div>
            </div>

            <div className="flex items-center gap-4 relative" ref={notificationRef}>
                <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all relative ${showNotifications ? 'bg-[#2E5AAC] text-white shadow-lg shadow-[#2E5AAC20]' : 'text-slate-400 hover:bg-slate-50 hover:text-[#2E5AAC]'}`}
                >
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                {showNotifications && (
                    <div className="absolute top-14 right-0 w-80 bg-white rounded-3xl shadow-[0_20px_50px_rgba(46,90,172,0.15)] border border-slate-100 overflow-hidden animate-scale-in z-50">
                        <div className="p-6 border-b border-slate-50">
                            <h3 className="text-sm font-black text-[#1A1A1A] uppercase tracking-widest">Protocol Notifications</h3>
                        </div>
                        <div className="max-h-[400px] overflow-y-auto">
                            {[
                                { title: 'Leave Approved', desc: 'Your absence protocol has been validated.', icon: <CircleCheck size={18} />, color: 'text-green-500', bg: 'bg-green-50' },
                                { title: 'Order Ready', desc: 'Smart Canteen: Your order is ready for pickup.', icon: <Clock size={18} />, color: 'text-blue-500', bg: 'bg-blue-50' },
                                { title: 'Document Summarized', desc: 'AI Archive: Neural digest generated for "Lecture 04".', icon: <FileText size={18} />, color: 'text-purple-500', bg: 'bg-purple-50' }
                            ].map((n, i) => (
                                <div key={i} className="p-5 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0">
                                    <div className="flex gap-4">
                                        <div className={`w-10 h-10 ${n.bg} ${n.color} rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse`}>
                                            {n.icon}
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-slate-800 mb-1">{n.title}</p>
                                            <p className="text-[10px] font-bold text-slate-500 leading-relaxed uppercase tracking-tight">{n.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-[#2E5AAC] transition-colors bg-slate-50/50">
                            Clear Registry logs
                        </button>
                    </div>
                )}

                <div className="flex items-center gap-3 bg-slate-50/50 p-1.5 pr-4 rounded-2xl border border-slate-100 ml-2">
                    <div className="w-9 h-9 rounded-xl bg-[#2E5AAC10] flex items-center justify-center text-[#2E5AAC] text-xs font-black shadow-inner">
                        {user?.email?.[0].toUpperCase() || 'S'}
                    </div>
                    <div className="hidden lg:block">
                        <p className="text-xs font-black text-slate-800 leading-none">{user?.email?.split('@')[0] || 'Guest'}</p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{localStorage.getItem('user_role') || 'Authorized'}</p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="w-10 h-10 border border-red-50 text-red-400 rounded-xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all hover:shadow-lg hover:shadow-red-200"
                >
                    <LogOut size={18} />
                </button>
            </div>
        </nav>
    );
}
