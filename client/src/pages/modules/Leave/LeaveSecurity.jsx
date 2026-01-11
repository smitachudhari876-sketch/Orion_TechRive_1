import React, { useState } from 'react';
import Sidebar from '../../../components/layout/Sidebar';
import Navbar from '../../../components/layout/Navbar';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import { Shield, Search, CheckCircle, XCircle, Loader2, Fingerprint, Scan, ShieldCheck, ShieldAlert, QrCode, ChevronRight, Hash, Activity } from 'lucide-react';

export default function LeaveSecurity() {
    const [scanId, setScanId] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const [hash, setHash] = useState('');

    const scanMessage = isScanning ? "Scanning Matrix..." : status ? (status.valid ? "Handshake Verified" : "Access Denied") : "System Ready";

    const handleScan = () => {
        setIsScanning(true);
        setStatus(null);
        setTimeout(() => {
            setIsScanning(false);
            setStatus({ valid: true, message: 'Registry Handshake Successful', studentName: 'Julian Sterling', type: 'Personal' });
        }, 2000);
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            const res = await fetch(`${BASE}/api/leaves/verify/${scanId}`);
            setStatus(await res.json());
        } catch (e) {
            setStatus({ valid: false, message: 'Registry Node Offline' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5F7FA]">
            <Navbar />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-8 md:p-16 overflow-y-auto max-h-[calc(100vh-80px)]">
                    <header className="mb-16 md:mb-20 animate-fade-in flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div>
                            <div className="flex items-center gap-3 text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.5em] mb-5 bg-[#2E5AAC08] px-6 py-2.5 rounded-full w-fit border border-[#2E5AAC10]">
                                <Shield size={14} /> Gate Sentinel Node
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-4">Registry Scanner</h1>
                            <p className="text-slate-600 font-bold text-lg">Physical transit verification and biometric pass validation.</p>
                        </div>

                        <div className="hidden lg:flex items-center gap-10">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Sensor Status</span>
                                <div className="flex items-center gap-2.5">
                                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                                    <span className="text-sm font-black text-slate-800 italic">Ready for Scan</span>
                                </div>
                            </div>
                            <div className="w-16 h-16 bg-white rounded-[1.8rem] flex items-center justify-center text-[#2E5AAC] shadow-xl border border-slate-50">
                                <Scan size={32} />
                            </div>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
                        {/* Scanner Component */}
                        <div className="lg:col-span-5 order-2 lg:order-1">
                            <Card className="p-10 md:p-16 border-none shadow-[0_40px_100px_rgba(46,90,172,0.12)] bg-[#1A1A1A] text-white animate-scale-in !rounded-[4rem] md:rounded-[5rem] relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/grid.png')] opacity-[0.05] pointer-events-none"></div>
                                <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-[#2E5AAC] rounded-full blur-[120px] opacity-20 group-hover:scale-110 transition-transform duration-[2s]"></div>

                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="w-full aspect-square md:w-72 md:h-72 bg-white/5 backdrop-blur-3xl rounded-[3rem] md:rounded-[4rem] border-2 border-white/10 flex flex-col items-center justify-center mb-12 md:mb-16 relative overflow-hidden group cursor-pointer shadow-2xl">
                                        <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-[#4A90E2] to-transparent animate-scan z-10 shadow-[0_0_15px_#4A90E2]"></div>
                                        <Fingerprint size={120} className="text-white/40 group-hover:text-[#4A90E2] transition-colors duration-700 mb-6 drop-shadow-[0_0_20px_rgba(74,144,226,0.3)]" />
                                        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Neural Sensor Active</div>
                                    </div>

                                    <form onSubmit={handleVerify} className="w-full space-y-8 md:space-y-10">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.6em] ml-1">Transit Node ID</label>
                                            <input
                                                type="text"
                                                placeholder="Enter Pass Hash..."
                                                className="w-full px-8 md:px-10 py-6 md:py-7 bg-white/5 border-2 border-white/10 rounded-[2rem] md:rounded-[2.5rem] text-white placeholder:text-white/10 font-black text-lg md:text-xl tracking-widest outline-none focus:bg-white/10 focus:border-[#4A90E2]/50 transition-all text-center uppercase"
                                                value={scanId}
                                                onChange={(e) => setScanId(e.target.value)}
                                                required
                                            />
                                        </div>

                                        <Button type="submit" className="w-full !py-7 md:!py-8 !rounded-full bg-gradient-to-br from-[#2E5AAC] to-[#4A90E2] shadow-2xl shadow-[#2E5AAC30] text-lg md:text-xl group" disabled={loading}>
                                            {loading ? <Loader2 className="animate-spin mx-auto" /> : <span className="flex items-center justify-center gap-6">Verify Digital Transit <ChevronRight size={28} className="group-hover:translate-x-3 transition-transform" /></span>}
                                        </Button>
                                    </form>
                                </div>
                            </Card>
                        </div>

                        {/* Status Result */}
                        <div className="lg:col-span-7 order-1 lg:order-2">
                            {status || isScanning ? (
                                <Card className={`p-10 md:p-16 border-none shadow-3xl animate-scale-in !rounded-[4rem] md:rounded-[5rem] relative overflow-hidden h-full flex flex-col justify-center ${status && status.valid ? 'bg-white' : 'bg-red-50/30'}`}>
                                    <div className="absolute top-[-10%] right-[-10%] w-96 h-96 rounded-full blur-[140px] opacity-10 pointer-events-none" style={{ backgroundColor: status && status.valid ? '#2E5AAC' : '#ef4444' }}></div>

                                    <div className="relative z-10 flex flex-col items-center text-center">
                                        <div className="relative group cursor-pointer mb-10 md:mb-12" onClick={handleScan}>
                                            <div className={`w-64 h-64 md:w-80 md:h-80 rounded-[4.5rem] flex items-center justify-center transition-all duration-700 relative overflow-hidden ${isScanning ? 'bg-[#2E5AAC] scale-95 shadow-[0_0_80px_#2E5AAC40]' : status ? (status.valid ? 'bg-green-500 scale-105 shadow-[0_0_80px_#22c55e40]' : 'bg-red-500 scale-105 shadow-[0_0_80px_#ef444440]') : 'bg-white shadow-2xl shadow-[#2E5AAC10] hover:scale-105 border border-slate-50'}`}>
                                                {isScanning ? (
                                                    <div className="relative flex items-center justify-center">
                                                        <Loader2 size={80} className="text-white animate-spin" />
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <Activity size={32} className="text-white/40 animate-pulse" />
                                                        </div>
                                                    </div>
                                                ) : status ? (
                                                    <div className="flex flex-col items-center gap-4 text-white">
                                                        {status.valid ? <ShieldCheck size={80} /> : <ShieldAlert size={80} />}
                                                        <span className="text-xs font-black uppercase tracking-widest">{status.valid ? 'Verified' : 'Denied'}</span>
                                                    </div>
                                                ) : (
                                                    <div className="flex flex-col items-center gap-6">
                                                        <QrCode size={96} className="text-[#2E5AAC]" />
                                                        <span className="text-[10px] font-black text-[#2E5AAC] uppercase tracking-[0.4em] animate-pulse">Initial Handshake</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mb-10 md:mb-16">
                                            <div className="text-[11px] font-black text-slate-500 uppercase tracking-[0.8em] mb-4">Verification Result</div>
                                            <h2 className={`text-4xl md:text-5xl font-black tracking-tighter leading-none mb-6 ${status && status.valid ? 'text-slate-800' : 'text-red-600'}`}>
                                                {scanMessage}
                                            </h2>
                                            <p className="text-lg md:text-xl text-slate-600 font-bold max-w-sm mx-auto leading-relaxed uppercase tracking-tight">
                                                {status ? status.message : 'Awaiting scan initiation...'}
                                            </p>
                                        </div>

                                        {status && status.valid && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 w-full max-w-xl text-left">
                                                <div className="bg-slate-50 p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100/50">
                                                    <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Protocol Origin</div>
                                                    <div className="font-black text-slate-800 text-base md:text-lg uppercase">{status.studentName}</div>
                                                </div>
                                                <div className="bg-slate-50 p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100/50">
                                                    <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Transit Type</div>
                                                    <div className="font-black text-[#2E5AAC] text-base md:text-lg uppercase italic">{status.type}</div>
                                                </div>
                                            </div>
                                        )}

                                        <button onClick={() => setStatus(null)} className="mt-12 md:mt-20 py-5 px-14 text-[10px] font-black uppercase tracking-[0.6em] text-slate-500 hover:text-[#2E5AAC] transition-colors border-t border-slate-50 w-full flex items-center justify-center gap-3">
                                            <Activity size={18} /> Reset Scanner Array
                                        </button>
                                    </div>
                                </Card>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center p-20 md:p-32 text-center border-4 border-dashed border-slate-100/50 rounded-[4rem] md:rounded-[5rem] animate-fade-in group">
                                    <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-1000 mb-10 md:mb-12">
                                        <Hash size={72} className="text-slate-100 group-hover:text-[#2E5AAC05] transition-colors" />
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-black text-slate-200 uppercase tracking-[0.5em] mb-6 leading-none">Scanning Cluster Idle</h3>
                                    <p className="text-slate-600 font-bold max-w-sm mx-auto leading-relaxed uppercase tracking-tighter text-sm">Enter the registry hash or initialize biometric protocol for physical node verification.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>

            <style>{`
                @keyframes scan {
                    0% { top: 0; }
                    100% { top: 100%; }
                }
                .animate-scan {
                    animation: scan 3s linear infinite;
                }
            `}</style>
        </div>
    );
}
