import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gas } from '../services/gasClient';
import { useApp } from '../context/AppContext';
import { ChevronLeft, Download, Archive, Loader2 } from 'lucide-react';
import { Lista } from '../../types';

export const RecuperarListasPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast, saveLista } = useApp();
  const [activeTab, setActiveTab] = useState<'public' | 'archived'>('public');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    setItems([]);
    try {
      const method = activeTab === 'public' ? 'listSharedLists' : 'listArchivedLists';
      const data = await gas(method);
      setItems(data || []);
    } catch (e) {
      addToast('Erro ao buscar listas no servidor', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  const handleImport = async (item: any) => {
    // If it's a full list object already (mock), save direct. 
    // If it's a file ref, fetch content.
    try {
      addToast('Importando...', 'info');
      // In real scenario, might need 'getSharedList(id)'
      // Mock returns full object for simplicity
      const lista: Lista = {
         ...item, 
         id: item.id || `imported-${Date.now()}` // Ensure distinct ID if needed
      };
      saveLista(lista);
      addToast('Lista importada com sucesso!', 'success');
    } catch (e) {
      addToast('Erro ao importar', 'error');
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/listas')} className="p-2 -ml-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full">
          <ChevronLeft size={24} className="text-slate-700 dark:text-slate-300" />
        </button>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Recuperar Listas</h2>
      </div>

      <div className="flex gap-2 mb-6 border-b border-slate-200 dark:border-slate-700">
        <button
          className={`px-4 py-2 font-medium border-b-2 transition ${activeTab === 'public' ? 'border-app-primary text-app-primary' : 'border-transparent text-slate-500'}`}
          onClick={() => setActiveTab('public')}
        >
          Publicadas / Compartilhadas
        </button>
        <button
          className={`px-4 py-2 font-medium border-b-2 transition ${activeTab === 'archived' ? 'border-app-primary text-app-primary' : 'border-transparent text-slate-500'}`}
          onClick={() => setActiveTab('archived')}
        >
          Arquivadas
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="animate-spin text-app-primary" size={32} />
        </div>
      ) : (
        <div className="space-y-3">
          {items.length === 0 ? (
            <p className="text-slate-500 py-8 text-center">Nenhuma lista encontrada nesta categoria.</p>
          ) : (
            items.map((item, idx) => (
              <div key={item.id || idx} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">{item.nome}</h4>
                  <p className="text-sm text-slate-500">{item.descricao || 'Sem descrição'} • {new Date(item.dataCriacao).toLocaleDateString()}</p>
                </div>
                <button 
                  onClick={() => handleImport(item)}
                  className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium"
                >
                  <Download size={16} /> Importar
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
