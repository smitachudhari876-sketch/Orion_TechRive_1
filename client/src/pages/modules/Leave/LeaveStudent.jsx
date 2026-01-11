import React, { useState, useEffect } from 'react';
import Sidebar from '../../../components/layout/Sidebar';
import Navbar from '../../../components/layout/Navbar';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import { FileText, Send, Sparkles, Loader2, Calendar, GraduationCap, Clock } from 'lucide-react';

export default function LeaveStudent() {
    const [formData, setFormData] = useState({ reason: '', startDate: '', endDate: '', destination: '', studentName: 'Julian Sterling', attendance: '85' });
    const [loading, setLoading] = useState(false);
    const [submittedRequest, setSubmittedRequest] = useState(null);
    const [history, setHistory] = useState([]);
    const [step, setStep] = useState(1); // 1: Form, 2: Success
    const [error, setError] = useState(null);

    const BASE = import.meta.env.VITE_BACKEND_URL;

    const fetchHistory = async () => {
        try {
            const res = await fetch(`${BASE}/api/leaves`);
            const data = await res.json();
            setHistory(data.filter(l => l.studentName === formData.studentName).reverse());
        } catch (e) { }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    const handleFormalize = async () => {
        if (!formData.reason.trim()) return;
        setLoading(true);
        try {
            const url = `${import.meta.env.VITE_BACKEND_URL}/api/leaves/formalize`;
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    reason: formData.reason,
                    studentName: formData.studentName
                }),
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                throw new Error(errorData.message || `Server returned ${res.status}`);
            }

            const data = await res.json();
            if (data && data.aiLetter) {
                setFormData(prev => ({
                    ...prev,
                    reason: data.aiLetter
                }));
            } else {
                throw new Error("Invalid AI response");
            }
        } catch (error) {
            console.error("Formalize Error:", error);
            alert("Formalization Error: " + (error.message || "Request failed"));
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            const res = await fetch(`${BASE}/api/leaves`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    studentName: formData.studentName,
                    authority: "Department Head",
                    reason: formData.reason,
                    fromDate: formData.startDate,
                    toDate: formData.endDate,
                    destination: formData.destination,
                    type: "Personal",
                    attendance: formData.attendance
                })
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Transmission failed");
                return;
            }

            setSubmittedRequest(data);
            setStep(2);
            fetchHistory();
        } catch (error) {
            setError("Connection failed");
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
                    <header className="mb-20">
                        <div className="flex items-center gap-3 text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.5em] mb-5 bg-[#2E5AAC08] px-6 py-2.5 rounded-full w-fit border border-[#2E5AAC10]">
                            <GraduationCap size={14} /> Student Registry Node
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-4">Leave Request</h1>
                        <p className="text-slate-500 font-bold text-lg">Initialize absence protocol within the institutional timeline.</p>
                    </header>

                    <div className="max-w-4xl mx-auto space-y-16 pb-32">
                        {step === 1 ? (
                            <div className="bg-white p-12 rounded-[3rem] shadow-md border border-slate-100">
                                <form onSubmit={handleSubmit} className="space-y-10">
                                    {error && (
                                        <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-3">
                                            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                            {error}
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                        <Input type="date" label="Start Epoch" value={formData.startDate} onChange={e => setFormData(p => ({ ...p, startDate: e.target.value }))} required />
                                        <Input type="date" label="End Epoch" value={formData.endDate} onChange={e => setFormData(p => ({ ...p, endDate: e.target.value }))} required />
                                        <Input type="number" label="Attendance %" value={formData.attendance} onChange={e => setFormData(p => ({ ...p, attendance: e.target.value }))} required />
                                    </div>
                                    <Input label="Destination Node" placeholder="City or Physical Address" value={formData.destination} onChange={e => setFormData(p => ({ ...p, destination: e.target.value }))} required />

                                    <div className="space-y-4">
                                        <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Absence Justification (Informal)</label>
                                        <textarea
                                            className="w-full px-8 py-6 bg-slate-50 border-2 border-transparent rounded-[2.5rem] text-slate-900 placeholder:text-slate-200 font-bold text-base transition-all outline-none focus:bg-white focus:border-[#2E5AAC] h-48 shadow-inner resize-none leading-relaxed"
                                            placeholder="I need to go home for my sister's wedding..."
                                            value={formData.reason}
                                            onChange={e => setFormData(p => ({ ...p, reason: e.target.value }))}
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="space-y-6 pt-6">
                                        <button
                                            type="button"
                                            onClick={handleFormalize}
                                            className="w-full py-4 bg-white border-2 border-[#2E5AAC] text-[#2E5AAC] rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-[#2E5AAC] hover:text-white transition-all flex items-center justify-center gap-3 group"
                                            disabled={loading}
                                        >
                                            {loading ? <Loader2 className="animate-spin" /> : <><Sparkles size={16} /> Formalize with AI</>}
                                        </button>

                                        <Button type="submit" className="w-full !py-6 !rounded-full shadow-lg text-xl" disabled={loading || !formData.reason}>
                                            {loading ? <Loader2 className="animate-spin" /> : <span className="flex items-center gap-4">Transmit Request <Send size={24} /></span>}
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        ) : (
                            <div className="bg-white p-20 rounded-[4rem] shadow-lg border border-slate-100 text-center">
                                <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center text-[#2E5AAC] mx-auto mb-10">
                                    <Clock size={48} className="animate-pulse" />
                                </div>
                                <h2 className="text-3xl font-black text-slate-800 tracking-tighter mb-4">Waiting for Approval – Registry Hash: {submittedRequest?.id}</h2>
                                <Button onClick={() => setStep(1)} variant="secondary" className="mt-10 !rounded-full px-12">
                                    New Request
                                </Button>
                            </div>
                        )}

                        <div className="pt-16 border-t border-slate-100">
                            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-10">Leave History</h3>
                            <ul className="space-y-4">
                                {history.length === 0 ? (
                                    <p className="text-center py-20 text-slate-200 font-black uppercase text-xs tracking-widest italic">No history available</p>
                                ) : (
                                    history.map(h => (
                                        <li key={h.id} className="p-6 bg-white border border-slate-50 rounded-2xl shadow-sm text-slate-600 font-bold text-sm">
                                            {h.reason}
                                        </li>
                                    ))
                                )}
                            </ul>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
