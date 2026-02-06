import React, { useState } from 'react';
import { X, Check, Search, Globe } from 'lucide-react';
import { clsx } from 'clsx';
import { LANGUAGES } from '../utils/parser';

const LanguageSelector = ({ currentLang, onClose, onSelect }) => {
    const [search, setSearch] = useState('');

    const filtered = LANGUAGES.filter(l =>
        l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.code.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-fade-in">
            <div className="bg-surface border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">

                <div className="p-4 border-b border-white/5 flex items-center justify-between sticky top-0 bg-surface z-10">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Globe className="w-5 h-5 text-primary" />
                        Selecciona tu idioma
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                        <X className="w-6 h-6 text-muted" />
                    </button>
                </div>

                <div className="p-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input
                            type="text"
                            placeholder="Buscar idioma..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-background/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder:text-muted/50"
                        />
                    </div>
                </div>

                <div className="overflow-y-auto flex-1 p-2 space-y-1">
                    {filtered.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => onSelect(lang.code)}
                            className={clsx(
                                "w-full flex items-center justify-between p-4 rounded-xl transition-all",
                                currentLang === lang.code
                                    ? "bg-primary/20 border border-primary/50"
                                    : "hover:bg-white/5 border border-transparent"
                            )}
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-2xl">{lang.flag}</span>
                                <span className={clsx("font-medium", currentLang === lang.code ? "text-primary" : "text-text")}>
                                    {lang.name}
                                </span>
                            </div>
                            {currentLang === lang.code && <Check className="w-5 h-5 text-primary" />}
                        </button>
                    ))}
                    {filtered.length === 0 && (
                        <div className="text-center py-8 text-muted">
                            No se encontraron idiomas
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LanguageSelector;
