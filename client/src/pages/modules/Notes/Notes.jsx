import React, { useState, useEffect } from 'react';
import Navbar from '../../../components/layout/Navbar';
import Sidebar from '../../../components/layout/Sidebar';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import { BookOpen, Sparkles, Loader2, BookMarked, Save, Plus, GraduationCap, Clock, FileText, ChevronRight, Hash } from 'lucide-react';

export default function Notes() {
    const [notes, setNotes] = useState([]);
    const [newNote, setNewNote] = useState({ title: '', content: '', semester: '1st Sem' });
    const [summarizing, setSummarizing] = useState(null);
    const [adding, setAdding] = useState(false);

    const fetchNotes = async () => {
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            const res = await fetch(`${BASE}/api/notes`);
            setNotes(await res.json());
        } catch (e) { }
    };

    useEffect(() => { fetchNotes(); }, []);

    const handleCreate = async () => {
        setAdding(true);
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            const res = await fetch(`${BASE}/api/notes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: newNote.title,
                    file: newNote.content,
                    semester: newNote.semester
                })
            });
            const data = await res.json();
            if (res.ok) {
                setNotes(prev => [...prev, data]);
                setNewNote({ title: '', content: '', semester: '1st Sem' });
            }
        } finally {
            setAdding(false);
        }
    };

    const handleSummarize = async (id) => {
        const note = notes.find(n => n.id === id);
        if (!note) return;

        if (note.content.includes("Neural analysis pending protocol initialization")) {
            alert("This document is a placeholder and doesn't contain actual text for the AI to summarize. Please copy-paste the text content directly into the archive.");
            return;
        }

        setSummarizing(id);
        try {
            const BASE = import.meta.env.VITE_BACKEND_URL;
            const res = await fetch(`${BASE}/api/notes/${id}/summarize`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: note.content
                })
            });
            const data = await res.json();
            if (res.ok) {
                setNotes(prev =>
                    prev.map(n =>
                        n.id === id ? { ...n, summary: data.summary } : n
                    )
                );
            }
        } catch (e) {
            alert("Failed to summarize");
        } finally {
            setSummarizing(null);
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // For PDF/Images, we just mock the entry for now as parsing requires backend/heavy libraries
        if (file.type.match('image.*') || file.type === 'application/pdf') {
            setNewNote({ ...newNote, content: `[Document Attachment: ${file.name}]\nNeural analysis pending protocol initialization.` });
        } else {
            const reader = new FileReader();
            reader.onload = (e) => {
                setNewNote({ ...newNote, content: e.target.result });
            };
            reader.readAsText(file);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5F7FA]">
            <Navbar />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-12 md:p-16 overflow-y-auto max-h-[calc(100vh-80px)]">
                    <header className="mb-20 animate-fade-in flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div>
                            <div className="flex items-center gap-3 text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.5em] mb-5 bg-[#2E5AAC08] px-6 py-2.5 rounded-full w-fit border border-[#2E5AAC10]">
                                <BookMarked size={14} /> Knowledge Repository
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-4">Academic Archives</h1>
                            <p className="text-slate-600 font-bold text-lg">AI-powered knowledge indexing with Gemini synthesis engine.</p>
                        </div>

                        <div className="hidden lg:flex items-center gap-6 pb-2">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Collection Status</span>
                                <span className="text-sm font-black text-slate-800 italic uppercase">Synchronized</span>
                            </div>
                            <div className="h-10 w-[1px] bg-slate-100"></div>
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#2E5AAC] shadow-xl shadow-[#2E5AAC05] border border-slate-50">
                                <BookOpen size={28} />
                            </div>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Creation Suite */}
                        <div className="lg:col-span-4">
                            <Card className="sticky top-8 p-12 border-none shadow-[0_40px_80px_rgba(46,90,172,0.08)] bg-white animate-scale-in !rounded-[3.5rem] bg-gradient-to-br from-white to-slate-50/50">
                                <div className="flex items-center gap-5 mb-12 pb-8 border-b border-slate-100/50">
                                    <div className="w-14 h-14 bg-[#1A1A1A] rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl">
                                        <Plus size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-800 tracking-tighter">Archive Entry</h3>
                                        <p className="text-[10px] font-black text-[#2E5AAC] uppercase tracking-widest">Protocol Initialize</p>
                                    </div>
                                </div>

                                <div className="space-y-10">
                                    <Input
                                        label="Collection Label"
                                        placeholder="e.g. Applied Neural Dynamics"
                                        value={newNote.title}
                                        onChange={e => setNewNote({ ...newNote, title: e.target.value })}
                                    />

                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Cycle Node</label>
                                        <select
                                            className="w-full px-8 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold text-sm outline-none focus:bg-white focus:border-[#2E5AAC] transition-all shadow-inner"
                                            value={newNote.semester}
                                            onChange={e => setNewNote({ ...newNote, semester: e.target.value })}
                                        >
                                            <option>1st Sem</option><option>2nd Sem</option><option>3rd Sem</option><option>4th Sem</option>
                                            <option>5th Sem</option><option>6th Sem</option><option>7th Sem</option><option>8th Sem</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2.5">
                                        <div className="flex justify-between items-center px-1">
                                            <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Archive Contents</label>
                                            <label className="cursor-pointer text-[#2E5AAC] text-[10px] font-black uppercase tracking-widest hover:underline flex items-center gap-2">
                                                <input type="file" className="hidden" onChange={handleFileUpload} accept=".txt,.md,.pdf,.jpg,.jpeg,.png" />
                                                <FileText size={12} /> Upload File
                                            </label>
                                        </div>
                                        <textarea
                                            className="w-full px-8 py-6 bg-slate-50 border-2 border-transparent rounded-[2.5rem] text-slate-900 placeholder:text-slate-200 font-bold text-base transition-all outline-none focus:bg-white focus:border-[#2E5AAC] h-80 shadow-inner resize-none leading-relaxed"
                                            placeholder="Broadcast knowledge data here..."
                                            value={newNote.content}
                                            onChange={e => setNewNote({ ...newNote, content: e.target.value })}
                                        ></textarea>
                                    </div>

                                    <Button onClick={handleCreate} className="w-full !py-6 !rounded-full shadow-2xl shadow-[#2E5AAC20] text-lg group" disabled={adding || !newNote.title || !newNote.content}>
                                        {adding ? <Loader2 className="animate-spin mx-auto" /> : <span className="flex items-center justify-center gap-4">Publish Knowledge <Save size={22} className="group-hover:translate-y-[-2px] transition-transform" /></span>}
                                    </Button>
                                </div>
                            </Card>
                        </div>

                        {/* Archives Grid */}
                        <div className="lg:col-span-8 space-y-12">
                            <div className="flex items-center justify-between mb-4 px-6">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Verified Master Archives</h4>
                                <div className="text-[10px] font-black text-[#2E5AAC] bg-[#2E5AAC08] px-5 py-2 rounded-full border border-[#2E5AAC10] uppercase tracking-widest italic">
                                    {notes.length} INDICES ACTIVE
                                </div>
                            </div>

                            <div className="grid gap-14">
                                {notes.length === 0 ? (
                                    <div className="p-40 text-center bg-white/40 backdrop-blur-3xl rounded-[4rem] border-4 border-dashed border-slate-100 animate-fade-in group hover:border-[#2E5AAC08] transition-colors duration-500">
                                        <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner group-hover:scale-90 transition-transform duration-700">
                                            <Hash size={56} className="text-slate-100 group-hover:text-[#2E5AAC05] transition-colors" />
                                        </div>
                                        <h3 className="text-3xl font-black text-slate-200 uppercase tracking-[0.3em] leading-none mb-4">Registry Empty</h3>
                                        <p className="text-slate-500 font-bold mt-6 max-w-[320px] mx-auto leading-relaxed uppercase tracking-tighter text-sm">Waiting for the first knowledge broadcast to initialize the archive cluster</p>
                                    </div>
                                ) : (
                                    notes.map((note, idx) => (
                                        <Card key={note.id} className="p-12 md:p-14 border-none shadow-xl hover:shadow-2xl transition-all animate-slide-up group !rounded-[4rem] bg-white relative overflow-hidden" style={{ animationDelay: `${idx * 0.1}s` }}>
                                            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#2E5AAC03] to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-1000"></div>

                                            <div className="flex justify-between items-start mb-12 pb-10 border-b border-slate-50">
                                                <div className="flex gap-8">
                                                    <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-[#2E5AAC] shadow-inner group-hover:bg-[#2E5AAC] group-hover:text-white transition-all duration-700">
                                                        <FileText size={36} />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-4 mb-3">
                                                            <span className="text-[9px] font-black text-[#2E5AAC] bg-[#2E5AAC05] px-4 py-1.5 rounded-full uppercase tracking-widest border border-[#2E5AAC10]">{note.semester}</span>
                                                            <div className="flex items-center gap-1.5">
                                                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e]"></div>
                                                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">LIVE SYNC</span>
                                                            </div>
                                                        </div>
                                                        <h3 className="font-black text-4xl text-slate-800 tracking-tighter leading-none group-hover:italic transition-all">{note.title}</h3>
                                                    </div>
                                                </div>
                                                <div className="hidden md:flex flex-col items-end pt-2">
                                                    <Hash size={18} className="text-slate-100 mb-2" />
                                                    <div className="text-[10px] font-mono text-slate-200 font-bold tracking-widest">0x{note.id.slice(-8).toUpperCase()}</div>
                                                </div>
                                            </div>

                                            <div className="text-slate-600 text-lg font-medium mb-16 leading-relaxed line-clamp-4 group-hover:text-slate-500 transition-colors">
                                                {note.content}
                                            </div>

                                            {note.summary ? (
                                                <div className="bg-[#1A1A1A] p-12 rounded-[3.5rem] relative overflow-hidden shadow-3xl shadow-[#2E5AAC15] animate-scale-in group/summary">
                                                    <div className="absolute top-[-30%] right-[-10%] w-[400px] h-[400px] bg-[#2E5AAC] rounded-full blur-[100px] opacity-[0.08] group-hover/summary:scale-110 transition-transform duration-1000"></div>

                                                    <div className="relative z-10 flex flex-col gap-10">
                                                        <div className="flex items-center justify-between border-b border-white/5 pb-8">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 bg-white/5 backdrop-blur-3xl rounded-[1.2rem] flex items-center justify-center border border-white/10">
                                                                    <Sparkles size={24} className="text-[#4A90E2]" />
                                                                </div>
                                                                <div>
                                                                    <h4 className="font-black text-xs uppercase tracking-[0.4em] text-white/90">AI Neural Digest</h4>
                                                                    <p className="text-[9px] font-black text-[#4A90E2] uppercase tracking-widest mt-1">Verified Performance</p>
                                                                </div>
                                                            </div>
                                                            <span className="text-[9px] font-black text-white/10 uppercase tracking-widest italic flex items-center gap-2"><div className="w-1.5 h-1.5 bg-white/10 rounded-full"></div> Synthetic Output</span>
                                                        </div>

                                                        <p className="text-xl font-bold leading-relaxed tracking-tight text-white/80 font-serif italic">"{note.summary}"</p>

                                                        <div className="flex justify-between items-center pt-2">
                                                            <div className="flex gap-3">
                                                                {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 bg-white/5 rounded-full group-hover/summary:bg-[#4A90E2/20] transition-all"></div>)}
                                                            </div>
                                                            <button className="text-[10px] font-black uppercase tracking-[0.6em] text-white/20 hover:text-[#4A90E2] transition-colors">Copy Index</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ) : (
                                                <Button
                                                    onClick={() => handleSummarize(note.id)}
                                                    variant="secondary"
                                                    className="w-full !py-7 border-4 border-dashed border-[#2E5AAC08] text-[#2E5AAC] bg-slate-50/50 hover:bg-[#2E5AAC] hover:text-white !rounded-[2.5rem] group/btn transition-all duration-500 overflow-hidden"
                                                    disabled={summarizing === note.id}
                                                >
                                                    {summarizing === note.id ? (
                                                        <div className="flex items-center gap-4">
                                                            <Loader2 className="animate-spin" size={24} />
                                                            <span className="animate-pulse font-black uppercase tracking-[0.4em] text-xs">Processing Synaptic Nodes...</span>
                                                        </div>
                                                    ) : (
                                                        <span className="flex items-center gap-4 font-black uppercase tracking-[0.4em] text-[11px]"><Sparkles size={20} className="group-hover/btn:rotate-12 transition-transform" /> Initialize AI Neural Mapping</span>
                                                    )}
                                                </Button>
                                            )}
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
