
import React, { useState } from 'react';
import { User } from '../types';

interface Props {
  onRegister: (user: User) => void;
}

const RegistrationForm: React.FC<Props> = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    name: '',
    cpf: '',
    birthday: '',
    email: '',
    agreed: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.agreed) {
      onRegister(formData);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8 border border-slate-100">
      <div className="text-center mb-8">
        <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Pré-Cadastro Bolão</h2>
        <p className="text-slate-500 text-sm mt-2">Identifique-se para começar suas apostas</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">Nome Completo</label>
          <input
            required
            type="text"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
            placeholder="Ex: João Silva Sauro"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">CPF</label>
            <input
              required
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              placeholder="000.000.000-00"
              value={formData.cpf}
              onChange={e => setFormData({...formData, cpf: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">Nascimento</label>
            <input
              required
              type="date"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              value={formData.birthday}
              onChange={e => setFormData({...formData, birthday: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">E-mail</label>
          <input
            required
            type="email"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
          <input
            id="agree"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            checked={formData.agreed}
            onChange={e => setFormData({...formData, agreed: e.target.checked})}
          />
          <label htmlFor="agree" className="text-xs text-slate-600 leading-relaxed">
            Concordo que para ter direito ao prêmio devo efetuar o pagamento e enviar o comprovante. Estou ciente de que sem pagamento não serei incluso.
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 transition-all transform active:scale-95"
        >
          Acessar Sistema
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
