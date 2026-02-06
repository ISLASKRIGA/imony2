import React, { useState, useEffect } from 'react';
import { Mic, ArrowRight, Settings, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import useSpeechRecognition from '../../hooks/useSpeechRecognition';
import LanguageSelector from '../LanguageSelector.jsx';
import { LANGUAGES } from '../../utils/parser';

const VoiceOnboarding = ({ onNext, currentLang, setLang }) => {
    const [step, setStep] = useState('initial'); // initial, listening, success
    const [feedbackText, setFeedbackText] = useState('');
    const [showLangSelector, setShowLangSelector] = useState(false);

    const handleResult = (text) => {
        if (text) {
            setFeedbackText(text);
            setStep('success');
        }
    };

    const { isListening, startListening, transcript, error } = useSpeechRecognition(handleResult, currentLang);

    const selectedLangObj = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];

    useEffect(() => {
        if (isListening) {
            setStep('listening');
        } else if (step === 'listening' && !transcript) {
            setStep('initial');
        }
    }, [isListening, transcript, step]);

    return (
        <div className="min-h-screen bg-background text-text p-6 flex flex-col items-center justify-between animate-fade-in relative overflow-hidden">

            {showLangSelector && (
                <LanguageSelector
                    currentLang={currentLang}
                    onClose={() => setShowLangSelector(false)}
                    onSelect={(code) => { setLang(code); setShowLangSelector(false); }}
                />
            )}

            <div className="w-full pt-8 z-10 text-center">
                <h1 className="text-3xl font-bold text-white mb-2">Entrada de voz</h1>
                <p className="text-muted">Agrega transacciones con tu voz automáticamente</p>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center w-full z-10 relative">

                {/* Concentric Circles Animation */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className={clsx("absolute w-64 h-64 rounded-full transition-all duration-1000 opacity-20", step !== 'initial' ? "bg-primary scale-150 animate-pulse-slow" : "bg-surface/50 scale-100")} />
                    <div className={clsx("absolute w-48 h-48 rounded-full transition-all duration-1000 opacity-30", step !== 'initial' ? "bg-primary scale-125 animate-pulse-slow delay-75" : "bg-surface/50 scale-100")} />
                    <div className={clsx("absolute w-32 h-32 rounded-full transition-all duration-1000 opacity-40", step !== 'initial' ? "bg-primary scale-110 animate-pulse-slow delay-150" : "bg-surface/50 scale-100")} />
                </div>

                {/* Floating Tooltip Example */}
                <div className={clsx(
                    "absolute top-[25%] transition-all duration-500 transform",
                    step === 'initial' ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                )}>
                    <div className="bg-surface border border-white/10 px-4 py-2 rounded-xl shadow-xl">
                        <span className="text-sm font-medium">Di: "Compra de 500"</span>
                    </div>
                </div>

                {/* Mic Button */}
                <button
                    onClick={startListening}
                    className={clsx(
                        "relative w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 z-20",
                        step === 'success' ? "bg-green-500 shadow-green-500/50" :
                            step === 'listening' ? "bg-red-500 scale-110 shadow-red-500/50" : "bg-gradient-to-br from-[#FF8E53] to-[#FF6B6B] shadow-[#FF6B6B]/40 hover:scale-105"
                    )}
                >
                    <Mic className="w-10 h-10 text-white" />

                    {/* Ripple when listening */}
                    {step === 'listening' && (
                        <span className="absolute inset-0 rounded-full border-4 border-red-500/30 animate-ping" />
                    )}
                </button>

                {/* Feedback Text */}
                <div className="mt-12 text-center h-12 px-4">
                    {error ? (
                        <p className="text-red-400 font-medium text-sm animate-pulse">{error}</p>
                    ) : step === 'listening' ? (
                        <p className="text-primary animate-pulse font-medium">Escuchando ({selectedLangObj.name})...</p>
                    ) : step === 'success' ? (
                        <div className="flex flex-col items-center gap-1 animate-slide-up">
                            <p className="text-green-400 font-medium text-lg">¡Entendido!</p>
                            <p className="text-muted text-sm line-clamp-2">{feedbackText}</p>
                        </div>
                    ) : (
                        <p className="text-muted/50 text-sm">Toca el micrófono para probar</p>
                    )}
                </div>

            </div>

            <div className="w-full z-10 space-y-4">
                {/* Language Selector */}
                <button
                    onClick={() => setShowLangSelector(true)}
                    className="flex items-center gap-3 bg-surface/50 border border-white/5 p-3 rounded-2xl w-full hover:bg-surface transition-colors text-left"
                >
                    <div className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-xl">
                        {selectedLangObj.flag}
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-muted">Idioma de voz</p>
                        <p className="text-sm font-medium text-white">{selectedLangObj.name}</p>
                    </div>
                    <div className="px-3">
                        <ChevronDown className="w-5 h-5 text-muted" />
                    </div>
                </button>

                <button
                    onClick={onNext}
                    className="w-full btn-primary group"
                >
                    <span>{step === 'success' ? 'Empezar' : 'Omitir prueba'}</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    );
};

export default VoiceOnboarding;
