import React from 'react';
import { Link } from 'react-router-dom';
import { Music, ListMusic, Settings, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HomePage: React.FC = () => {
  const { cifras } = useApp();
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Bem-vindo</h2>
        <p className="text-slate-600 dark:text-slate-400">
          Gerencie suas cifras e repertórios para celebrações.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <Link to="/biblioteca" className="group relative bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-transparent hover:border-app-primary">
          <div className="absolute top-4 right-4 bg-blue-100 dark:bg-blue-900 p-3 rounded-full text-app-primary">
            <Music size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-4 group-hover:text-app-primary transition">Biblioteca de Cifras</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
             {cifras.length > 0 
                ? `${cifras.length} cifras sincronizadas.` 
                : 'Nenhuma cifra. Clique para configurar.'}
          </p>
        </Link>

        <Link to="/listas" className="group relative bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-transparent hover:border-app-primary">
          <div className="absolute top-4 right-4 bg-green-100 dark:bg-green-900 p-3 rounded-full text-green-600 dark:text-green-400">
            <ListMusic size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-4 group-hover:text-app-primary transition">Minhas Listas</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Crie repertórios para missas e eventos específicos.</p>
        </Link>
      </div>

      <div className="flex justify-center">
        <Link to="/configuracoes" className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition">
          <Settings size={18} />
          <span>Configurações & Sincronização</span>
        </Link>
      </div>
    </div>
  );
};