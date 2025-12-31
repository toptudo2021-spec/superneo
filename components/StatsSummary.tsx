
import React from 'react';

interface Props {
  totalBets: number;
  totalPrice: number;
}

const StatsSummary: React.FC<Props> = ({ totalBets, totalPrice }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center">
        <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Total de Apostas</span>
        <span className="text-3xl font-extrabold text-emerald-600">{totalBets}</span>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center">
        <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Investimento Total</span>
        <span className="text-3xl font-extrabold text-emerald-600">
          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalPrice)}
        </span>
      </div>
    </div>
  );
};

export default StatsSummary;
