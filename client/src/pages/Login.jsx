import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Lock, Mail, Loader2, AlertCircle, Sparkles, ShieldCheck, GraduationCap, ArrowRight } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (!import.meta.env.VITE_FIREBASE_API_KEY) {
                await new Promise(r => setTimeout(r, 1000));
                localStorage.setItem('user_role', email.includes('admin') ? 'Authority' : 'Student');
                navigate('/dashboard');
                return;
            }

            await signInWithEmailAndPassword(auth, email, password);
            const role = email.includes('admin') || email.includes('auth') ? 'Authority' :
                email.includes('sec') ? 'Security' : 'Student';
            localStorage.setItem('user_role', role);
            navigate('/dashboard');
        } catch (err) {
            setError('Neural validation failed. Verify your access credentials.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Architectural Background */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] bg-gradient-to-br from-[#2E5AAC05] to-transparent rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-5%] right-[-5%] w-[50vw] h-[50vw] bg-gradient-to-tr from-[#4A90E205] to-transparent rounded-full blur-[100px]"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid.png')] opacity-[0.03]"></div>
            </div>

            <div className="bg-white/80 backdrop-blur-3xl w-full max-w-xl p-12 md:p-16 rounded-[4rem] shadow-[0_60px_120px_rgba(46,90,172,0.1)] border border-white relative z-10 transition-all group overflow-hidden animate-scale-in">
                {/* Visual Status Indicator */}
                <div className="absolute top-0 left-0 w-full h-[6px] bg-[#2E5AAC]/5">
                    <div className="h-full bg-gradient-to-r from-[#2E5AAC] to-[#4A90E2] transition-all duration-1000 origin-left" style={{ width: loading ? '100%' : '0%' }}></div>
                </div>

                <div className="flex flex-col items-center mb-16 text-center">
                    <div className="relative mb-10 group-hover:scale-105 transition-transform duration-700">
                        <div className="w-24 h-24 bg-[#2E5AAC] rounded-[2.5rem] flex items-center justify-center text-white font-black text-4xl shadow-2xl shadow-[#2E5AAC30] relative z-10">
                            <GraduationCap size={52} />
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-11 h-11 bg-white rounded-2xl shadow-xl flex items-center justify-center text-[#2E5AAC] border-4 border-[#F5F7FA]">
                            <ShieldCheck size={22} />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-5xl font-black text-[#1A1A1A] tracking-tighter mb-4 leading-none">Portal Access</h2>
                        <div className="flex items-center gap-3 justify-center">
                            <span className="text-[10px] font-black text-[#2E5AAC] uppercase tracking-[0.4em]">Integrated OS</span>
                            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Node Cluster</span>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-6 rounded-[2.5rem] mb-12 flex items-center gap-5 text-sm font-bold border border-red-100 animate-slide-up">
                        <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                            <AlertCircle size={22} className="text-red-500" />
                        </div>
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-10">
                    <Input
                        label="Identity URL"
                        type="email"
                        placeholder="identity@university.edu"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="!rounded-[2.2rem] !py-5.5 hover:bg-white"
                    />

                    <div className="space-y-2.5">
                        <div className="flex justify-between items-center px-1">
                            <label className="text-[11px] font-black text-slate-600 uppercase tracking-widest">Access Key</label>
                            <button type="button" className="text-[11px] font-black text-[#2E5AAC] uppercase tracking-widest hover:underline opacity-60 hover:opacity-100 transition-opacity">Request Refresh</button>
                        </div>
                        <div className="relative group/pass">
                            <input
                                type="password"
                                placeholder="••••••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-8 py-5.5 bg-slate-50 border-2 border-transparent rounded-[2.2rem] text-slate-900 placeholder:text-slate-200 font-bold outline-none focus:bg-white focus:border-[#2E5AAC] transition-all"
                            />
                            <Lock className="absolute right-8 top-1/2 -translate-y-1/2 text-slate-200 group-focus-within/pass:text-[#2E5AAC] transition-colors" size={20} />
                        </div>
                    </div>

                    <div className="pt-6">
                        <Button
                            type="submit"
                            className="w-full !py-6 !rounded-full text-xl shadow-2xl shadow-[#2E5AAC20] group/btn overflow-hidden"
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="animate-spin" /> : (
                                <span className="flex items-center gap-4">Initialize Session <ArrowRight size={22} className="group-hover/btn:translate-x-2 transition-transform" /></span>
                            )}
                        </Button>
                    </div>
                </form>

                <div className="mt-16 pt-12 border-t border-slate-50 text-center">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.6em] mb-6">Security Handshake Enabled</p>
                    <div className="flex justify-center gap-6 items-center flex-wrap">
                        {['Registry', 'Governance', 'MESH'].map((role) => (
                            <span key={role} className="text-[10px] font-black text-slate-200 uppercase tracking-[0.2em] hover:text-[#2E5AAC] transition-colors duration-500 cursor-default">{role}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
