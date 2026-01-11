import React, { useState, useEffect } from 'react';
import Sidebar from '../../../components/layout/Sidebar';
import Navbar from '../../../components/layout/Navbar';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import { ShieldCheck, Check, X, Bell, Loader2, FileText, Sparkles, ChevronRight, UserCircle, Scan, Hash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LeaveAuthority() {
    const navigate = useNavigate();
    const [status, setStatus] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const [hash, setHash] = useState('');

    const scanMessage = isScanning ? "Scanning Matrix..." : status ? (status.valid ? "Handshake Verified" : "Access Denied") : "System Ready";
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('approve'); // 'apply' or 'approve'
    const [rejecting, setRejecting] = useState(null); // ID of request being rejected
    const [rejectReason, setRejectReason] = useState('');
    const [formData, setFormData] = useState({ reason: '', startDate: '', endDate: '', destination: '', studentName: 'Julian Sterling' });

    const fetchRequests = async () => {
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            const res = await fetch(`${BASE}/api/leaves`);
            const data = await res.json();
            setRequests(data.filter(r => r.status === 'Pending').reverse());
        } catch (e) { }
    };

    useEffect(() => { fetchRequests(); }, []);

    const handleAction = async (id, status, reason = '') => {
        setLoading(id);
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            await fetch(`${BASE}/api/leaves/${id}/status`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status, comment: reason })
            });
            setRejecting(null);
            setRejectReason('');
            fetchRequests();
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            await fetch(`${BASE}/api/leaves`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    studentName: formData.studentName,
                    authority: "Department Head",
                    reason: formData.reason,
                    fromDate: formData.startDate,
                    toDate: formData.endDate,
                    destination: formData.destination,
                    type: "Personal"
                })
            });
            setFormData({ reason: '', startDate: '', endDate: '', destination: '', studentName: 'Julian Sterling' });
            alert("Leave application transmitted successfully.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5F7FA]">
            <Navbar />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-12 md:p-16 overflow-y-auto max-h-[calc(100vh-80px)]">
                    <header className="mb-12 animate-fade-in flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div>
                            <div className="flex items-center gap-3 text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.5em] mb-5 bg-[#2E5AAC08] px-6 py-2.5 rounded-full w-fit border border-[#2E5AAC10]">
                                <ShieldCheck size={14} /> Governance Intelligence Desk
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-4">Authority Gateway</h1>
                            <p className="text-slate-600 font-bold text-lg">Synthesizing institutional risk and student registry requests.</p>
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-6 p-1.5 bg-slate-100 rounded-[2rem] w-fit">
                            <div className="flex gap-2 p-1">
                                <button
                                    onClick={() => setActiveTab('apply')}
                                    className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'apply' ? 'bg-[#2E5AAC] text-white shadow-lg' : 'text-slate-500 hover:text-[#2E5AAC]'}`}
                                >
                                    Apply
                                </button>
                                <button
                                    onClick={() => setActiveTab('approve')}
                                    className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'approve' ? 'bg-[#2E5AAC] text-white shadow-lg' : 'text-slate-500 hover:text-[#2E5AAC]'}`}
                                >
                                    Approve ({requests.length})
                                </button>
                            </div>
                            {activeTab === 'approve' && (
                                <button
                                    onClick={() => navigate('/modules/leave/security')}
                                    className="flex items-center gap-3 px-8 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#2E5AAC] hover:bg-[#2E5AAC] hover:text-white transition-all shadow-sm"
                                >
                                    <Scan size={14} /> Scanner Mode
                                </button>
                            )}
                        </div>
                    </header>

                    <div className="space-y-16">
                        {activeTab === 'apply' ? (
                            <Card className="p-12 border-none shadow-[0_40px_80px_rgba(46,90,172,0.08)] bg-white animate-scale-in !rounded-[4rem]">
                                <form onSubmit={handleApply} className="space-y-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Start Epoch</label>
                                            <input type="date" className="w-full px-8 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold text-sm outline-none focus:bg-white focus:border-[#2E5AAC] transition-all" value={formData.startDate} onChange={e => setFormData({ ...formData, startDate: e.target.value })} required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">End Epoch</label>
                                            <input type="date" className="w-full px-8 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold text-sm outline-none focus:bg-white focus:border-[#2E5AAC] transition-all" value={formData.endDate} onChange={e => setFormData({ ...formData, endDate: e.target.value })} required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Destination Node</label>
                                        <input className="w-full px-8 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold text-sm outline-none focus:bg-white focus:border-[#2E5AAC] transition-all" placeholder="City or Physical Address" value={formData.destination} onChange={e => setFormData({ ...formData, destination: e.target.value })} required />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Absence Justification</label>
                                        <textarea className="w-full px-8 py-6 bg-slate-50 border-2 border-transparent rounded-[2.5rem] text-slate-900 placeholder:text-slate-200 font-bold text-base transition-all outline-none focus:bg-white focus:border-[#2E5AAC] h-48 shadow-inner resize-none leading-relaxed" placeholder="Detailed reason for absence..." value={formData.reason} onChange={e => setFormData({ ...formData, reason: e.target.value })} required></textarea>
                                    </div>
                                    <Button type="submit" className="w-full !py-6 !rounded-full shadow-2xl shadow-[#2E5AAC20] text-xl" disabled={loading}>
                                        {loading ? <Loader2 className="animate-spin" /> : 'Transmit Authority Leave'}
                                    </Button>
                                </form>
                            </Card>
                        ) : requests.length === 0 ? (
                            <div className="p-40 text-center bg-white/40 backdrop-blur-3xl rounded-[5rem] border-4 border-dashed border-slate-100 animate-fade-in group">
                                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-12 shadow-inner group-hover:scale-90 transition-transform duration-700">
                                    <ShieldCheck size={64} className="text-slate-100" />
                                </div>
                                <h3 className="text-3xl font-black text-slate-200 uppercase tracking-[0.4em] mb-6">Governance Clear</h3>
                                <p className="text-slate-500 font-bold max-w-sm mx-auto leading-relaxed uppercase tracking-tighter text-sm">All registry nodes are currently synchronized. No pending handshake requests detected.</p>
                            </div>
                        ) : (
                            requests.map((req, idx) => (
                                <Card key={req.id} className="p-0 border-none shadow-2xl hover:shadow-3xl transition-all animate-slide-up !rounded-[4rem] bg-white overflow-hidden relative group" style={{ animationDelay: `${idx * 0.1}s` }}>
                                    <div className="grid grid-cols-1 lg:grid-cols-12">
                                        <div className="lg:col-span-8 p-12 md:p-16">
                                            <div className="flex items-center gap-8 mb-16">
                                                <div className="w-24 h-24 bg-slate-50 rounded-[2.2rem] flex items-center justify-center border-4 border-white shadow-xl">
                                                    <div className="text-4xl font-black text-[#2E5AAC]">{req.studentName.charAt(0)}</div>
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-4 mb-4">
                                                        <span className="text-[10px] font-black text-[#2E5AAC] bg-[#2E5AAC08] px-4 py-1.5 rounded-full uppercase tracking-widest border border-[#2E5AAC10]">{req.studentName}</span>
                                                        <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${req.status === 'Pending' ? 'bg-blue-50 text-blue-500' : 'bg-slate-50 text-slate-500'}`}>
                                                            {req.status} Protocol
                                                        </div>
                                                    </div>
                                                    <h3 className="text-4xl font-black text-[#1A1A1A] tracking-tighter leading-none line-clamp-1">{req.originalReason}</h3>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 mb-16">
                                                <div className="space-y-3">
                                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Temporal Phase</p>
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-2 h-2 rounded-full bg-[#2E5AAC] shadow-[0_0_10px_#2E5AAC]"></div>
                                                        <p className="text-base font-black text-slate-800 leading-none">{req.fromDate} — {req.toDate}</p>
                                                    </div>
                                                </div>
                                                <div className="space-y-3">
                                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Registry Node</p>
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-2 h-2 rounded-full bg-[#4A90E2] shadow-[0_0_10px_#4A90E2]"></div>
                                                        <p className="text-base font-black text-slate-800 leading-none uppercase">{req.type}</p>
                                                    </div>
                                                </div>
                                                <div className="hidden md:block space-y-3">
                                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Registry Hash</p>
                                                    <p className="text-sm font-bold text-slate-500 font-mono tracking-tighter">0x{req.id.slice(-12).toUpperCase()}</p>
                                                </div>
                                            </div>

                                            <div className="bg-[#1A1A1A] p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group/draft">
                                                <div className="absolute top-0 right-0 p-6 text-white/5 font-black text-4xl uppercase tracking-tighter">DRAFT</div>
                                                <div className="relative z-10">
                                                    <div className="flex items-center gap-4 mb-6">
                                                        <Sparkles size={16} className="text-[#4A90E2]" />
                                                        <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.4em]">Formal Synthesis</span>
                                                    </div>
                                                    <p className="text-lg font-serif italic text-white/80 leading-relaxed font-medium">"{req.aiLetter?.slice(0, 150)}..."</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="lg:col-span-4 bg-slate-50/50 p-12 md:p-16 flex flex-col justify-center border-l border-slate-50">
                                            <div className="bg-white p-10 rounded-[3.5rem] shadow-2xl shadow-[#2E5AAC05] mb-12 relative overflow-hidden group/risk">
                                                <div className="absolute top-0 right-0 w-24 h-24 bg-[#4A90E205] rounded-bl-full group-hover/risk:scale-125 transition-transform duration-700"></div>
                                                <div className="flex items-center gap-3 text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.4em] mb-6">
                                                    <Sparkles size={16} /> AI Risk Assessment
                                                </div>

                                                <div className="space-y-6">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Valid Score</span>
                                                        <span className="text-sm font-black text-[#22c55e]">{req.nlpInsights?.validityScore ?? 85}%</span>
                                                    </div>

                                                    <p className="text-xs font-bold text-slate-600 leading-relaxed italic">
                                                        "{req.nlpInsights?.explanation || 'Neural analysis indicates standard procedural alignment.'}"
                                                    </p>

                                                    <div className="pt-4 border-t border-slate-50">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex-1 h-1.5 bg-slate-50 rounded-full overflow-hidden">
                                                                <div className="h-full bg-[#22c55e] rounded-full" style={{ width: `${req.nlpInsights?.validityScore ?? 85}%` }}></div>
                                                            </div>
                                                            <span className={`text-[9px] font-black uppercase tracking-widest ${req.nlpInsights?.urgency === 'High' ? 'text-red-500' : 'text-[#22c55e]'}`}>
                                                                {req.nlpInsights?.urgency || 'NORMAL'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {rejecting === req.id ? (
                                                <div className="space-y-6 animate-scale-in">
                                                    <textarea
                                                        className="w-full p-6 bg-white border border-slate-200 rounded-3xl text-sm font-bold outline-none focus:border-red-200 h-32 resize-none"
                                                        placeholder="Enter rejection reason..."
                                                        value={rejectReason}
                                                        onChange={e => setRejectReason(e.target.value)}
                                                    ></textarea>
                                                    <div className="flex gap-4">
                                                        <Button
                                                            onClick={() => handleAction(req.id, 'Denied', rejectReason)}
                                                            className="flex-1 !bg-red-500 !py-4 !rounded-2xl text-xs"
                                                            disabled={!rejectReason}
                                                        >
                                                            Confirm Reject
                                                        </Button>
                                                        <Button
                                                            onClick={() => setRejecting(null)}
                                                            variant="secondary"
                                                            className="flex-1 !py-4 !rounded-2xl text-xs"
                                                        >
                                                            Cancel
                                                        </Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex gap-6 mt-6">
                                                    <Button
                                                        onClick={() => handleAction(req.id, 'Approved')}
                                                        className="flex-1 !py-6 !rounded-[2.2rem] bg-gradient-to-br from-[#10b981] to-[#059669] shadow-[#10b98120] group"
                                                        disabled={!!loading}
                                                    >
                                                        {loading === req.id ? <Loader2 className="animate-spin mx-auto" /> : <div className="flex items-center gap-4 justify-center">Authorize <Check size={22} className="group-hover:scale-110 transition-transform" /></div>}
                                                    </Button>
                                                    <button
                                                        onClick={() => setRejecting(req.id)}
                                                        className="w-20 h-20 bg-white border-2 border-slate-100 rounded-[2.2rem] flex items-center justify-center text-slate-200 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm"
                                                        disabled={!!loading}
                                                    >
                                                        <X size={32} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            ))
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
