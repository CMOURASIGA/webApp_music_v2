import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { v4 as uuidv4 } from 'uuid';
import { ChevronLeft, Save, Search, Check, Music } from 'lucide-react';
import { Lista } from '../../types';
import clsx from 'clsx';

export const NovaListaPage: React.FC = () => {
  const { cifras, saveLista } = useApp();
  const navigate = useNavigate();
  
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');

  const filteredCifras = useMemo(() => {
    return cifras.filter(c => c.nome.toLowerCase().includes(search.toLowerCase()));
  }, [cifras, search]);

  const handleSave = () => {
    if (!nome.trim()) return alert('Nome da lista é obrigatório');
    
    const novaLista: Lista = {
      id: uuidv4(),
      nome,
      descricao,
      dataCriacao: new Date().toISOString(),
      cifras: Array.from(selectedIds).map((id: string, index) => ({
        cifraId: id,
        ordem: index
      }))
    };
    
    saveLista(novaLista);
    navigate('/listas');
  };

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl pb-32">
      {/* Header Fixo */}
      <div className="flex items-center justify-between mb-6 sticky top-0 bg-slate-50/95 dark:bg-slate-900/95 backdrop-blur-sm py-4 z-20 border-b dark:border-slate-800 -mx-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/listas')} className="p-2 -ml-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full">
            <ChevronLeft size={24} className="text-slate-700 dark:text-slate-300" />
          </button>
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 leading-tight">Nova Lista</h2>
            <span className="text-xs text-slate-500">{selectedIds.size} músicas selecionadas</span>
          </div>
        </div>
        <button 
          onClick={handleSave}
          className="bg-app-primary hover:bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg flex items-center gap-2 font-bold shadow-md transition transform active:scale-95"
        >
          <Save size={18} />
          <span className="hidden sm:inline">Salvar Lista</span>
          <span className="sm:hidden">Salvar</span>
        </button>
      </div>

      {/* Formulário Dados da Lista */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm mb-8 border border-slate-100 dark:border-slate-700">
        <div className="mb-4">
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Nome da Lista *</label>
          <input 
            type="text" 
            className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-app-primary outline-none"
            placeholder="Ex: Missa de Domingo - Tempo Comum"
            value={nome}
            onChange={e => setNome(e.target.value)}
            autoFocus
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Descrição (Opcional)</label>
          <input 
            type="text" 
            className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-app-primary outline-none"
            placeholder="Ex: Comemoração especial..."
            value={descricao}
            onChange={e => setDescricao(e.target.value)}
          />
        </div>
      </div>

      {/* Área de Seleção */}
      <div className="mb-4">
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <Music size={20} className="text-app-primary" />
          Escolher Repertório
        </h3>
        
        <div className="relative mb-4 sticky top-[80px] z-10">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Pesquisar cifra para adicionar..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-black/20 focus:ring-2 focus:ring-app-primary outline-none text-slate-800 dark:text-slate-100"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          {cifras.length === 0 ? (
            <div className="text-center p-8 text-slate-400">
               Nenhuma cifra na biblioteca. Vá em configurações para sincronizar.
            </div>
          ) : filteredCifras.length === 0 ? (
             <div className="text-center p-4 text-slate-400">Nenhuma música encontrada com esse nome.</div>
          ) : (
            filteredCifras.map(c => {
              const isSelected = selectedIds.has(c.id);
              return (
                <div 
                  key={c.id} 
                  className={clsx(
                    "p-4 rounded-xl flex items-center gap-4 cursor-pointer border transition-all duration-200 group",
                    isSelected 
                      ? "bg-blue-50 dark:bg-blue-900/30 border-blue-500 shadow-md" 
                      : "bg-white dark:bg-slate-800 border-transparent hover:border-slate-300 dark:hover:border-slate-600 shadow-sm"
                  )}
                  onClick={() => toggleSelect(c.id)}
                >
                  <div className={clsx(
                    "w-6 h-6 rounded-md border flex items-center justify-center transition-colors shrink-0",
                    isSelected 
                      ? "bg-blue-500 border-blue-500 text-white" 
                      : "border-slate-300 dark:border-slate-600 group-hover:border-blue-400"
                  )}>
                    {isSelected && <Check size={14} strokeWidth={4} />}
                  </div>
                  <div className="flex-1">
                     <span className={clsx("font-medium block", isSelected ? "text-blue-900 dark:text-blue-100" : "text-slate-800 dark:text-slate-100")}>
                        {c.nome}
                     </span>
                     {c.meta?.tom && (
                       <span className="text-xs text-slate-500 dark:text-slate-400">Tom: {c.meta.tom}</span>
                     )}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
      
      {/* Botão Flutuante Contador (Mobile) */}
      {selectedIds.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl z-30 flex items-center gap-3 animate-fade-in-up md:hidden">
           <span className="font-bold">{selectedIds.size} selecionadas</span>
           <div className="h-4 w-px bg-slate-600"></div>
           <button onClick={handleSave} className="font-bold text-blue-400">Salvar</button>
        </div>
      )}
    </div>
  );
};