
import React, { useState } from 'react';
import { BANKS, CARDS } from '../constants';
import { Bank, Card } from '../types';

interface WalletManagerProps {
  selectedCardIds: string[];
  onToggleCard: (cardId: string) => void;
  onClose: () => void;
}

const WalletManager: React.FC<WalletManagerProps> = ({ selectedCardIds, onToggleCard, onClose }) => {
  const [activeBankId, setActiveBankId] = useState<string>(BANKS[0].id);

  const bankCards = CARDS.filter(c => c.bankId === activeBankId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">My Cards</h2>
            <p className="text-sm text-gray-500">Select the cards you own to personalize your offers</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Bank Sidebar */}
          <div className="w-1/3 bg-gray-50 border-r border-gray-100 overflow-y-auto p-2">
            {BANKS.map(bank => (
              <button
                key={bank.id}
                onClick={() => setActiveBankId(bank.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-xl mb-1 transition-all ${activeBankId === bank.id ? 'bg-white shadow-sm border border-gray-100 text-indigo-600' : 'text-gray-500 hover:bg-gray-200/50'}`}
              >
                <img src={bank.logo} alt={bank.name} className="w-6 h-6 object-contain grayscale opacity-70" />
                <span className="text-sm font-semibold truncate">{bank.name}</span>
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 gap-4">
              {bankCards.length > 0 ? (
                bankCards.map(card => (
                  <div 
                    key={card.id}
                    onClick={() => onToggleCard(card.id)}
                    className={`relative p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center space-x-4 ${selectedCardIds.includes(card.id) ? 'border-indigo-500 bg-indigo-50/50 shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                  >
                    <div className="w-20 h-12 rounded-md overflow-hidden bg-gray-200">
                      <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{card.name}</h4>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">{card.type}</p>
                    </div>
                    {selectedCardIds.includes(card.id) ? (
                      <div className="bg-indigo-600 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                        <i className="fas fa-check text-[10px]"></i>
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-gray-200"></div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <i className="fas fa-ghost text-4xl mb-4 opacity-20"></i>
                  <p>No cards listed for this bank yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
          <p className="text-xs text-gray-400">
            <i className="fas fa-info-circle mr-1"></i> We never store your card details.
          </p>
          <button 
            onClick={onClose}
            className="bg-indigo-600 text-white px-8 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalletManager;
