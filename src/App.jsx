import React, { useState, useEffect } from 'react';
import { Mic, Plus, MicOff, Settings, Globe, Crown, Zap } from 'lucide-react';
import BalanceCard from './components/BalanceCard';
import TransactionItem from './components/TransactionItem';
import useSpeechRecognition from './hooks/useSpeechRecognition';
import { parseTransaction, LANGUAGES } from './utils/parser';
import LanguageSelector from './components/LanguageSelector.jsx';
import CategoryGraph from './components/CategoryGraph';
import BankSimulator from './components/BankSimulator';

// Onboarding & Premium Components
import CategorySelection from './components/onboarding/CategorySelection';
import VoiceOnboarding from './components/onboarding/VoiceOnboarding';
import SubscriptionScreen from './components/SubscriptionScreen';

function App() {
  const [loading, setLoading] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(0); // 0: Loading, 1: Categories, 2: Voice, 3: App
  const [isPremium, setIsPremium] = useState(false);
  const [currentLang, setCurrentLang] = useState('es-MX');
  const [demoMode, setDemoMode] = useState(false); // For Bank Simulator

  /* ----- PERSISTENCE & INIT ----- */
  useEffect(() => {
    const hasOnboarded = localStorage.getItem('imony_onboarded');
    const savedLang = localStorage.getItem('imony_lang');
    const premiumStatus = localStorage.getItem('imony_premium') === 'true';

    if (savedLang) setCurrentLang(savedLang);
    if (premiumStatus) setIsPremium(true);

    if (hasOnboarded) {
      setOnboardingStep(3);
    } else {
      setTimeout(() => setOnboardingStep(1), 800);
    }
    setLoading(false);
  }, []);

  const handleSetLang = (lang) => {
    setCurrentLang(lang);
    localStorage.setItem('imony_lang', lang);
  };

  const completeOnboarding = () => {
    localStorage.setItem('imony_onboarded', 'true');
    setOnboardingStep(3);
  };

  const handleSubscribe = () => {
    // Simulate payment processing
    // In a real app, this would be a call to Stripe/RevenueCat
    const verified = window.confirm("Simulando pago exitoso con Stripe...\n\n¿Autorizar $49.00?");
    if (verified) {
      setIsPremium(true);
      localStorage.setItem('imony_premium', 'true');
      alert("¡Bienvenido a IMony Pro!");
    }
  };

  /* ----- APP DATA ----- */
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('imony_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('imony_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const [lastTranscript, setLastTranscript] = useState('');
  const [viewFilter, setViewFilter] = useState('all'); // 'all', 'income', 'expense'
  const [showLangSelector, setShowLangSelector] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Settings States
  const [showIncome, setShowIncome] = useState(true);
  const [showAccumulated, setShowAccumulated] = useState(false);

  // --- Handlers for Settings ---
  const toggleIncome = () => {
    setShowIncome(!showIncome);
    // If we hide income, maybe force filter to expense if we were on 'income' or 'all'?
    // For now purely visual toggle state, but let's make it affect list
  };

  const toggleAccumulated = () => setShowAccumulated(!showAccumulated);

  const handleExportCSV = () => {
    // Generate CSV content
    const headers = ['ID', 'Fecha', 'Tipo', 'Categoría', 'Monto'];
    const rows = transactions.map(t => [
      t.id,
      new Date(t.date).toLocaleDateString(),
      t.type,
      t.category,
      t.amount
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'imony_transacciones.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowSettings(false);
  };

  const handleImportCSV = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split('\n').filter(l => l.trim() !== '');
      // Skip header index 0
      const newTransactions = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',');
        if (cols.length >= 5) {
          // Try parse
          // ID, Date, Type, Cat, Amount
          const amount = parseFloat(cols[4]);
          if (!isNaN(amount)) {
            newTransactions.push({
              id: Date.now() + Math.random(), // New IDs to avoid conflict
              date: new Date().toISOString(), // Simplified for demo, really should parse date string but formats vary
              type: cols[2].toLowerCase().includes('income') ? 'income' : 'expense',
              category: cols[3],
              amount: amount
            });
          }
        }
      }

      if (newTransactions.length > 0) {
        setTransactions(prev => [...newTransactions, ...prev]);
        alert(`Se importaron ${newTransactions.length} transacciones.`);
      } else {
        alert("No se pudieron leer transacciones válidas.");
      }
      setShowSettings(false);
    };
    reader.readAsText(file);
  };

  const handleVoiceResult = (text) => {
    // PREMIUM FEATURE CHECK
    // If not premium, maybe limit to 5 transactions or show paywall randomly?
    // Let's make it strict for demonstration: Voice is a Premium Feature (or show paywall after usage)
    if (!isPremium && transactions.length > 5) {
      setShowPaywall(true);
      return;
    }

    setLastTranscript(text);
    if (!text) return;

    setTimeout(() => {
      const result = parseTransaction(text);
      if (Array.isArray(result)) {
        // Add all new transactions
        setTransactions(prev => [...result, ...prev]);
        setLastTranscript('');
      } else if (result && result.amount > 0) {
        setTransactions(prev => [result, ...prev]);
        setLastTranscript('');
      }
    }, 1000);
  };

  const { isListening, startListening, error } = useSpeechRecognition(handleVoiceResult, currentLang);
  const selectedLangObj = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];

  const calculateBalance = () => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    return {
      income,
      expenses,
      total: income - expenses
    };
  };

  const { income, expenses, total } = calculateBalance();

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center p-4">
    <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
  </div>;

  /* ----- RENDER FLOW ----- */

  // 1. Onboarding
  if (onboardingStep === 1) return <CategorySelection onNext={() => setOnboardingStep(2)} />;
  if (onboardingStep === 2) return <VoiceOnboarding onNext={completeOnboarding} currentLang={currentLang} setLang={handleSetLang} />;

  // 2. Paywall Overlay (Global)
  if (showPaywall) {
    return <SubscriptionScreen onSubscribe={() => { handleSubscribe(); setShowPaywall(false); }} />;
  }

  // 3. Main Dashboard
  return (
    <div className="min-h-screen bg-background text-text p-6 relative overflow-hidden font-sans animate-fade-in">
      {/* Background Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

      {showLangSelector && (
        <LanguageSelector
          currentLang={currentLang}
          onClose={() => setShowLangSelector(false)}
          onSelect={(code) => { handleSetLang(code); setShowLangSelector(false); }}
        />
      )}

      {showSettings && (
        <SettingsSheet
          onClose={() => setShowSettings(false)}
          onExportCSV={handleExportCSV}
          onImportCSV={handleImportCSV}
          showIncome={showIncome}
          onToggleIncome={toggleIncome}
          showAccumulated={showAccumulated}
          onToggleAccumulated={toggleAccumulated}
          onActivateSimulator={setDemoMode}
        />
      )}

      <div className="max-w-md mx-auto relative z-10 pb-32">
        {/* BANK SIMULATOR (DEMO MODE) */}
        {demoMode && (
          <div className="mb-4">
            <BankSimulator onNewNotification={handleVoiceResult} />
          </div>
        )}

        {/* 1. Header (Minimal - Settings only) */}
        <header className="flex items-center justify-between mb-2 pt-2 px-2 relative z-50">
          <div className="flex items-center gap-2">
            {/* Could put Logo here, but reference is clean */}
            {isPremium && <span className="text-[10px] bg-gradient-to-r from-yellow-400 to-amber-600 text-white px-1.5 py-0.5 rounded-full font-bold">PRO</span>}
          </div>
          <button
            onClick={() => setShowSettings(true)}
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-gray-100 flex items-center justify-center hover:bg-white transition-colors shadow-sm"
          >
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </header>

        {/* 2. Top Section: Balance Card (Refactored) */}
        <BalanceCard
          total={total}
          income={income}
          expenses={expenses}
          currentFilter={viewFilter}
          onFilter={setViewFilter}
        />

        {/* 3. Middle Section: Graph */}
        <div className="mb-2">
          <CategoryGraph
            transactions={transactions}
            showAllMonthsDefault={showAccumulated}
          />
        </div>

        {/* 4. Bottom Section: Transactions List */}
        <div>
          {/* Date Header for Today (Mock) */}
          <div className="flex items-center gap-2 mb-4 px-2">
            <span className="bg-gray-100/80 text-gray-500 text-xs font-bold px-3 py-1 rounded-full">hoy</span>
          </div>

          <div className="space-y-4 px-1">
            {transactions.length === 0 ? (
              <div className="text-center text-muted py-8 text-sm">
                Sin transacciones recientes
              </div>
            ) : (
              transactions
                .filter(t => viewFilter === 'all' || t.type === viewFilter)
                .map(t => (
                  <TransactionItem key={t.id} transaction={t} />
                ))
            )}
          </div>
        </div>
      </div>

      {/* 5. Fixed Floating Action Buttons (Bottom Right) */}
      <div className="fixed bottom-8 right-6 flex flex-col items-end gap-4 z-50">

        {/* Secondary Action: Smart Paste (Zap) */}
        <button
          onClick={async () => {
            try {
              const text = await navigator.clipboard.readText();
              if (!text) return alert("Portapapeles vacío");
              const result = parseTransaction(text);
              if (Array.isArray(result) && result.length > 0) {
                setTransactions(prev => [...result, ...prev]);
                alert(`Detectadas ${result.length} transacciones.`);
              } else if (result && result.amount > 0) {
                setTransactions(prev => [result, ...prev]);
                alert("Transacción pegada.");
              } else {
                alert("No se detectó un gasto claro.");
              }
            } catch (e) {
              alert("Permiso denegado para leer portapapeles.");
            }
          }}
          className="w-12 h-12 bg-white text-gray-600 rounded-full shadow-lg border border-gray-100 flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
          title="Pegar del portapapeles"
        >
          <Zap className="w-5 h-5" />
        </button>

        {/* Primary Action: Microphone (Big Red Button) */}
        <button
          onClick={() => {
            if (!isPremium && transactions.length >= 5) {
              setShowPaywall(true);
            } else {
              startListening();
            }
          }}
          className={`
              w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300
              ${isListening ? 'bg-red-600 scale-110 shadow-red-500/50 animate-pulse' : 'bg-[#FF453A] hover:bg-[#ff5a50] shadow-red-500/40 active:scale-95'}
            `}
        >
          {isListening ? <MicOff className="w-8 h-8 text-white" /> : <Mic className="w-8 h-8 text-white" />}
        </button>
      </div>
    </div>
  );
}

export default App;
