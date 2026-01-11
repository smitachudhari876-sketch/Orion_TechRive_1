import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import Card from '../components/ui/Card';
import { FileText, Coffee, Users, BookOpen, LayoutDashboard, ChevronRight, Sparkles, Zap, GraduationCap } from 'lucide-react';

export default function Dashboard() {
    const navigate = useNavigate();
    const role = localStorage.getItem('user_role') || 'Student';

    const modules = [
        {
            title: 'Digital Leave',
            desc: 'Formalized absence protocols with institutional validation.',
            icon: <FileText size={32} />,
            path: '/leave',
            bg: 'bg-blue-50',
            tag: 'Registry'
        },
        {
            title: 'Smart Canteen',
            desc: 'Real-time gastronomy management and prep tracking.',
            icon: <Coffee size={32} />,
            path: '/food',
            bg: 'bg-orange-50',
            tag: 'Operations'
        },
        {
            title: 'Teammates',
            desc: 'Neural skill-matching for high-performance projects.',
            icon: <Users size={32} />,
            path: '/team',
            bg: 'bg-purple-50',
            tag: 'Collaboration'
        },
        {
            title: 'Archives',
            desc: 'AI-synthesized knowledge vault and transcripts.',
            icon: <BookOpen size={32} />,
            path: '/notes',
            bg: 'bg-emerald-50',
            tag: 'Knowledge'
        }
    ];

    return (
        <div className="min-h-screen bg-[#F5F7FA] font-sans">
            <Navbar />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-12 md:p-16 overflow-y-auto max-h-[calc(100vh-80px)]">
                    <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10 animate-fade-in">
                        <div>
                            <div className="flex items-center gap-3 text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.5em] mb-5 bg-[#2E5AAC08] px-6 py-2.5 rounded-full w-fit border border-[#2E5AAC10]">
                                <LayoutDashboard size={14} /> Master Node Dashboard
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-4">Command Center</h1>
                            <p className="text-slate-600 font-bold text-lg">Member: <span className="text-[#2E5AAC] uppercase tracking-widest text-base">{role} Authorized</span></p>
                        </div>

                        <Card className="flex items-center gap-10 px-12 py-8 border-none shadow-2xl bg-white shadow-[#2E5AAC05] !rounded-[3rem]">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Node Health</span>
                                <div className="flex items-center gap-2.5">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_12px_#22c55e40]"></div>
                                    <span className="font-black text-slate-800 text-sm italic">Synchronized</span>
                                </div>
                            </div>
                            <div className="h-10 w-[1px] bg-slate-50"></div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">AI Engine</span>
                                <div className="flex items-center gap-2.5">
                                    <Zap size={16} className="text-yellow-500 fill-yellow-500" />
                                    <span className="font-black text-slate-800 text-sm">Active</span>
                                </div>
                            </div>
                        </Card>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12">
                        {modules.map((mod, idx) => (
                            <Card
                                key={idx}
                                onClick={() => navigate(mod.path)}
                                className="group p-12 border-none transition-all duration-700 animate-slide-up bg-white hover:-translate-y-2 !rounded-[3.5rem] relative overflow-hidden"
                                style={{ animationDelay: `${idx * 0.1}s` }}
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2E5AAC05] to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-700"></div>

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex justify-between items-start mb-12">
                                        <div className={`w-20 h-20 ${mod.bg} rounded-[2rem] flex items-center justify-center text-[#2E5AAC] shadow-inner group-hover:bg-[#2E5AAC] group-hover:text-white group-hover:scale-105 transition-all duration-500 relative`}>
                                            {mod.icon}
                                        </div>
                                        <span className="text-[9px] font-black text-slate-500 bg-slate-50 px-3.5 py-1.5 rounded-full uppercase tracking-widest border border-slate-100">{mod.tag}</span>
                                    </div>

                                    <h3 className="font-black text-3xl text-[#1A1A1A] mb-4 tracking-tighter group-hover:text-[#2E5AAC] transition-colors">{mod.title}</h3>
                                    <p className="text-sm font-medium text-slate-600 leading-relaxed mb-12 flex-1 line-clamp-2">{mod.desc}</p>

                                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-[#2E5AAC] group-hover:gap-5 transition-all">
                                        Initialize Protocol <ChevronRight size={16} />
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-24 grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <Card className="lg:col-span-2 p-16 bg-gradient-to-br from-[#1A1A1A] to-[#2E5AAC] text-white border-none shadow-3xl !rounded-[4rem] relative overflow-hidden group">
                            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] group-hover:scale-110 transition-transform duration-1000"></div>

                            <div className="relative z-10 flex flex-col md:flex-row justify-between gap-16">
                                <div className="max-w-md">
                                    <div className="flex items-center gap-3 text-[#4A90E2] font-black text-[10px] uppercase tracking-[0.5em] mb-10">
                                        <Sparkles size={16} /> Neural Analytics Engine
                                    </div>
                                    <h2 className="text-5xl font-black mb-6 tracking-tighter leading-none">Consolidated Institutional Insights</h2>
                                    <p className="text-white/50 font-bold text-lg leading-relaxed mb-10">Access your synchronized academic timeline, matching history, and biometric gate-pass logs.</p>
                                    <button className="bg-white text-[#1A1A1A] px-12 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-[#4A90E2] hover:text-white transition-all shadow-2xl hover:scale-105">View Report Suite</button>
                                </div>
                                <div className="flex-1 flex items-center justify-center">
                                    <div className="w-64 h-64 bg-white/5 backdrop-blur-3xl rounded-[4rem] border border-white/10 flex items-center justify-center p-10 rotate-3 group-hover:rotate-0 transition-transform duration-700">
                                        <GraduationCap size={160} className="text-white/10" />
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <Card className="p-16 border-none shadow-2xl bg-white !rounded-[4rem] flex flex-col">
                            <div className="flex-1">
                                <h4 className="text-[10px] font-black text-[#2E5AAC] uppercase tracking-[0.4em] mb-10">Network Feed</h4>
                                <div className="space-y-10">
                                    {[
                                        { user: 'S. Reynolds', action: 'Registry Entry', time: '12m' },
                                        { user: 'Node #402', action: 'Gastronomy Sync', time: '26m' },
                                        { user: 'A. Vance', action: 'Archive Modified', time: '1h' }
                                    ].map((log, i) => (
                                        <div key={i} className="flex items-center justify-between group cursor-default">
                                            <div className="flex items-center gap-5">
                                                <div className="w-1.5 h-1.5 bg-slate-100 rounded-full group-hover:bg-[#2E5AAC] group-hover:scale-150 transition-all"></div>
                                                <div>
                                                    <p className="text-base font-black text-slate-800 leading-none mb-1.5">{log.user}</p>
                                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{log.action}</p>
                                                </div>
                                            </div>
                                            <span className="text-[10px] font-black text-slate-200 uppercase">{log.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <button className="w-full py-5 text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 hover:text-[#2E5AAC] transition-all border-t border-slate-50 mt-16">Full Activity Ledger</button>
                        </Card>
                    </div>
                </main>
            </div>
        </div>
    );
}
