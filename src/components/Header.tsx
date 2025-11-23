import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const { syncDrive, loading } = useApp();
  const location = useLocation();

  // Ocultar header APENAS na tela de leitura de cifra e na leitura da lista (evento)
  // Mantém visível em /listas, /listas/nova, /biblioteca, etc.
  
  const isReadingCifra = location.pathname.startsWith('/cifra/');
  const isReadingListEvent = location.pathname.match(/^\/listas\/[a-zA-Z0-9-]+$/); // Matches /listas/UUID but not /listas/nova or /listas/recuperar
  
  if (isReadingCifra || (isReadingListEvent && location.pathname !== '/listas/nova' && location.pathname !== '/listas/recuperar')) {
     return null;
  }

  return (
    <header className="bg-app-header text-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <span className="text-2xl">🎵</span>
          <h1 className="text-xl font-bold tracking-tight">Cifras MISSA</h1>
        </Link>
        
        <button 
          onClick={syncDrive}
          disabled={loading}
          className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded-lg transition disabled:opacity-50 border border-slate-600"
          title="Sincronizar com Google Drive"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          <span className="hidden sm:inline font-medium">Sincronizar</span>
        </button>
      </div>
    </header>
  );
};