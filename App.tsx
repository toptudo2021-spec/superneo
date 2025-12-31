
import React, { useState, useEffect, useMemo } from 'react';
import { Bet, User, MEGA_SENA_PRICE } from './types';
import BetInput from './components/BetInput';
import BetList from './components/BetList';
import StatsSummary from './components/StatsSummary';
import ResultChecker from './components/ResultChecker';
import RegistrationForm from './components/RegistrationForm';
import EmailSimulationModal from './components/EmailSimulationModal';
import PaymentCheckout from './components/PaymentCheckout';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('mega_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [bets, setBets] = useState<Bet[]>(() => {
    const saved = localStorage.getItem('mega_bets');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [activeTab, setActiveTab] = useState<'bets' | 'checker' | 'payment'>('bets');
  const [showEmailModal, setShowEmailModal] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem('mega_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('mega_bets', JSON.stringify(bets));
  }, [bets]);

  const addBet = (numbers: number[]) => {
    const newBet: Bet = {
      id: Math.random().toString(36).substr(2, 9),
      numbers: [...numbers].sort((a, b) => a - b),
      createdAt: Date.now(),
    };
    setBets(prev => [newBet, ...prev]);
  };

  const removeBet = (id: string) => {
    setBets(prev => prev.filter(b => b.id !== id));
  };

  const clearAll = () => {
    if (confirm('Tem certeza que deseja apagar todas as apostas?')) {
      setBets([]);
    }
  };

  const logout = () => {
    if (confirm('Deseja sair e limpar seus dados?')) {
      localStorage.clear();
      setUser(null);
      setBets([]);
      setActiveTab('bets');
    }
  };

  const finishPayment = () => {
    setShowEmailModal(true);
    setActiveTab('bets');
  };

  const duplicates = useMemo(() => {
    const counts = new Map<string, number>();
    bets.forEach(b => {
      const key = [...b.numbers].sort((x, y) => x - y).join(',');
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return counts;
  }, [bets]);

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <RegistrationForm onRegister={setUser} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {showEmailModal && <EmailSimulationModal user={user} bets={bets} onClose={() => setShowEmailModal(false)} />}
      
      {/* Header */}
      <header className="bg-emerald-600 text-white py-8 shadow-lg">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">MegaManager Pro</h1>
              <p className="text-emerald-100 mt-1">Bem-vindo, {user.name.split(' ')[0]}</p>
            </div>
            <button 
              onClick={logout}
              className="bg-white/10 hover:bg-white/20 p-2 rounded-lg text-xs font-bold transition-all uppercase"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 -mt-6">
        {/* Dashboard Cards - Only visible if not in payment view */}
        {activeTab !== 'payment' && (
          <>
            <StatsSummary totalBets={bets.length} totalPrice={bets.length * MEGA_SENA_PRICE} />

            {/* Tab Selection */}
            <div className="flex bg-white rounded-xl shadow-sm p-1 mt-6 mb-6">
              <button
                onClick={() => setActiveTab('bets')}
                className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${
                  activeTab === 'bets' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                Lançar Apostas
              </button>
              <button
                onClick={() => setActiveTab('checker')}
                className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${
                  activeTab === 'checker' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                Conferir Resultado
              </button>
            </div>
          </>
        )}

        {activeTab === 'bets' && (
          <div className="space-y-6">
            <section className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
              <h2 className="text-xl font-bold mb-4 text-slate-800">Nova Aposta (R$ {MEGA_SENA_PRICE.toFixed(2)})</h2>
              <BetInput onAddBet={addBet} />
            </section>

            <section className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Carrinho de Apostas</h2>
                  <p className="text-slate-400 text-xs">Itens em destaque amarelo são duplicados</p>
                </div>
                <div className="flex gap-4">
                  {bets.length > 0 && (
                    <>
                      <button onClick={clearAll} className="text-sm text-red-500 hover:text-red-600 font-medium">
                        Limpar
                      </button>
                      <button 
                        onClick={() => setActiveTab('payment')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg transition-all active:scale-95 flex items-center gap-2"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Ir para Pagamento
                      </button>
                    </>
                  )}
                </div>
              </div>
              <BetList bets={bets} onRemove={removeBet} duplicates={duplicates} />
            </section>
          </div>
        )}

        {activeTab === 'checker' && <ResultChecker bets={bets} />}

        {activeTab === 'payment' && (
          <div className="mt-8">
            <PaymentCheckout 
              bets={bets} 
              onConfirm={finishPayment} 
              onBack={() => setActiveTab('bets')} 
            />
          </div>
        )}
      </main>

      <footer className="mt-12 text-center text-slate-400 text-sm max-w-lg mx-auto px-4">
        <p className="font-medium text-amber-600 mb-2">Atenção: A validade da aposta depende da confirmação do pagamento junto ao organizador.</p>
        <p>© 2024 MegaManager Pro. Sistema de auxílio a bolões.</p>
      </footer>
    </div>
  );
};

export default App;
