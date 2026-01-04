
import React, { useState } from 'react';
import { identifyCardFromNumber } from '../services/geminiService';

interface CardNumberScannerProps {
  onCardIdentified: (cardId: string) => void;
}

const CardNumberScanner: React.FC<CardNumberScannerProps> = ({ onCardIdentified }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<any>(null);

  const handleIdentify = async () => {
    if (input.replace(/\s/g, '').length < 6) {
      setError('Please enter at least the first 6 digits');
      return;
    }
    setError('');
    setLoading(true);
    setSuccess(null);

    const result = await identifyCardFromNumber(input);
    setLoading(false);

    if (result && result.cardId) {
      setSuccess(result);
      onCardIdentified(result.cardId);
      setInput('');
    } else if (result) {
      setError(`Detected ${result.bankName} ${result.cardVariant}, but it's not in our database yet.`);
    } else {
      setError('Could not identify card. Please check the number.');
    }
  };

  const formatCardNumber = (val: string) => {
    const v = val.replace(/\D/g, '').slice(0, 16);
    return v.replace(/(\d{4})/g, '$1 ').trim();
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm mt-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
          <i className="fas fa-magnifying-glass-chart"></i>
        </div>
        <div>
          <h3 className="font-bold text-gray-900">Identify Card</h3>
          <p className="text-xs text-gray-500 font-medium">Auto-add by card number (First 6 digits only)</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <input
            type="text"
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 text-xl font-mono tracking-widest focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            placeholder="XXXX XXXX XXXX XXXX"
            value={formatCardNumber(input)}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300">
            <i className="fas fa-credit-card"></i>
          </div>
        </div>

        {error && <p className="text-xs text-red-500 font-bold px-1 animate-pulse"><i className="fas fa-exclamation-circle mr-1"></i>{error}</p>}
        
        {success && (
          <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center space-x-3 animate-in fade-in slide-in-from-top-2">
            <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">
              <i className="fas fa-check"></i>
            </div>
            <div>
              <p className="text-xs font-bold text-green-800">Card Identified!</p>
              <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider">{success.bankName} {success.cardVariant}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleIdentify}
          disabled={loading || input.length < 6}
          className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {loading ? (
            <i className="fas fa-circle-notch fa-spin"></i>
          ) : (
            <>
              <i className="fas fa-wand-magic-sparkles group-hover:rotate-12 transition-transform"></i>
              <span>Auto-Detect My Card</span>
            </>
          )}
        </button>

        <p className="text-[10px] text-gray-400 text-center font-medium leading-relaxed">
          <i className="fas fa-shield-halved mr-1"></i>
          We only use the first few digits to match card BIN ranges. Your number is never stored or transmitted to our servers beyond this session.
        </p>
      </div>
    </div>
  );
};

export default CardNumberScanner;
