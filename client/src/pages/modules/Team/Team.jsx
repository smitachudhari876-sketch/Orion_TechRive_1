import React, { useState, useEffect } from 'react';
import Navbar from '../../../components/layout/Navbar';
import Sidebar from '../../../components/layout/Sidebar';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import { Users, Sparkles, UserPlus, Search, Loader2, Award, Zap, Globe, MessageSquare, ChevronRight, Hash } from 'lucide-react';

export default function Team() {
    const [profiles, setProfiles] = useState([]);
    const [myProfile, setMyProfile] = useState({ name: '', skills: '', bio: '' });
    const [matchScores, setMatchScores] = useState({});
    const [loading, setLoading] = useState(false);
    const [matching, setMatching] = useState(null);

    const fetchProfiles = async () => {
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            const res = await fetch(`${BASE}/api/match`);
            const data = await res.json();
            setProfiles(data);

            // Check if our local profile still exists on server
            const myId = localStorage.getItem('my_profile_id');
            if (myId && !data.find(p => p.id.toString() === myId.toString())) {
                localStorage.removeItem('my_profile_id');
            }
        } catch (e) { }
    };

    useEffect(() => { fetchProfiles(); }, []);

    const createProfile = async () => {
        if (!myProfile.name || !myProfile.skills) return alert("Please fill in required fields.");
        setLoading(true);
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            const res = await fetch(`${BASE}/api/match`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(myProfile)
            });
            const data = await res.json();
            localStorage.setItem('my_profile_id', data.id);
            fetchProfiles();
        } finally {
            setLoading(false);
        }
    };

    const handleMatch = async (otherId) => {
        const myId = localStorage.getItem('my_profile_id');
        if (!myId) return alert("Please establish your neural profile first.");

        setMatching(otherId);
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            const res = await fetch(`${BASE}/api/match/match`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ profileId1: myId, profileId2: otherId })
            });
            const data = await res.json();
            setMatchScores({ ...matchScores, [otherId]: data });
        } catch (e) {
            alert("Neural matching failed");
        } finally {
            setMatching(null);
        }
    };

    const myId = localStorage.getItem('my_profile_id');

    return (
        <div className="min-h-screen bg-[#F5F7FA]">
            <Navbar />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-12 md:p-16 overflow-y-auto max-h-[calc(100vh-80px)]">
                    <header className="mb-20 animate-fade-in flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div>
                            <div className="flex items-center gap-3 text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.5em] mb-5 bg-[#2E5AAC08] px-6 py-2.5 rounded-full w-fit border border-[#2E5AAC10]">
                                <Globe size={14} /> Global Talent Mesh
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-4">Discovery Suite</h1>
                            <p className="text-slate-600 font-bold text-lg">Neural affinity matching for high-performance academic collaborations.</p>
                        </div>

                        <div className="flex items-center gap-4 bg-white px-8 py-5 rounded-[2.5rem] shadow-2xl shadow-[#2E5AAC05] border border-slate-50">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Mesh Status</span>
                                <span className="text-sm font-black text-[#2E5AAC] italic uppercase">Nodes Active</span>
                            </div>
                            <div className="w-12 h-12 bg-[#2E5AAC08] rounded-xl flex items-center justify-center text-[#2E5AAC]">
                                <Zap size={24} className="fill-[#2E5AAC10] animate-pulse" />
                            </div>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Identity Management */}
                        <div className="lg:col-span-4">
                            <Card className="p-12 border-none shadow-[0_40px_80px_rgba(46,90,172,0.08)] bg-white sticky top-8 animate-scale-in !rounded-[3.5rem] bg-gradient-to-br from-white to-slate-50/50 relative overflow-hidden">
                                {myId && <div className="absolute top-6 right-6 px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-green-100 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div> Profile Active</div>}

                                <div className="flex items-center gap-6 mb-12 pb-8 border-b border-slate-100/50">
                                    <div className="w-16 h-16 bg-[#2E5AAC] rounded-[1.8rem] flex items-center justify-center text-white shadow-2xl shadow-[#2E5AAC20]">
                                        <UserPlus size={32} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-800 tracking-tighter">{myId ? 'Evolution' : 'Establish Legacy'}</h3>
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Protocol Setup</p>
                                    </div>
                                </div>

                                <div className="space-y-10">
                                    <Input label="Registry Name" placeholder="e.g. Julian Sterling" value={myProfile.name} onChange={e => setMyProfile({ ...myProfile, name: e.target.value })} />
                                    <Input label="Neural Skillset" placeholder="React, Node, Research, UI..." value={myProfile.skills} onChange={e => setMyProfile({ ...myProfile, skills: e.target.value })} />

                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Academic Narrative</label>
                                        <textarea
                                            className="w-full px-8 py-6 bg-slate-50 border-2 border-transparent rounded-[2.5rem] text-slate-900 placeholder:text-slate-200 font-bold text-base transition-all outline-none focus:bg-white focus:border-[#2E5AAC] h-56 shadow-inner resize-none leading-relaxed"
                                            placeholder="Broadcast your technical goals and research focus..."
                                            value={myProfile.bio}
                                            onChange={e => setMyProfile({ ...myProfile, bio: e.target.value })}
                                        ></textarea>
                                    </div>

                                    <Button onClick={createProfile} className="w-full !py-6 !rounded-full shadow-2xl shadow-[#2E5AAC20] text-lg group" disabled={loading}>
                                        {loading ? <Loader2 className="animate-spin mx-auto" /> : <span className="flex items-center gap-4 justify-center">Initialize Identity <Zap size={22} className="group-hover:text-yellow-400 transition-colors" /></span>}
                                    </Button>
                                </div>
                            </Card>
                        </div>

                        {/* Innovator Discoveries */}
                        <div className="lg:col-span-8 space-y-12">
                            <div className="flex items-center justify-between mb-4 px-6">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Integrated Innovators Grid</h4>
                                <div className="text-[10px] font-black text-[#2E5AAC] bg-[#2E5AAC08] px-5 py-2 rounded-full border border-[#2E5AAC10] uppercase tracking-widest italic">
                                    {profiles.filter(p => p.id !== myId).length} Nodes Discovered
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                {profiles.filter(p => p.id !== myId).length === 0 ? (
                                    <div className="col-span-2 p-40 text-center bg-white/40 backdrop-blur-3xl rounded-[4rem] border-4 border-dashed border-slate-100 animate-fade-in group">
                                        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner group-hover:scale-90 transition-transform duration-700">
                                            <Search size={64} className="text-slate-100 group-hover:text-[#2E5AAC05] transition-colors" />
                                        </div>
                                        <h3 className="text-3xl font-black text-slate-200 uppercase tracking-[0.3em] mb-4">Mesh Silent</h3>
                                        <p className="text-slate-500 font-bold max-w-[320px] mx-auto leading-relaxed uppercase tracking-tighter text-sm">Awaiting for more innovators to initialize their node within the global mesh</p>
                                    </div>
                                ) : (
                                    profiles.filter(p => p.id !== myId).map((p, idx) => (
                                        <Card key={p.id} className="p-12 border-none shadow-xl hover:shadow-2xl transition-all animate-slide-up bg-white group !rounded-[3.5rem] relative overflow-hidden" style={{ animationDelay: `${idx * 0.1}s` }}>
                                            <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-[#2E5AAC03] to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-1000"></div>

                                            <div className="flex items-center gap-6 mb-12 relative z-10">
                                                <div className="w-24 h-24 bg-slate-50 rounded-[2.2rem] flex items-center justify-center border-4 border-white shadow-2xl relative overflow-hidden group-hover:bg-[#1A1A1A] transition-colors duration-500">
                                                    <div className="text-[#2E5AAC] font-black text-4xl group-hover:text-white transition-colors">{p.name.charAt(0)}</div>
                                                </div>
                                                <div>
                                                    <h3 className="font-black text-3xl text-slate-800 tracking-tighter leading-none mb-4 group-hover:text-[#2E5AAC] transition-colors">{p.name}</h3>
                                                    <div className="flex flex-wrap gap-2.5">
                                                        {p.skills.split(',').slice(0, 3).map((skill, i) => (
                                                            <span key={i} className="text-[10px] font-black bg-[#2E5AAC05] text-[#2E5AAC] px-3.5 py-1.5 rounded-full uppercase tracking-widest border border-[#2E5AAC08]">{skill.trim()}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            <p className="text-lg text-slate-600 font-medium mb-12 italic leading-relaxed line-clamp-2 relative z-10 opacity-60 group-hover:opacity-100 transition-opacity">"{p.bio}"</p>

                                            <div className="relative z-10 flex flex-col gap-8">
                                                {matchScores[p.id.toString()] ? (
                                                    <div className="bg-[#1A1A1A] p-8 rounded-[2.5rem] shadow-3xl shadow-black/10 animate-scale-in group/match border border-white/5 space-y-6">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-5">
                                                                <div className="w-14 h-14 bg-[#2E5AAC] rounded-2xl flex items-center justify-center text-white shadow-xl">
                                                                    <Award size={28} className="group-hover/match:scale-110 transition-transform" />
                                                                </div>
                                                                <div>
                                                                    <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em]">Neural Affinity</span>
                                                                    <p className="text-base font-black text-white tracking-tight">Handshake Verified</p>
                                                                </div>
                                                            </div>
                                                            <div className="text-5xl font-black text-[#4A90E2] tracking-tighter">{matchScores[p.id.toString()].matchPercentage}%</div>
                                                        </div>
                                                        <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                                            <p className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] mb-2">AI Diagnosis</p>
                                                            <p className="text-xs font-serif italic text-white/80 leading-relaxed">
                                                                "{matchScores[p.id.toString()].reason}"
                                                            </p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <Button
                                                        onClick={() => handleMatch(p.id)}
                                                        variant="secondary"
                                                        className="w-full !py-6 border-4 border-dashed border-[#2E5AAC08] text-[#2E5AAC] bg-slate-50/50 hover:bg-[#2E5AAC] hover:text-white !rounded-[2.2rem] transition-all duration-700 font-black uppercase tracking-[0.4em] text-[10px]"
                                                        disabled={matching === p.id}
                                                    >
                                                        {matching === p.id ? (
                                                            <div className="flex items-center gap-4 justify-center">
                                                                <Loader2 className="animate-spin" size={20} />
                                                                <span className="animate-pulse">Processing Affinity...</span>
                                                            </div>
                                                        ) : (
                                                            <span className="flex items-center gap-4 justify-center"><Sparkles size={18} className="text-[#4A90E2]" /> Analyze Compatibility</span>
                                                        )}
                                                    </Button>
                                                )}

                                                <button className="flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 hover:text-[#2E5AAC] transition-all group-hover:gap-5">
                                                    <MessageSquare size={16} /> Open Channel
                                                </button>
                                            </div>
                                        </Card>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
