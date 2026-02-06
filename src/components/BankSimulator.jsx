import React, { useState, useEffect } from 'react';
import { Share2 } from 'lucide-react';

const BankSimulator = ({ onNewNotification }) => {
    const [active, setActive] = useState(false);

    useEffect(() => {
        let interval;
        if (active) {
            interval = setInterval(() => {
                // Random bank transaction generator
                const places = ['Starbucks', 'Uber Trip', 'Oxxo', 'Netflix', 'Spotify', 'Amazon MX', 'Gasolinera Shell'];
                const amounts = [50, 99, 120, 200, 500, 1500, 45.50];
                const place = places[Math.floor(Math.random() * places.length)];
                const amount = amounts[Math.floor(Math.random() * amounts.length)];

                const mockSMS = `Retiro aprobado $${amount} en ${place}. Saldo actual $5,000.`;
                onNewNotification(mockSMS);
            }, 8000); // New mock transaction every 8 seconds
        }
        return () => clearInterval(interval);
    }, [active]);

    if (!active) {
        return (
            <button
                onClick={() => {
                    const confirm = window.confirm("⚠️ MODO DEMOSTRACIÓN\n\nLas Web Apps no pueden leer SMS reales por privacidad de Apple/Google.\n\n¿Quieres activar el 'Simulador de Banco' para ver cómo funcionaría la detección automática?");
                    if (confirm) setActive(true);
                }}
                className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm shadow-lg flex items-center justify-center gap-2"
            >
                <Share2 className="w-4 h-4" />
                Activar Lectura Automática (Demo)
            </button>
        );
    }

    return (
        <div className="w-full py-3 bg-green-600 text-white rounded-xl font-bold text-sm shadow-lg flex items-center justify-center gap-2 animate-pulse cursor-pointer" onClick={() => setActive(false)}>
            <div className="w-2 h-2 bg-white rounded-full animate-ping" />
            Escuchando SMS del Banco...
        </div>
    );
};

export default BankSimulator;
