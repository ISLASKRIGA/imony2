import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Coffee, ShoppingCart, Home, Car, DollarSign, Wallet, Store, Camera, Diamond, Dog, Shirt, Utensils } from 'lucide-react';
import { clsx } from 'clsx';

const CATEGORY_MAP = {
    'compras': { icon: ShoppingBag, color: 'bg-orange-100 text-orange-600' },
    'ropa': { icon: Shirt, color: 'bg-blue-100 text-blue-600' },
    'comer afuera': { icon: Utensils, color: 'bg-yellow-100 text-yellow-600' },
    'comida': { icon: Utensils, color: 'bg-yellow-100 text-yellow-600' },
    'lujo': { icon: Diamond, color: 'bg-cyan-100 text-cyan-600' },
    'auto': { icon: Car, color: 'bg-red-100 text-red-600' },
    'mascotas': { icon: Dog, color: 'bg-amber-100 text-amber-600rent' },
    'renta': { icon: Home, color: 'bg-indigo-100 text-indigo-600' },
    'default': { icon: DollarSign, color: 'bg-gray-100 text-gray-600' }
};

// We just use a helper to get icon component directly
import { ShoppingBag } from 'lucide-react';

const getCategoryStyle = (category) => {
    const lower = category.toLowerCase();
    // Simple partial match
    for (const key of Object.keys(CATEGORY_MAP)) {
        if (lower.includes(key)) return CATEGORY_MAP[key];
    }
    return CATEGORY_MAP['default'];
};

const TransactionItem = ({ transaction }) => {
    const isExpense = transaction.type === 'expense';
    const { icon: Icon, color } = getCategoryStyle(transaction.category);

    return (
        <div className="group flex items-center justify-between p-4 bg-surface rounded-3xl mb-3 shadow-sm border border-black/5 hover:shadow-md transition-all duration-300 active:scale-[0.98]">
            <div className="flex items-center gap-4">
                <div className={clsx(
                    "w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-inner",
                    // Use emojis for icons instead of Lucide to match the graph? Or Lucide + colors? 
                    // The image used an emoji "Hamburger". Let's use the color background + Lucide for cleanliness, or emoji if we want match.
                    // Let's stick to the Premium Clean look: Icon in colored circle.
                    color
                )}>
                    <Icon className="w-5 h-5" />
                </div>
                <div>
                    <h4 className="font-bold text-text text-base capitalize">{transaction.category}</h4>
                    <div className="flex items-center gap-2">
                        {/* Tag pills */}
                        <span className="text-[10px] font-medium px-2 py-0.5 bg-background rounded-full text-muted uppercase tracking-wide">
                            {isExpense ? 'Gasto' : 'Ingreso'}
                        </span>
                        <span className="text-xs text-muted">{new Date(transaction.date).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
            <div className="text-right">
                <p className={clsx(
                    "font-bold text-lg tracking-tight",
                    isExpense ? "text-text" : "text-green-600"
                )}>
                    {isExpense ? '-' : '+'}${Math.abs(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
            </div>
        </div>
    );
};

export default TransactionItem;
