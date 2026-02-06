import React, { useRef } from 'react';
import { X, ChevronRight, Edit3, Tag, Repeat, FileSpreadsheet, Share2, Download, Upload, PlusCircle, BarChart2, Zap } from 'lucide-react';
import { clsx } from 'clsx';

const MenuItem = ({ icon: Icon, color, title, subtitle, onClick, toggle, checked, badge }) => (
    <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 hover:bg-black/5 transition-colors active:scale-[0.99]"
    >
        <div className="flex items-center gap-4">
            <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center", color)}>
                <Icon className="w-5 h-5 text-gray-700" />
            </div>
            <div className="text-left">
                <p className="font-semibold text-text text-[15px]">{title}</p>
                {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
            </div>
        </div>

        <div className="flex items-center gap-3">
            {badge && (
                <span className="bg-gray-200 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{badge}</span>
            )}

            {toggle ? (
                <div className={clsx("w-12 h-7 rounded-full p-1 transition-colors duration-300", checked ? "bg-green-500" : "bg-gray-300")}>
                    <div className={clsx("w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300", checked ? "translate-x-5" : "translate-x-0")} />
                </div>
            ) : (
                <ChevronRight className="w-5 h-5 text-gray-300" />
            )}
        </div>
    </button>
);

const SettingsSheet = ({ onClose, onExportCSV, onImportCSV, showIncome, onToggleIncome, showAccumulated, onToggleAccumulated, onActivateSimulator }) => {
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            onImportCSV(file);
        }
    };

    const handleAlert = (feature) => {
        alert(`La función "${feature}" estará disponible próximamente.`);
    }

    return (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
            {/* Hidden File Input */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".csv"
                className="hidden"
            />

            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Sheet */}
            <div className="bg-[#F2F2F7] w-full rounded-t-[32px] overflow-hidden relative z-10 animate-slide-up max-h-[90vh] flex flex-col">
                {/* Handle */}
                <div className="w-full flex justify-center pt-3 pb-2 bg-white cursor-grab active:cursor-grabbing" onClick={onClose}>
                    <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
                </div>

                {/* Header */}
                <div className="bg-white px-6 pb-6 pt-2 flex items-center justify-between border-b border-gray-100">
                    <div>
                        <h2 className="text-2xl font-bold text-text">Configuración</h2>
                        <p className="text-sm text-muted">Ajustes generales</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto no-scrollbar pb-10">
                    <div className="p-4 space-y-4">
                        {/* Section 1: Content */}
                        <div>
                            <p className="px-4 mb-2 text-xs font-semibold text-muted uppercase tracking-wider">Contenido</p>
                            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                                <MenuItem
                                    icon={Edit3} color="bg-yellow-100"
                                    title="Editar categorías"
                                    subtitle="En tu lista actual"
                                    onClick={() => handleAlert("Editar categorías")}
                                />
                                <div className="h-px bg-gray-100 mx-4" />
                                <MenuItem
                                    icon={Tag} color="bg-blue-100"
                                    title="Editar etiquetas"
                                    subtitle="Administrar tags"
                                    onClick={() => handleAlert("Editar etiquetas")}
                                />
                            </div>
                        </div>

                        {/* Section 2: Data */}
                        <div>
                            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                                <MenuItem
                                    icon={Repeat} color="bg-indigo-100"
                                    title="Transacciones recurrentes"
                                    onClick={() => handleAlert("Recurrentes")}
                                />
                                <div className="h-px bg-gray-100 mx-4" />
                                <MenuItem
                                    icon={FileSpreadsheet} color="bg-orange-100"
                                    title="Tus listas"
                                    badge="1"
                                    onClick={() => handleAlert("Tus listas")}
                                />
                                <div className="h-px bg-gray-100 mx-4" />
                                <MenuItem
                                    icon={Share2} color="bg-red-100"
                                    title="Compartir lista"
                                    subtitle="Solo usuarios Premium"
                                    onClick={() => handleAlert("Compartir")}
                                />
                            </div>
                        </div>

                        {/* Section 3: Import/Export */}
                        <div>
                            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                                <MenuItem
                                    icon={Download} color="bg-green-100"
                                    title="Exportar CSV"
                                    onClick={onExportCSV}
                                />
                                <div className="h-px bg-gray-100 mx-4" />
                                <MenuItem
                                    icon={Upload} color="bg-purple-100"
                                    title="Importar CSV"
                                    subtitle="Trae tus datos de otros bancos"
                                    onClick={() => fileInputRef.current.click()}
                                />
                            </div>
                        </div>

                        {/* Section 4: Display Options */}
                        <div>
                            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                                <MenuItem
                                    icon={PlusCircle} color="bg-gray-100"
                                    title="Mostrar ingresos"
                                    toggle={true}
                                    checked={showIncome}
                                    onClick={onToggleIncome}
                                />
                                <div className="h-px bg-gray-100 mx-4" />
                                <MenuItem
                                    icon={BarChart2} color="bg-gray-100"
                                    title="Acumulado mensual"
                                    subtitle="Ver total de todos los meses"
                                    toggle={true}
                                    checked={showAccumulated}
                                    onClick={onToggleAccumulated}
                                />
                            </div>
                        </div>

                        {/* Section 5: Experimental */}
                        <div>
                            <p className="px-4 mb-2 mt-4 text-xs font-semibold text-muted uppercase tracking-wider">Experimental</p>
                            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                                <MenuItem
                                    icon={Zap} color="bg-gray-800"
                                    title="Modo Demo: Simulador de Banco"
                                    subtitle="Recibe notificaciones falsas para probar"
                                    onClick={() => {
                                        onActivateSimulator(true);
                                        onClose();
                                    }}
                                />
                            </div>
                        </div>

                        {/* PRO BANNER */}
                        <div className="mx-2 mt-6 p-4 bg-gradient-to-r from-gray-900 to-black rounded-2xl flex items-center justify-between shadow-xl shadow-black/20">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
                                    <Zap className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-white font-bold">IMony Pro</p>
                                    <p className="text-white/60 text-xs">Desbloquea todo el potencial</p>
                                </div>
                            </div>
                            <button onClick={() => handleAlert("Planes Pro")} className="px-4 py-2 bg-white text-black font-bold rounded-lg text-sm hover:scale-105 transition-transform">
                                Ver Planes
                            </button>
                        </div>

                        <p className="text-center text-xs text-muted mt-6">Version 2.4.1 (Build 405)</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsSheet;
