
import React, { useState } from 'react';
import { Bet, MEGA_SENA_PRICE } from '../types';

interface Props {
  bets: Bet[];
  onConfirm: () => void;
  onBack: () => void;
}

const PaymentCheckout: React.FC<Props> = ({ bets, onConfirm, onBack }) => {
  const total = bets.length * MEGA_SENA_PRICE;
  const pixKey = "bolao.megasena.oficial@pix.com.br"; // Chave fictícia
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Header do Checkout */}
        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">Finalizar Pagamento</h2>
            <p className="text-slate-400 text-xs mt-1">Total de {bets.length} apostas registradas</p>
          </div>
          <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Valor Total */}
          <div className="text-center space-y-2">
            <span className="text-slate-400 text-sm font-semibold uppercase tracking-widest">Valor Total a Pagar</span>
            <div className="text-5xl font-black text-emerald-600">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}
            </div>
          </div>

          {/* QR Code Placeholder */}
          <div className="flex flex-col items-center space-y-4">
            <div className="p-4 bg-white border-2 border-slate-100 rounded-2xl shadow-inner">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ChavePixFicticiaMegaManager" 
                alt="QR Code PIX" 
                className="w-48 h-48 opacity-90"
              />
            </div>
            <p className="text-slate-500 text-sm font-medium text-center max-w-xs">
              Abra o app do seu banco, escolha <strong>Pix</strong> e aponte a câmera para o código acima.
            </p>
          </div>

          {/* Chave PIX e Copiar */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2 text-center">Ou copie a chave Pix</label>
            <div className="flex gap-2">
              <input 
                readOnly 
                value={pixKey} 
                className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-mono text-slate-600 outline-none"
              />
              <button 
                onClick={handleCopy}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                  copied ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {copied ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          </div>

          {/* Botão de Confirmação */}
          <div className="space-y-4">
            <button
              onClick={onConfirm}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-emerald-100 transition-all transform active:scale-95 text-lg"
            >
              Já realizei o Pagamento
            </button>
            <p className="text-[10px] text-center text-slate-400 uppercase font-bold leading-relaxed px-8">
              Ao clicar, você declara estar ciente que sua aposta só será válida após o envio do comprovante para o organizador.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCheckout;
