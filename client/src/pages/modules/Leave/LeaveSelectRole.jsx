import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ShieldCheck, Lock, GraduationCap, ChevronRight, Sparkles, Fingerprint } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Navbar from '../../../components/layout/Navbar';

export default function LeaveSelectRole() {
    const navigate = useNavigate();

    const roles = [
        {
            title: 'Student Node',
            desc: 'Initialize absence protocols and track registry status.',
            icon: <User size={44} />,
            path: '/leave/student',
            color: 'from-[#2E5AAC] to-[#4A90E2]',
            tag: 'Registry'
        },
        {
            title: 'Authority Desk',
            desc: 'Govern pending requests and synthesize institution risk.',
            icon: <ShieldCheck size={44} />,
            path: '/leave/authority',
            color: 'from-[#1A1A1A] to-[#2E5AAC]',
            tag: 'Governance'
        },
        {
            title: 'Gate Sentinel',
            desc: 'Verify digital transit passes at physical node entry.',
            icon: <Lock size={44} />,
            path: '/leave/security',
            color: 'from-slate-800 to-slate-900',
            tag: 'Security'
        }
    ];

    return (
        <div className="min-h-screen bg-[#F5F7FA]">
            <Navbar />
            <main className="max-w-7xl mx-auto px-12 py-32 flex flex-col items-center">
                <header className="text-center mb-24 animate-fade-in">
                    <div className="inline-flex items-center gap-3 px-6 py-2 bg-[#2E5AAC08] rounded-full text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.4em] mb-10 border border-[#2E5AAC10]">
                        <Fingerprint size={14} /> Identity Verification Required
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-6">Leave System MESH</h1>
                    <p className="text-2xl text-slate-500 font-bold max-w-2xl mx-auto tracking-tight leading-relaxed">Select your operational node to access the digital absence framework.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-full animate-slide-up">
                    {roles.map((role, idx) => (
                        <Card
                            key={idx}
                            onClick={() => navigate(role.path)}
                            className="group p-0 border-none shadow-2xl hover:shadow-[0_60px_100px_rgba(46,90,172,0.15)] bg-white !rounded-[4rem] transition-all duration-700 overflow-hidden h-[540px] flex flex-col"
                            style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                            <div className={`h-64 bg-gradient-to-br ${role.color} relative p-12 flex flex-col justify-between overflow-hidden`}>
                                <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-1000"></div>
                                <div className="relative z-10 flex justify-between items-start">
                                    <div className="w-20 h-20 bg-white/10 backdrop-blur-3xl rounded-[2rem] border border-white/20 flex items-center justify-center text-white shadow-2xl">
                                        {role.icon}
                                    </div>
                                    <span className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em] border border-white/10 px-4 py-2 rounded-full">{role.tag}</span>
                                </div>
                                <div className="relative z-10">
                                    <div className="text-[10px] font-black text-white/40 uppercase tracking-[0.5em] mb-2 font-mono">NODE IDENTIFIER: {idx + 1}</div>
                                    <h3 className="text-4xl font-black text-white tracking-tighter leading-none">{role.title}</h3>
                                </div>
                            </div>

                            <div className="p-12 flex-1 flex flex-col justify-between items-start">
                                <p className="text-xl text-slate-500 font-medium leading-relaxed mb-10 group-hover:text-slate-600 transition-colors">{role.desc}</p>
                                <div className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.5em] text-[#2E5AAC] group-hover:gap-6 transition-all mt-auto pt-6 border-t border-slate-50 w-full">
                                    Authenticate Node <ChevronRight size={20} />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="mt-32 pt-16 border-t border-slate-100 w-full text-center opacity-30">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.8em]">SECURED BY ORION INSTITUTIONAL OS // DIV-04</p>
                </div>
            </main>
        </div>
    );
}
