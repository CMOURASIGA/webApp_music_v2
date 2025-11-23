import React from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';

interface TransposeControlsProps {
  value: number;
  onChange: (val: number) => void;
}

export const TransposeControls: React.FC<TransposeControlsProps> = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-1">
      <button 
        onClick={() => onChange(value - 1)}
        className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-md"
        title="Diminuir tom"
      >
        <Minus size={18} />
      </button>
      
      <div className="w-8 text-center font-mono font-bold text-app-accent">
        {value > 0 ? `+${value}` : value}
      </div>

      <button 
        onClick={() => onChange(value + 1)}
        className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-md"
        title="Aumentar tom"
      >
        <Plus size={18} />
      </button>

      {value !== 0 && (
        <button 
          onClick={() => onChange(0)}
          className="p-2 ml-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md border-l border-slate-700"
          title="Resetar"
        >
          <RotateCcw size={16} />
        </button>
      )}
    </div>
  );
};
