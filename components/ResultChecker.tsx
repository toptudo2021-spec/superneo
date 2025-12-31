
import React, { useState, useMemo } from 'react';
import { Bet } from '../types';

interface Props {
  bets: Bet[];
}

const ResultChecker: React.FC<Props> = ({ bets }) => {
  const [drawn, setDrawn] = useState<number[]>([]);
  const [inputVal, setInputVal] = useState<string>('');

  const handleToggle = (num: number) => {
    if (drawn.includes(num)) {
      setDrawn(drawn.filter(n => n !== num));
    } else if (drawn.length < 6) {
      setDrawn([...drawn, num].sort((a, b) => a - b));
    }
  };

  const results = useMemo(() => {
    if (drawn.length < 1) return [];
    return bets.map(bet => {
      const matches = bet.numbers.filter(n => drawn.includes(n));
      return {
        ...bet,
        matches,
        count: matches.length
      };
    }).sort((a, b) => b.count - a.count);
  }, [bets, drawn]);

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
        <h2 className="text-xl font-bold mb-4 text-slate-800">Selecione o Resultado</h2>
        <div className="grid grid-cols-6 sm:grid-cols-10 gap-2 mb-6">
          {Array.from({ length: 60 }, (_, i) => i + 1).map(num => (
            <button
              key={num}
              onClick={() => handleToggle(num)}
              className={`h-10 w-10 sm:h-12 sm:w-12 rounded-full text-sm font-bold transition-all border-2 ${
                drawn.includes(num)
                  ? 'bg-orange-500 border-orange-500 text-white shadow-lg scale-110'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-orange-300 hover:text-orange-500'
              }`}
            >
              {num.toString().padStart(2, '0')}
            </button>
          ))}
        </div>

        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex items-center justify-between">
          <div className="flex gap-2">
             {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                  drawn[i] 
                    ? 'bg-orange-500 text-white shadow-md' 
                    : 'bg-white border-2 border-orange-200 text-orange-200'
                }`}
              >
                {drawn[i] ? drawn[i].toString().padStart(2, '0') : '--'}
              </div>
            ))}
          </div>
          {drawn.length > 0 && (
            <button onClick={() => setDrawn([])} className="text-sm font-bold text-orange-600 hover:text-orange-700">
              Limpar Resultado
            </button>
          )}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
        <h2 className="text-xl font-bold mb-6 text-slate-800">Performance das Apostas</h2>
        {drawn.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            Selecione ao menos um número para ver os acertos.
          </div>
        ) : (
          <div className="space-y-4">
            {results.map(res => (
              <div key={res.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 gap-4">
                <div className="flex flex-wrap gap-2">
                  {res.numbers.map((num, idx) => (
                    <span
                      key={idx}
                      className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                        drawn.includes(num)
                          ? 'bg-orange-500 text-white shadow-md scale-105'
                          : 'bg-white border border-slate-200 text-slate-400'
                      }`}
                    >
                      {num.toString().padStart(2, '0')}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
                    res.count >= 6 ? 'bg-orange-600 text-white' : 
                    res.count === 5 ? 'bg-amber-500 text-white' : 
                    res.count === 4 ? 'bg-emerald-500 text-white' : 
                    'bg-slate-200 text-slate-500'
                  }`}>
                    {res.count} Acertos
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ResultChecker;
