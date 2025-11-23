import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, ChevronLeft, WifiOff, Settings, RefreshCw } from 'lucide-react';
import clsx from 'clsx';

export const BibliotecaPage: React.FC = () => {
  const { cifras, offlineCifraIds, toggleOfflineCifra, syncDrive, loading } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filteredCifras = useMemo(() => {
    const lower = search.toLowerCase();
    return cifras.filter(c => 
      c.nome.toLowerCase().includes(lower) || 
      c.meta?.tags?.some(t => t.toLowerCase().includes(lower))
    );
  }, [cifras, search]);

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl pb-24">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-2 -ml-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full">
            <ChevronLeft size={24} className="text-slate-700 dark:text-slate-300" />
          </button>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Biblioteca</h2>
        </div>
        
        {/* Atalho rápido para sync na biblioteca */}
        <button 
          onClick={syncDrive} 
          disabled={loading}
          className="p-2 text-slate-500 hover:text-app-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
          title="Sincronizar agora"
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Buscar por nome ou tag..."
          className="w-full pl-10 pr-4 py-3 rounded-xl border-none bg-white dark:bg-slate-800 shadow-sm focus:ring-2 focus:ring-app-primary text-slate-800 dark:text-slate-100"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3">
        {cifras.length === 0 ? (
          <div className="text-center py-12 px-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-dashed border-slate-300 dark:border-slate-700">
            <div className="inline-block p-4 bg-slate-100 dark:bg-slate-700 rounded-full mb-4">
              <Settings size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">Biblioteca Vazia</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-xs mx-auto">
              Você ainda não sincronizou suas cifras ou não configurou a pasta do Drive.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                to="/configuracoes" 
                className="px-5 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 rounded-lg font-medium text-slate-800 dark:text-slate-200"
              >
                1. Configurar Pasta
              </Link>
              <button 
                onClick={syncDrive}
                disabled={loading}
                className="px-5 py-2 bg-app-primary hover:bg-blue-600 text-white rounded-lg font-medium flex items-center justify-center gap-2"
              >
                {loading ? <RefreshCw className="animate-spin" size={18} /> : <RefreshCw size={18} />}
                2. Sincronizar
              </button>
            </div>
          </div>
        ) : filteredCifras.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
            Nenhuma cifra encontrada para "{search}".
          </div>
        ) : (
          filteredCifras.map(cifra => {
            const isOffline = offlineCifraIds.includes(cifra.id);
            return (
              <div key={cifra.id} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm flex items-center gap-3 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition">
                <div 
                  className="flex-1 cursor-pointer"
                  onClick={() => navigate(`/cifra/${cifra.id}`)}
                >
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-lg">{cifra.nome}</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {cifra.meta?.categorias?.map(cat => (
                      <span key={cat} className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-600">
                        {cat}
                      </span>
                    ))}
                    {cifra.meta?.tom && (
                      <span className="text-xs border border-slate-200 dark:border-slate-700 text-slate-500 px-2 py-0.5 rounded-md">
                        Tom: {cifra.meta.tom}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleOfflineCifra(cifra.id);
                    }}
                    className={clsx(
                      "p-3 rounded-full transition",
                      isOffline ? "text-green-600 bg-green-50 dark:bg-green-900/30" : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                    )}
                    title={isOffline ? "Disponível offline" : "Salvar offline"}
                  >
                    <WifiOff size={20} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};