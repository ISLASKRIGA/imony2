import React from 'react';
import { Check, Star, Shield, Zap, Lock } from 'lucide-react';

const SubscriptionScreen = ({ onSubscribe }) => {
    return (
        <div className="min-h-screen bg-background text-text flex flex-col relative overflow-hidden animate-fade-in">
            {/* Background Effects */}
            <div className="absolute top-[-20%] right-[-20%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="p-6 flex flex-col h-full z-10">
                <button className="self-end p-2 bg-surface/50 rounded-full backdrop-blur-md mb-4 hover:bg-surface transition-colors">
                    <Shield className="w-5 h-5 text-muted hover:text-white transition-colors" />
                </button>

                <div className="flex-1 flex flex-col items-center text-center mt-4">
                    <div className="w-20 h-20 bg-gradient-to-tr from-yellow-400 to-amber-600 rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-amber-500/20 rotate-3">
                        <Star className="w-10 h-10 text-white fill-white" />
                    </div>

                    <h1 className="text-4xl font-bold text-white mb-2">IMony Pro</h1>
                    <p className="text-muted text-lg mb-10">Desbloquea el poder total de tu voz y tus finanzas.</p>

                    <div className="w-full space-y-4 mb-8">
                        <FeatureItem text="Entrada de voz Ilimitada" />
                        <FeatureItem text="Análisis IA Avanzado (Ingresos vs Gastos)" />
                        <FeatureItem text="Sin publicidad" />
                        <FeatureItem text="Soporte Prioritario 24/7" />
                        <FeatureItem text="Sincronización en la Nube (Próximamente)" />
                    </div>
                </div>

                <div className="mt-auto space-y-4">
                    {/* Price Card */}
                    <div className="border border-primary/50 bg-primary/5 rounded-2xl p-4 flex items-center justify-between relative overflow-hidden group cursor-pointer hover:bg-primary/10 transition-colors">
                        <div className="absolute top-0 right-0 bg-primary text-[10px] font-bold px-2 py-1 rounded-bl-lg text-white">
                            MEJOR VALOR
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                                <div className="w-3 h-3 rounded-full bg-primary" />
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-white">Anual</p>
                                <p className="text-xs text-muted">Solo $49.00 / año</p>
                            </div>
                        </div>
                        <div>
                            <span className="text-xl font-bold text-white">$4.08</span>
                            <span className="text-xs text-muted">/mes</span>
                        </div>
                    </div>

                    <button
                        onClick={onSubscribe}
                        className="w-full py-4 bg-gradient-to-r from-primary to-green-400 rounded-xl font-bold text-white text-lg shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        <Zap className="w-5 h-5 fill-white" />
                        Desbloquear Premium
                    </button>

                    <p className="text-xs text-center text-muted/60 pb-4">
                        Cancela en cualquier momento. Términos y condiciones aplican.
                    </p>
                </div>
            </div>
        </div>
    );
};

const FeatureItem = ({ text }) => (
    <div className="flex items-center gap-4 p-3 bg-surface/50 border border-white/5 rounded-xl">
        <div className="p-1 bg-green-500/20 rounded-full">
            <Check className="w-4 h-4 text-green-500" />
        </div>
        <span className="text-sm font-medium text-white/90">{text}</span>
    </div>
);

export default SubscriptionScreen;
