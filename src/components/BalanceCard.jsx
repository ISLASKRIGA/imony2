import React from 'react';
import { ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';

const BalanceCard = ({ total, income, expenses, currentFilter, onFilter }) => {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            minimumFractionDigits: 2
        }).format(amount);
    };

    return (
        <div className="flex flex-col items-center pt-4 pb-8 relative z-20">
            <div className="text-left w-full mb-1">
                <span className="text-sm text-muted font-medium ml-1">Total</span>
            </div>

            {/* Big Balance */}
            <div className="relative flex items-baseline justify-center w-full mb-6">
                <h1 className="text-6xl font-black text-text tracking-tighter">
                    {new Intl.NumberFormat('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(total)}
                </h1>
                <span className="text-2xl text-muted font-light ml-1 absolute top-2 right-4">$</span>
            </div>

            {/* Income/Expense Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 w-full mb-8">
                {/* Expenses Pill (Red) */}
                <div className="bg-[#FF453A] text-white px-5 py-2.5 rounded-full flex items-center shadow-lg shadow-red-500/20">
                    <span className="text-lg font-bold">
                        - {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 }).format(expenses)}
                    </span>
                </div>

                {/* Income Pill (White/Gray) */}
                <div className="bg-white border border-gray-200 text-text px-5 py-2.5 rounded-full flex items-center shadow-sm">
                    <span className="text-lg font-bold">
                        + {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 }).format(income)}
                    </span>
                </div>
            </div>

            {/* Filters (Mock functionality for UI match) */}
            <div className="flex items-center gap-3 w-full overflow-x-auto no-scrollbar pb-2">
                <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl transition-colors shrink-0">
                    <span className="text-sm font-bold text-gray-700">Este mes</span>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl transition-colors shrink-0">
                    <span className="text-sm text-gray-500">en</span>
                    <span className="text-sm font-bold text-gray-700">Mi Cartera</span>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>
            </div>
        </div>
    );
};

export default BalanceCard;
