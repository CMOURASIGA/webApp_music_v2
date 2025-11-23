import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Cifra, Lista, ToastMessage, ToastType } from '../../types';
import { getStoredItem, setStoredItem } from '../utils/localStorage';
import { gas } from '../services/gasClient';
import { v4 as uuidv4 } from 'uuid';

interface AppContextData {
  cifras: Cifra[];
  listas: Lista[];
  offlineCifraIds: string[];
  offlineListIds: string[];
  categorias: string[];
  loading: boolean;
  toasts: ToastMessage[];
  
  // Actions
  syncDrive: () => Promise<void>;
  addToast: (msg: string, type: ToastType) => void;
  removeToast: (id: string) => void;
  saveLista: (lista: Lista) => void;
  deleteLista: (id: string) => void;
  toggleOfflineCifra: (id: string) => Promise<void>;
  toggleOfflineLista: (id: string) => Promise<void>;
  updateCifraMeta: (cifraId: string, meta: any) => void;
  addCategoria: (cat: string) => void;
  removeCategoria: (cat: string) => void;
  setLoading: (loading: boolean) => void;
  reloadOfflineData: () => void;
}

const AppContext = createContext<AppContextData>({} as AppContextData);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cifras, setCifras] = useState<Cifra[]>([]);
  const [listas, setListas] = useState<Lista[]>([]);
  const [offlineCifraIds, setOfflineCifraIds] = useState<string[]>([]);
  const [offlineListIds, setOfflineListIds] = useState<string[]>([]);
  const [categorias, setCategorias] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Initialize from LocalStorage
  useEffect(() => {
    setCifras(getStoredItem('cifras_cache', []));
    setListas(getStoredItem('listas', []));
    setOfflineCifraIds(getStoredItem('offline_cifras', []));
    setOfflineListIds(getStoredItem('offline_lists', []));
    setCategorias(getStoredItem('categorias', ['Entrada', 'Ato Penitencial', 'Glória', 'Salmo', 'Aclamação', 'Ofertas', 'Santo', 'Comunhão', 'Final']));
  }, []);

  // Persist changes
  useEffect(() => setStoredItem('cifras_cache', cifras), [cifras]);
  useEffect(() => setStoredItem('listas', listas), [listas]);
  useEffect(() => setStoredItem('offline_cifras', offlineCifraIds), [offlineCifraIds]);
  useEffect(() => setStoredItem('offline_lists', offlineListIds), [offlineListIds]);
  useEffect(() => setStoredItem('categorias', categorias), [categorias]);

  const addToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = uuidv4();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  }, []);

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const syncDrive = async () => {
    setLoading(true);
    try {
      const metaFiles: any[] = await gas('getTextFilesMeta');
      
      // Merge with existing logic: Keep content if already exists, update meta
      setCifras(prev => {
        const newCifras = metaFiles.map(meta => {
          const existing = prev.find(p => p.id === meta.id);
          return {
            id: meta.id,
            nome: meta.nome,
            ultimaAtualizacao: meta.ultimaAtualizacao,
            conteudo: existing?.conteudo || '',
            meta: existing?.meta || { tags: [], tempo: '', tom: '', categorias: [] }
          };
        });
        return newCifras;
      });
      
      addToast('Sincronização concluída!', 'success');
    } catch (error) {
      console.error(error);
      addToast('Erro ao sincronizar com Google Drive', 'error');
    } finally {
      setLoading(false);
    }
  };

  const ensureCifraContent = async (cifraId: string) => {
    const cifra = cifras.find(c => c.id === cifraId);
    if (!cifra) throw new Error('Cifra não encontrada');
    
    if (!cifra.conteudo) {
       const content = await gas('getTextFileContent', cifraId);
       setCifras(prev => prev.map(c => c.id === cifraId ? { ...c, conteudo: content } : c));
    }
  };

  const toggleOfflineCifra = async (id: string) => {
    if (offlineCifraIds.includes(id)) {
      setOfflineCifraIds(prev => prev.filter(cid => cid !== id));
      addToast('Removido do offline', 'info');
    } else {
      setLoading(true);
      try {
        await ensureCifraContent(id);
        setOfflineCifraIds(prev => [...prev, id]);
        addToast('Salvo offline', 'success');
      } catch (e) {
        addToast('Erro ao baixar cifra', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleOfflineLista = async (listaId: string) => {
    if (offlineListIds.includes(listaId)) {
      setOfflineListIds(prev => prev.filter(lid => lid !== listaId));
      addToast('Lista removida do offline', 'info');
    } else {
      setLoading(true);
      try {
        const lista = listas.find(l => l.id === listaId);
        if (!lista) throw new Error('Lista não encontrada');
        
        // Ensure all songs in list have content
        for (const ref of lista.cifras) {
          await ensureCifraContent(ref.cifraId);
        }
        
        setOfflineListIds(prev => [...prev, listaId]);
        addToast('Lista disponível offline', 'success');
      } catch (e) {
        addToast('Erro ao baixar lista', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  const saveLista = (lista: Lista) => {
    setListas(prev => {
      const idx = prev.findIndex(l => l.id === lista.id);
      if (idx >= 0) {
        const newLists = [...prev];
        newLists[idx] = lista;
        return newLists;
      }
      return [...prev, lista];
    });
    addToast('Lista salva!', 'success');
  };

  const deleteLista = (id: string) => {
    setListas(prev => prev.filter(l => l.id !== id));
    addToast('Lista excluída', 'info');
  };

  const updateCifraMeta = (cifraId: string, meta: any) => {
    setCifras(prev => prev.map(c => c.id === cifraId ? { ...c, meta } : c));
    addToast('Metadados salvos', 'success');
  };

  const addCategoria = (cat: string) => setCategorias(prev => [...prev, cat]);
  const removeCategoria = (cat: string) => setCategorias(prev => prev.filter(c => c !== cat));

  const reloadOfflineData = () => {
    // Force reload from localstorage if needed, mostly handled by initial useEffect
  };

  return (
    <AppContext.Provider value={{
      cifras, listas, offlineCifraIds, offlineListIds, categorias, loading, toasts,
      syncDrive, addToast, removeToast, saveLista, deleteLista, toggleOfflineCifra, 
      toggleOfflineLista, updateCifraMeta, addCategoria, removeCategoria, setLoading, reloadOfflineData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
