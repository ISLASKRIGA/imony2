import React, { useState } from 'react';
import { ChevronDown, Calendar } from 'lucide-react';
import { clsx } from 'clsx';
import { ShoppingBag, Shirt, Utensils, Gem, Car, Dog, Coffee, ShoppingCart, Home } from 'lucide-react';

const CATEGORY_EMOJIS = {
    'Compras': '🛍️',
    'Ropa': '👖',
    'Comer afuera': '🍔',
    'Comida': '🍔',
    'Lujo': '💎',
    'Auto': '🚗',
    'Transporte': '🚕',
    'Mascotas': '🐶',
    'Renta': '🏠',
    'Café': '☕',
    'Supermercado': '🛒',
    'General': '💸',
    'Ingreso': '💰',
    'Nómina': '💼',
    'Regalo': '🎁'
};

const getAppleEmojiUrl = (emoji) => {
    return `https://emojicdn.elk.sh/${emoji}?style=apple`;
};

const CategoryGraph = ({ transactions, showAllMonthsDefault }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState(showAllMonthsDefault ? 'all' : 'current');

    // Effect to respect setting change if it happens while component is mounted
    React.useEffect(() => {
        setSelectedMonth(showAllMonthsDefault ? 'all' : 'current');
    }, [showAllMonthsDefault]);

    // 1. Generate Month Options
    const months = [...new Set(transactions.map(t => {
        const d = new Date(t.date);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    }))].sort().reverse();

    const currentMonthKey = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;

    // 2. Filter Transactions
    const filteredTransactions = transactions.filter(t => {
        if (t.type !== 'expense') return false;

        const tDate = new Date(t.date);
        const tKey = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}`;

        if (selectedMonth === 'all') return true;
        if (selectedMonth === 'current') return tKey === currentMonthKey;
        return tKey === selectedMonth;
    });

    // 3. Group Data
    const grouped = filteredTransactions.reduce((acc, curr) => {
        const cat = curr.category || 'General';
        const key = cat.charAt(0).toUpperCase() + cat.slice(1);
        if (!acc[key]) acc[key] = 0;
        acc[key] += curr.amount;
        return acc;
    }, {});

    // 4. Sort and Prepare
    let data = Object.keys(grouped).map(key => ({
        name: key,
        amount: grouped[key],
        emoji: CATEGORY_EMOJIS[key] || CATEGORY_EMOJIS[Object.keys(CATEGORY_EMOJIS).find(k => key.includes(k))] || '💸'
    }));

    data.sort((a, b) => b.amount - a.amount);
    const maxAmount = data.length > 0 ? Math.max(...data.map(d => d.amount)) : 1;

    // Render Label Helper
    const getLabel = (key) => {
        if (key === 'all') return 'Todos los meses';
        if (key === 'current') return 'Este mes';
        const [y, m] = key.split('-');
        const date = new Date(parseInt(y), parseInt(m) - 1);
        return date.toLocaleString('es-MX', { month: 'long', year: 'numeric' });
    };

    return (
        <div className="mb-8 overflow-hidden z-20 relative">
            <div className="flex items-center justify-between mb-6 px-2">
                <h3 className="text-lg font-bold text-text">Gastos</h3>

                {/* iOS Style Selector */}
                <div className="relative">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center gap-2 bg-surface px-3 py-1.5 rounded-full shadow-sm border border-black/5 text-sm font-medium hover:bg-black/5 transition-colors"
                    >
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        <span className="capitalize">{getLabel(selectedMonth)}</span>
                        <ChevronDown className="w-3.5 h-3.5 text-muted" />
                    </button>

                    {/* Dropdown Menu */}
                    {isOpen && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-surface/90 backdrop-blur-xl rounded-xl shadow-apple border border-white/20 overflow-hidden z-50 animate-fade-in origin-top-right">
                            <button
                                onClick={() => { setSelectedMonth('current'); setIsOpen(false); }}
                                className={clsx("w-full text-left px-4 py-3 text-sm hover:bg-black/5 transition-colors", selectedMonth === 'current' && "text-primary font-bold")}
                            >
                                Este mes
                            </button>
                            <button
                                onClick={() => { setSelectedMonth('all'); setIsOpen(false); }}
                                className={clsx("w-full text-left px-4 py-3 text-sm hover:bg-black/5 transition-colors", selectedMonth === 'all' && "text-primary font-bold")}
                            >
                                Todos
                            </button>
                            <div className="h-px bg-black/5 mx-2 my-1" />
                            {months.filter(m => m !== currentMonthKey).map(m => (
                                <button
                                    key={m}
                                    onClick={() => { setSelectedMonth(m); setIsOpen(false); }}
                                    className={clsx("w-full text-left px-4 py-3 text-sm capitalize hover:bg-black/5 transition-colors", selectedMonth === m && "text-primary font-bold")}
                                >
                                    {getLabel(m)}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Graph Area */}
            {data.length === 0 ? (
                <div className="h-[200px] flex items-center justify-center text-muted text-sm bg-surface/30 rounded-3xl border border-dashed border-black/5">
                    No hay gastos en este periodo
                </div>
            ) : (
                <div className="flex items-end gap-4 overflow-x-auto no-scrollbar pb-8 pr-4 pl-1 min-h-[300px]">
                    {data.map((item, index) => {
                        const isHighest = index === 0;
                        const heightPercent = Math.max((item.amount / maxAmount) * 100, 20); // Min height to fit emoji

                        return (
                            <div key={item.name} className="flex flex-col items-center gap-2 group cursor-pointer transition-all min-w-[70px]">
                                {/* Bar Container */}
                                <div
                                    className="relative flex items-end justify-center w-[70px] bg-gray-100 rounded-[20px] transition-all duration-700 ease-out hover:bg-gray-200"
                                    style={{ height: '240px' }} // Fixed tall container
                                >
                                    {/* The filled part (Visual representation of amount relative to max) */}
                                    {/* Actually, the reference looks like ALL bars are full height background blocks, or maybe specific heights? 
                                       Let's assume flexible height bars for better visualization but style them like modules.
                                    */}

                                    {/* Bar Segment */}
                                    <div
                                        className="w-full bg-gray-200 rounded-[20px] absolute bottom-0 transition-all duration-1000 group-hover:bg-gray-300"
                                        style={{ height: `${heightPercent}%` }}
                                    />

                                    {/* Emoji - Positioned inside at the bottom */}
                                    <div className="absolute bottom-3 z-10 transition-transform hover:scale-110">
                                        <img
                                            src={getAppleEmojiUrl(item.emoji)}
                                            alt={item.name}
                                            className="w-8 h-8 object-contain drop-shadow-sm"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>

                                {/* Amount Label */}
                                <div className="text-center mt-1">
                                    <p className="font-bold text-text text-sm">
                                        {item.amount >= 1000
                                            ? `${(item.amount / 1000).toFixed(0)}K`
                                            : item.amount}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default CategoryGraph;
