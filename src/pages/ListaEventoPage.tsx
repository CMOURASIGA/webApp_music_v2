import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TransposeControls } from '../components/TransposeControls';
import { processLine } from '../utils/chordTranspose';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import clsx from 'clsx';

export const ListaEventoPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { listas, cifras } = useApp();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transpose, setTranspose] = useState(0);
  const [fontSize, setFontSize] = useState(18); // Larger default for live view

  const lista = listas.find(l => l.id === id);
  
  if (!lista || lista.cifras.length === 0) {
    return <div className="p-8 text-center text-white">Lista vazia ou não encontrada. <button onClick={() => navigate('/listas')} className="underline">Voltar</button></div>;
  }

  const currentRef = lista.cifras[currentIndex];
  const currentCifra = cifras.find(c => c.id === currentRef.cifraId);
  
  const lines = currentCifra?.conteudo ? currentCifra.conteudo.split('\n') : ['Carregando ou sem conteúdo...'];

  const handleNext = () => {
    if (currentIndex < lista.cifras.length - 1) {
      setCurrentIndex(p => p + 1);
      setTranspose(0); // Reset transpose on song change? Usually yes.
      window.scrollTo(0,0);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(p => p - 1);
      setTranspose(0);
      window.scrollTo(0,0);
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowUp') setTranspose(t => t + 1);
      if (e.key === 'ArrowDown') setTranspose(t => t - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex]); // Re-bind when index changes to capture fresh state closure

  return (
    <div className="min-h-screen bg-app-dark flex flex-col">
      {/* Top Bar */}
      <div className="bg-app-header text-white px-4 py-3 flex items-center justify-between shadow-lg sticky top-0 z-50">
        <div className="flex flex-col overflow-hidden">
          <h1 className="font-bold text-lg truncate leading-tight">{currentCifra?.nome}</h1>
          <span className="text-xs text-slate-400">
             {currentIndex + 1} / {lista.cifras.length} — {lista.nome}
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <TransposeControls value={transpose} onChange={setTranspose} />
          <button onClick={() => navigate('/listas')} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg">
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto pb-32">
        <div 
          className="dark-mode-text text-slate-100 whitespace-pre font-mono leading-relaxed max-w-5xl mx-auto"
          style={{ fontSize: `${fontSize}px` }}
        >
          {lines.map((line, idx) => {
            const processed = processLine(line, transpose);
            const isChord = line.trim().length > 0 && processLine(line, 1) !== line;
            return (
              <div key={idx} className={clsx("min-h-[1.2em]", { "text-app-accent font-bold": isChord })}>
                 {processed}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Nav Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-app-header border-t border-slate-700 p-4 flex items-center justify-between z-50">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-700 text-white disabled:opacity-30 hover:bg-slate-600 font-bold"
        >
          <ChevronLeft size={20} /> Anterior
        </button>

        <span className="text-slate-400 text-sm hidden sm:block">Use setas ⬅ ➡ para navegar</span>

        <button 
          onClick={handleNext}
          disabled={currentIndex === lista.cifras.length - 1}
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-app-primary text-white disabled:opacity-30 hover:bg-blue-600 font-bold shadow-lg shadow-blue-900/20"
        >
          Próxima <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
