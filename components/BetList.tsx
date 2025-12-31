
import React from 'react';
import { Bet } from '../types';

interface Props {
  bets: Bet[];
  onRemove: (id: string) => void;
  duplicates: Map<string, number>;
}

const BetList: React.FC<Props> = ({ bets, onRemove, duplicates }) => {
  if (bets.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="bg-slate-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4 text-slate-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <p className="text-slate-400 font-medium">Nenhuma aposta cadastrada ainda.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {bets.map((bet) => {
        const betKey = [...bet.numbers].sort((a, b) => a - b).join(',');
        const isDuplicate = (duplicates.get(betKey) || 0) > 1;

        return (
          <div
            key={bet.id}
            className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
              isDuplicate 
                ? 'bg-amber-50 border-amber-200 ring-2 ring-amber-100' 
                : 'bg-white border-slate-100 hover:border-slate-300 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {bet.numbers.map((num, idx) => (
                  <span
                    key={idx}
                    className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-sm font-bold"
                  >
                    {num.toString().padStart(2, '0')}
                  </span>
                ))}
              </div>
              {isDuplicate && (
                <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                  Duplicada
                </span>
              )}
            </div>
            
            <button
              onClick={() => onRemove(bet.id)}
              className="p-2 text-slate-300 hover:text-red-500 transition-colors"
              title="Excluir aposta"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default BetList;
