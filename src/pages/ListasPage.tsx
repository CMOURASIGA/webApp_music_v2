import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Plus, FolderOpen, Trash2, WifiOff, ChevronRight, ChevronLeft } from 'lucide-react';
import clsx from 'clsx';

export const ListasPage: React.FC = () => {
  const { listas, deleteLista, toggleOfflineLista, offlineListIds } = useApp();
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-2 -ml-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full">
            <ChevronLeft size={24} className="text-slate-700 dark:text-slate-300" />
          </button>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Minhas Listas</h2>
        </div>
        <Link 
          to="/listas/nova"
          className="bg-app-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium shadow-md transition"
        >
          <Plus size={20} />
          Nova Lista
        </Link>
      </div>

      {listas.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-dashed border-slate-300 dark:border-slate-700">
          <FolderOpen size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-slate-500 dark:text-slate-400">Nenhuma lista criada.</p>
          <Link to="/listas/nova" className="text-app-primary font-medium hover:underline mt-2 inline-block">
            Criar minha primeira lista
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {listas.map(lista => {
             const isOffline = offlineListIds.includes(lista.id);
             return (
              <div key={lista.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition group relative">
                <div 
                  className="cursor-pointer" 
                  onClick={() => navigate(`/listas/${lista.id}`)}
                >
                  <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-1">{lista.nome}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                    {lista.cifras.length} {lista.cifras.length === 1 ? 'música' : 'músicas'}
                    {lista.descricao && ` • ${lista.descricao}`}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex gap-1">
                    <button 
                      onClick={() => toggleOfflineLista(lista.id)}
                      className={clsx(
                        "p-2 rounded-lg transition",
                        isOffline ? "text-green-600 bg-green-50 dark:bg-green-900/20" : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                      )}
                      title="Disponível Offline"
                    >
                      <WifiOff size={18} />
                    </button>
                    <button 
                      onClick={() => {
                        if(window.confirm('Excluir esta lista?')) deleteLista(lista.id);
                      }}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
                      title="Excluir Lista"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => navigate(`/listas/${lista.id}`)}
                    className="flex items-center text-app-primary font-medium text-sm hover:underline"
                  >
                    Abrir <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      <div className="mt-8 text-center">
         <Link to="/listas/recuperar" className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 text-sm font-medium">
            Recuperar listas arquivadas ou compartilhadas
         </Link>
      </div>
    </div>
  );
};
