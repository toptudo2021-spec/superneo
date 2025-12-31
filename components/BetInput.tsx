
import React, { useState } from 'react';

interface Props {
  onAddBet: (numbers: number[]) => void;
}

const BetInput: React.FC<Props> = ({ onAddBet }) => {
  const [selected, setSelected] = useState<number[]>([]);

  const toggleNumber = (num: number) => {
    if (selected.includes(num)) {
      setSelected(selected.filter(n => n !== num));
    } else if (selected.length < 6) {
      setSelected([...selected, num].sort((a, b) => a - b));
    }
  };

  const handleAdd = () => {
    if (selected.length === 6) {
      onAddBet(selected);
      setSelected([]);
    }
  };

  const handleRandom = () => {
    const nums: number[] = [];
    while (nums.length < 6) {
      const r = Math.floor(Math.random() * 60) + 1;
      if (!nums.includes(r)) nums.push(r);
    }
    setSelected(nums.sort((a, b) => a - b));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
        {Array.from({ length: 60 }, (_, i) => i + 1).map(num => (
          <button
            key={num}
            onClick={() => toggleNumber(num)}
            className={`h-10 w-10 sm:h-12 sm:w-12 rounded-full text-sm font-bold transition-all border-2 ${
              selected.includes(num)
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg scale-110'
                : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-500'
            }`}
          >
            {num.toString().padStart(2, '0')}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50 p-4 rounded-xl">
        <div className="flex gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`h-12 w-12 rounded-lg flex items-center justify-center font-bold text-lg border-2 border-dashed transition-all ${
                selected[i] 
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' 
                  : 'bg-white border-slate-300 text-slate-300'
              }`}
            >
              {selected[i] ? selected[i].toString().padStart(2, '0') : '--'}
            </div>
          ))}
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={handleRandom}
            className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition-colors shadow-lg shadow-amber-200"
          >
            Surpresinha
          </button>
          <button
            onClick={handleAdd}
            disabled={selected.length !== 6}
            className={`flex-1 sm:flex-none px-8 py-3 rounded-xl font-bold transition-all shadow-lg ${
              selected.length === 6
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'
                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
            }`}
          >
            Adicionar Aposta
          </button>
        </div>
      </div>
    </div>
  );
};

export default BetInput;
