import React from 'react';
import { useApp } from '../../context/AppContext';
import { Loader2 } from 'lucide-react';

export const LoadingOverlay: React.FC = () => {
  const { loading } = useApp();

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-2xl flex flex-col items-center gap-4">
        <Loader2 className="animate-spin text-app-primary" size={48} />
        <span className="text-slate-800 dark:text-slate-200 font-medium">Carregando...</span>
      </div>
    </div>
  );
};
