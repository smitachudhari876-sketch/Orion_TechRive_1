import React, { useState } from 'react';
import Sidebar from '../../../components/layout/Sidebar';
import Navbar from '../../../components/layout/Navbar';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import { Plus, Minus, ShoppingBag, Loader2, UtensilsCrossed, Sparkles, ChevronRight, ShoppingCart } from 'lucide-react';

export default function Food() {
    const MENU = [
        { id: 1, name: 'Truffle Chicken Burger', price: 249, category: 'Lunch', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
        { id: 2, name: 'Burrata Pizza', price: 399, category: 'Main', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80' },
        { id: 3, name: 'Avocado Toast', price: 189, category: 'Breakfast', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80' },
        { id: 4, name: 'Nitro Cold Brew', price: 145, category: 'Coffee', image: 'https://images.unsplash.com/photo-1517701604599-bb23b3350026?auto=format&fit=crop&w=800&q=80' },
        { id: 5, name: 'Matcha Latte', price: 165, category: 'Coffee', image: 'https://images.unsplash.com/photo-1515822338988-1980a9add787?auto=format&fit=crop&w=800&q=80' },
        { id: 6, name: 'Healthy Poke Bowl', price: 299, category: 'Healthy', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80' },
    ];

    const [cart, setCart] = useState({});
    const [orderStatus, setOrderStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [pickupTime, setPickupTime] = useState("10 min");

    const updateCart = (item, delta) => {
        const currentItem = cart[item.id] || { ...item, count: 0 };
        const newCount = Math.max(0, currentItem.count + delta);

        if (newCount === 0) {
            const { [item.id]: removed, ...rest } = cart;
            setCart(rest);
        } else {
            setCart({ ...cart, [item.id]: { ...currentItem, count: newCount } });
        }
    };

    const handleOrder = async () => {
        if (Object.keys(cart).length === 0) return;
        setLoading(true);
        try {
            const payload = {
                items: Object.values(cart).map(item => `${item.name} (${item.count})`),
                category: Object.values(cart)[0]?.category || "Lunch",
                pickupTime: pickupTime
            };

            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (res.ok) {
                setOrderStatus(data);
                setCart({});
            } else {
                alert("Order failed: " + (data.error || "Unknown error"));
            }
        } catch (error) {
            alert("Order failed: Connection error");
        } finally {
            setLoading(false);
        }
    };

    const total = Object.values(cart).reduce((sum, item) => sum + (item.price * item.count), 0);

    return (
        <div className="min-h-screen bg-[#F5F7FA]">
            <Navbar />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-8 md:p-16 overflow-y-auto max-h-[calc(100vh-80px)]">
                    <header className="mb-12 md:mb-20">
                        <div>
                            <div className="flex items-center gap-3 text-[#2E5AAC] font-black text-[10px] uppercase tracking-[0.5em] mb-5 bg-[#2E5AAC08] px-6 py-2.5 rounded-full w-fit border border-[#2E5AAC10]">
                                <UtensilsCrossed size={14} /> Global Gastronomy Node
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-4">Smart Canteen</h1>
                            <p className="text-slate-600 font-bold text-base md:text-lg">Integrated dining suite with AI-driven preparation sync.</p>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {MENU.map((item) => (
                            <div key={item.id} className="h-64 bg-white rounded-3xl p-6 shadow-md flex flex-col justify-between">
                                <div className="h-32 mx-auto flex items-center justify-center overflow-hidden">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-2xl" />
                                </div>
                                <div className="mt-2 text-center text-slate-800">
                                    <h3 className="text-sm font-black leading-tight truncate">{item.name}</h3>
                                    <p className="text-sm font-black text-[#2E5AAC]">₹{item.price}</p>
                                </div>
                                <button
                                    onClick={() => updateCart(item, 1)}
                                    className="w-full py-2 bg-[#2E5AAC] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#4A90E2] transition-colors mt-auto"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 max-w-xl mx-auto">
                        <div className="bg-white border border-slate-100 shadow-md rounded-[3rem] p-10">
                            {orderStatus ? (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-black text-slate-800 tracking-tighter">Order Summary</h2>
                                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                                        <p className="text-sm font-bold text-slate-800">#{orderStatus.id?.slice(-6).toUpperCase()}</p>
                                        <p className="text-xs font-black text-[#2E5AAC] uppercase tracking-widest">Status: {orderStatus.status}</p>
                                        <p className="text-sm font-black text-slate-800">Selected Pickup Time: {orderStatus.pickupTime}</p>
                                    </div>
                                    <button onClick={() => setOrderStatus(null)} className="w-full py-4 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 hover:text-[#2E5AAC] transition-colors">
                                        New Order
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-8">
                                    <div className="flex items-center gap-5 border-b border-slate-50 pb-8 text-slate-800">
                                        <ShoppingBag size={22} className="text-[#2E5AAC]" />
                                        <h3 className="text-xl font-black tracking-tight uppercase">Order Console</h3>
                                    </div>

                                    <div className="space-y-4">
                                        {Object.values(cart).length > 0 ? Object.values(cart).map((item) => (
                                            <div key={item.id} className="flex justify-between items-center text-slate-800">
                                                <div className="flex items-center gap-4 text-sm font-bold">
                                                    <span className="text-[#2E5AAC]">x{item.count}</span>
                                                    <span>{item.name}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => updateCart(item, -1)} className="p-2 text-slate-300 hover:text-red-500 transition-colors bg-slate-50 rounded-lg"><Minus size={12} /></button>
                                                    <button onClick={() => updateCart(item, 1)} className="p-2 text-slate-300 hover:text-green-500 transition-colors bg-slate-50 rounded-lg"><Plus size={12} /></button>
                                                </div>
                                            </div>
                                        )) : (
                                            <p className="text-center py-10 text-slate-300 text-[10px] font-black uppercase tracking-widest italic">Console Idle...</p>
                                        )}
                                    </div>

                                    {Object.keys(cart).length > 0 && (
                                        <div className="space-y-6 pt-8 border-t border-slate-50">
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pickup Schedule</label>
                                                <select
                                                    value={pickupTime}
                                                    onChange={(e) => setPickupTime(e.target.value)}
                                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-black text-slate-800 outline-none cursor-pointer"
                                                >
                                                    <option>10 min</option>
                                                    <option>20 min</option>
                                                    <option>30 min</option>
                                                </select>
                                            </div>

                                            <div className="flex justify-between items-end pb-8">
                                                <div>
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Payload</p>
                                                    <p className="text-4xl font-black text-slate-800 tracking-tighter">₹{total}</p>
                                                </div>
                                            </div>

                                            <Button
                                                onClick={handleOrder}
                                                className="w-full !py-6 !rounded-full shadow-lg text-lg group bg-[#2E5AAC] hover:bg-[#4A90E2]"
                                                disabled={loading}
                                            >
                                                {loading ? <Loader2 className="animate-spin mx-auto" /> : <span className="flex items-center gap-4 justify-center">Place Order <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" /></span>}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
