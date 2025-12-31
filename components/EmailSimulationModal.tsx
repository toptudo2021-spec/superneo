
import React from 'react';
import { User, Bet } from '../types';

interface Props {
  user: User;
  bets: Bet[];
  onClose: () => void;
}

const EmailSimulationModal: React.FC<Props> = ({ user, bets, onClose }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-emerald-600 p-6 text-white text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold">Confirmação Enviada!</h3>
          <p className="text-emerald-100 text-sm">Um e-mail de resumo foi enviado para {user.email}</p>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
            <h4 className="text-amber-800 font-bold text-sm flex items-center gap-2 mb-1 uppercase tracking-tight">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Aviso Importante
            </h4>
            <p className="text-amber-900 text-xs leading-relaxed font-medium">
              "Você está ciente de que para ter direito ao prêmio precisa efetuar o pagamento e enviar o comprovante para o organizador do bolão. Caso não haja pagamento, o mesmo não será incluso no recebimento."
            </p>
          </div>

          <div>
            <h4 className="text-slate-400 font-bold text-[10px] uppercase mb-2">Suas {bets.length} Apostas:</h4>
            <div className="max-h-40 overflow-y-auto space-y-2 pr-2">
              {bets.map((bet, i) => (
                <div key={i} className="bg-slate-50 p-2 rounded-lg text-xs font-mono text-slate-600 flex justify-between">
                  <span>Aposta #{i+1}</span>
                  <span className="font-bold">{bet.numbers.map(n => n.toString().padStart(2, '0')).join(' - ')}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 rounded-xl transition-all"
          >
            Entendido, fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailSimulationModal;
