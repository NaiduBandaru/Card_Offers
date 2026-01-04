
import React, { useState } from 'react';
import { normalizeOfferText } from '../services/geminiService';

const ScraperSimulator: React.FC = () => {
  const [rawText, setRawText] = useState("Get 15% off up to Rs 500 at Swiggy using HDFC Regalia cards on orders above 1000. Valid till Dec 31st.");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleNormalize = async () => {
    setLoading(true);
    const data = await normalizeOfferText(rawText);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mt-8">
      <div className="flex items-center space-x-2 mb-4">
        <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
          <i className="fas fa-robot"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800">Normalization Engine Demo</h3>
      </div>
      
      <p className="text-sm text-gray-500 mb-4">
        This demonstrates how our backend converts unstructured text scraped from bank websites into a clean API response using Gemini.
      </p>

      <textarea
        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all h-24"
        value={rawText}
        onChange={(e) => setRawText(e.target.value)}
        placeholder="Paste messy offer text here..."
      />

      <button
        onClick={handleNormalize}
        disabled={loading}
        className="mt-4 w-full bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
      >
        {loading ? (
          <i className="fas fa-spinner fa-spin"></i>
        ) : (
          <>
            <i className="fas fa-magic"></i>
            <span>Normalize with Gemini</span>
          </>
        )}
      </button>

      {result && (
        <div className="mt-6 bg-gray-900 rounded-2xl p-4 overflow-x-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-bold text-gray-500">Output JSON</span>
            <button onClick={() => setResult(null)} className="text-gray-500 hover:text-white transition-colors">
              <i className="fas fa-times text-xs"></i>
            </button>
          </div>
          <pre className="text-green-400 text-xs font-mono">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ScraperSimulator;
