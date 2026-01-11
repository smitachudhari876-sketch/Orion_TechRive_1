import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, GraduationCap, ShieldCheck, Zap, Globe, Sparkles, Orbit } from 'lucide-react';
import Button from '../components/ui/Button';

export default function GetStarted() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 relative overflow-hidden font-sans">
            {/* Minimalist Grid Pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid.png')]"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white via-transparent to-white"></div>
            </div>

            {/* Ambient Globs */}
            <div className="absolute top-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-[#2E5AAC05] rounded-full blur-[140px] animate-pulse"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-[#4A90E205] rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

            <main className="z-10 max-w-6xl w-full text-center flex flex-col items-center pt-20">
                <div className="mb-16 animate-fade-in">
                    <div className="relative inline-block group">
                        <div className="w-36 h-36 bg-white rounded-[3.5rem] shadow-[0_40px_100px_rgba(46,90,172,0.1)] flex items-center justify-center relative z-10 border border-slate-50 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-105">
                            <GraduationCap size={72} className="text-[#2E5AAC]" />
                        </div>
                        <div className="absolute -top-6 -right-6 w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center text-[#2E5AAC] animate-bounce ring-8 ring-white">
                            <Sparkles size={28} />
                        </div>
                    </div>
                </div>

                <div className="space-y-10 mb-20 animate-slide-up">
                    <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-[#2E5AAC]/5 rounded-full text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.5em] mb-4 border border-[#2E5AAC10] shadow-sm">
                        <Orbit size={16} className="animate-spin-slow" /> Next-Gen Academic OS
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black text-[#1A1A1A] tracking-tighter leading-[0.8] mb-6">
                        E-SIGN<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E5AAC] to-[#4A90E2]">+.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-500 font-bold max-w-3xl mx-auto leading-[1.1] tracking-tight">
                        The definitive <span className="text-[#2E5AAC]">Institutional Platform</span> for
                        high-performance campus management.
                    </p>
                </div>

                <div className="flex flex-col items-center gap-14 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <Button
                        onClick={() => navigate('/login')}
                        className="group py-8 px-20 text-3xl !rounded-full shadow-[0_30px_60px_rgba(46,90,172,0.2)] hover:scale-105 transition-all w-full md:w-auto"
                    >
                        Enter Enterprise
                        <ArrowRight size={32} className="group-hover:translate-x-3 transition-transform duration-500" />
                    </Button>

                    <div className="flex flex-col items-center gap-6">
                        <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.6em] flex items-center gap-4">
                            Authorized Network Node • Release 2026.1
                        </p>
                        <div className="h-[1px] w-48 bg-slate-200"></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-32 w-full animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    {[
                        { icon: <Zap size={22} />, label: 'Neural Sync', desc: 'Real-time IO' },
                        { icon: <ShieldCheck size={22} />, label: 'Quantom Auth', desc: 'AES-512' },
                        { icon: <Globe size={22} />, label: 'Edge Mesh', desc: 'Global Node' },
                        { icon: <Sparkles size={22} />, label: 'Gemini Core', desc: 'AI Synthesis' },
                    ].map((feat, i) => (
                        <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 text-left hover:border-[#2E5AAC20] transition-all hover:shadow-2xl hover:shadow-[#2E5AAC05] group">
                            <div className="text-slate-600 mb-8 group-hover:text-[#2E5AAC] transition-colors">{feat.icon}</div>
                            <div className="text-[11px] font-black text-slate-800 uppercase tracking-widest mb-1.5">{feat.label}</div>
                            <div className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">{feat.desc}</div>
                        </div>
                    ))}
                </div>
            </main>

            <footer className="w-full mt-32 mb-12 flex justify-between items-center px-12 z-10 opacity-30">
                <div className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">
                    ORION ENTERPRISE SENSORY SYSTEMS // DIV-04
                </div>
                <div className="flex gap-10 invisible md:visible">
                    {['INDEX', 'PROTOCOL', 'MESH'].map(item => (
                        <button key={item} className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-400 hover:text-[#2E5AAC] transition-colors">{item}</button>
                    ))}
                </div>
            </footer>
        </div>
    );
}
