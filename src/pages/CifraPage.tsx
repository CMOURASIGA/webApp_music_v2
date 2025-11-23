import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TransposeControls } from '../components/TransposeControls';
import { ChevronLeft, MoreVertical } from 'lucide-react';
import { processLine } from '../utils/chordTranspose';
import clsx from 'clsx';

export const CifraPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cifras, updateCifraMeta } = useApp();
  
  const [transpose, setTranspose] = useState(0);
  const [fontSize, setFontSize] = useState(16);
  const [showMetaModal, setShowMetaModal] = useState(false); // Simplification: Not full modal implementation for brevity, logic exists

  const cifra = cifras.find(c => c.id === id);

  useEffect(() => {
    // Keyboard shortcuts
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') setTranspose(t => t + 1);
      if (e.key === 'ArrowDown') setTranspose(t => t - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  if (!cifra) {
    return <div className="p-8 text-center">Cifra não encontrada. <button onClick={() => navigate(-1)} className="text-blue-500 underline">Voltar</button></div>;
  }

  const lines = (cifra.conteudo || '').split('\n');

  return (
    <div className="min-h-screen bg-app-dark flex flex-col">
      {/* Topbar */}
      <div className="bg-app-header text-white px-4 py-2 flex items-center justify-between shadow-lg sticky top-0 z-50">
        <div className="flex items-center gap-2 overflow-hidden">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-700 rounded-full">
            <ChevronLeft size={24} />
          </button>
          <div className="truncate">
             <h1 className="font-bold text-lg truncate">{cifra.nome}</h1>
             {cifra.meta?.tom && <span className="text-xs text-slate-400">Original: {cifra.meta.tom}</span>}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <TransposeControls value={transpose} onChange={setTranspose} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div 
          className="dark-mode-text text-slate-100 whitespace-pre font-mono leading-relaxed max-w-4xl mx-auto"
          style={{ fontSize: `${fontSize}px` }}
        >
          {lines.map((line, idx) => {
            const processed = processLine(line, transpose);
            // Highlight chords basic check for coloration
            const isChord = line.trim().length > 0 && processLine(line, 1) !== line; // Heuristic: if transposing changes it, it has chords
            
            return (
              <div key={idx} className={clsx("min-h-[1.2em]", { "text-app-accent font-bold": isChord })}>
                 {processed}
              </div>
            );
          })}
        </div>
        
        <div className="h-20" /> {/* Spacer for mobile navs */}
      </div>

      {/* Floating Controls for Font Size (Mobile convenience) */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2">
        <button 
           onClick={() => setFontSize(f => Math.min(f + 2, 32))} 
           className="bg-slate-700 text-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center font-bold"
        >
          A+
        </button>
        <button 
           onClick={() => setFontSize(f => Math.max(f - 2, 10))} 
           className="bg-slate-700 text-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center font-bold"
        >
          A-
        </button>
      </div>
    </div>
  );
};
