import React, { useState } from 'react';
import { ShoppingBag, Shirt, Utensils, Gem, Car, Dog, Plus, ArrowRight, Check } from 'lucide-react';
import { clsx } from 'clsx';

const CATEGORIES = [
    { id: 'compras', name: 'Compras', icon: ShoppingBag, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { id: 'ropa', name: 'Ropa', icon: Shirt, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { id: 'comida', name: 'Comer afuera', icon: Utensils, color: 'text-orange-400', bg: 'bg-orange-400/10' },
    { id: 'lujo', name: 'Lujo', icon: Gem, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    { id: 'auto', name: 'Auto', icon: Car, color: 'text-red-400', bg: 'bg-red-400/10' },
    { id: 'mascotas', name: 'Mascotas', icon: Dog, color: 'text-amber-200', bg: 'bg-amber-200/10' },
];

const CategorySelection = ({ onNext }) => {
    const [selected, setSelected] = useState([]);

    const toggleCategory = (id) => {
        setSelected(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    return (
        <div className="min-h-screen bg-background text-text p-6 flex flex-col animate-fade-in relative overflow-hidden">
            {/* Background blobs for aesthetics */}
            <div className="absolute top-[-20%] right-[-20%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <header className="mb-8 pt-8 z-10">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent mb-2">
                    Elige tus categorías
                </h1>
                <p className="text-muted">Selecciona lo que más usas para personalizar tu experiencia.</p>
            </header>

            <div className="grid grid-cols-3 gap-4 mb-8 z-10">
                {CATEGORIES.map((cat) => {
                    const isSelected = selected.includes(cat.id);
                    const Icon = cat.icon;

                    return (
                        <button
                            key={cat.id}
                            onClick={() => toggleCategory(cat.id)}
                            className={clsx(
                                "aspect-square rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all duration-300 border",
                                isSelected
                                    ? "bg-surface border-primary shadow-[0_0_20px_rgba(16,185,129,0.3)] scale-105"
                                    : "bg-surface/50 border-white/5 hover:bg-surface/80 hover:scale-[1.02]"
                            )}
                        >
                            <div className={clsx("p-3 rounded-full transition-colors", isSelected ? "bg-primary/20" : cat.bg)}>
                                <Icon className={clsx("w-6 h-6", isSelected ? "text-primary" : cat.color)} />
                            </div>
                            <span className={clsx("text-xs font-medium text-center", isSelected ? "text-white" : "text-muted")}>
                                {cat.name}
                            </span>
                            {isSelected && (
                                <div className="absolute top-2 right-2 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                                    <Check className="w-3 h-3 text-background" strokeWidth={3} />
                                </div>
                            )}
                        </button>
                    );
                })}

                {/* Add Category Button */}
                <button className="aspect-square rounded-2xl p-4 flex flex-col items-center justify-center gap-3 bg-transparent border border-dashed border-white/20 hover:bg-white/5 transition-all group">
                    <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                        <Plus className="w-6 h-6 text-muted" />
                    </div>
                    <span className="text-xs font-medium text-muted">Añadir categoría</span>
                </button>
            </div>

            <div className="mt-auto z-10">
                <button
                    onClick={onNext}
                    className="w-full btn-primary group"
                >
                    <span>Siguiente</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    );
};

export default CategorySelection;
