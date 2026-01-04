
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import OfferCard from './components/OfferCard';
import WalletManager from './components/WalletManager';
import ScraperSimulator from './components/ScraperSimulator';
import CardNumberScanner from './components/CardNumberScanner';
import { OFFERS, BANKS, CARDS } from './constants';
import { Category } from './types';

const App: React.FC = () => {
  const [selectedCardIds, setSelectedCardIds] = useState<string[]>(['hdfc-regalia', 'icici-amazon']);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isNearMeActive, setIsNearMeActive] = useState(false);

  // Fix: Define the categories array for the filter tabs
  const categories = ['All', ...Object.values(Category)];

  useEffect(() => {
    // Check for saved wallet in local storage
    const saved = localStorage.getItem('cp_wallet');
    if (saved) setSelectedCardIds(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('cp_wallet', JSON.stringify(selectedCardIds));
  }, [selectedCardIds]);

  const toggleCard = (cardId: string) => {
    setSelectedCardIds(prev => 
      prev.includes(cardId) ? prev.filter(id => id !== cardId) : [...prev, cardId]
    );
  };

  const handleCardIdentified = (cardId: string) => {
    if (!selectedCardIds.includes(cardId)) {
      setSelectedCardIds(prev => [...prev, cardId]);
    }
  };

  const handleNearMe = () => {
    if (!isNearMeActive) {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition((position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsNearMeActive(true);
        }, (err) => {
          alert("Could not get location. Showing all offers.");
        });
      }
    } else {
      setIsNearMeActive(false);
      setUserLocation(null);
    }
  };

  const filteredOffers = useMemo(() => {
    return OFFERS.filter(offer => {
      const matchesCard = offer.cardIds.some(id => selectedCardIds.includes(id));
      const matchesCategory = activeCategory === 'All' || offer.category === activeCategory;
      const matchesSearch = offer.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           offer.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCard && matchesCategory && matchesSearch;
    });
  }, [selectedCardIds, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-100">
      <Navbar onSearch={setSearchQuery} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {/* Banner Section */}
        <section className="mb-8 relative rounded-[2.5rem] bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 md:p-12 overflow-hidden text-white shadow-2xl shadow-indigo-200">
          <div className="relative z-10">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full mb-6 border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Live: 450+ New Offers Today</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
              Your Cards,<br/><span className="text-indigo-200">Better Rewards.</span>
            </h1>
            <p className="text-indigo-100 max-w-sm mb-8 text-lg font-medium opacity-90">
              Aggregate all your credit card perks in one smart, secure interface.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setIsWalletOpen(true)}
                className="bg-white text-indigo-700 px-8 py-4 rounded-2xl font-bold hover:bg-indigo-50 transition-all flex items-center space-x-3 shadow-lg hover:-translate-y-1"
              >
                <i className="fas fa-wallet text-xl"></i>
                <span>My Wallet ({selectedCardIds.length})</span>
              </button>
              <button 
                onClick={handleNearMe}
                className={`px-8 py-4 rounded-2xl font-bold transition-all flex items-center space-x-3 shadow-lg hover:-translate-y-1 border ${isNearMeActive ? 'bg-green-500 text-white border-green-400' : 'bg-white/10 backdrop-blur-lg text-white border-white/20 hover:bg-white/20'}`}
              >
                <i className={`fas ${isNearMeActive ? 'fa-location-dot' : 'fa-location-arrow'}`}></i>
                <span>{isNearMeActive ? 'Viewing Nearby' : 'Offers Near Me'}</span>
              </button>
            </div>
          </div>
          
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute top-10 right-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 right-12 -translate-y-1/2 opacity-20 hidden lg:block transform rotate-12">
            <i className="fas fa-credit-card text-[280px]"></i>
          </div>
        </section>

        {/* Search & Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-3">
             <section className="mb-8 flex items-center space-x-4">
              <div className="overflow-x-auto pb-2 scrollbar-hide flex-1">
                <div className="flex space-x-3">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat as any)}
                      className={`whitespace-nowrap px-6 py-3 rounded-2xl font-bold text-sm transition-all border-2 ${activeCategory === cat ? 'bg-gray-900 text-white border-gray-900 shadow-xl' : 'bg-white text-gray-400 border-gray-50 hover:border-gray-200'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">Featured Deals</h2>
                  <p className="text-gray-400 text-sm font-medium">Curated based on your active cards</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-tighter">
                    {filteredOffers.length} Live
                  </span>
                </div>
              </div>
              
              {filteredOffers.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredOffers.map(offer => (
                    <OfferCard 
                      key={offer.id} 
                      offer={offer} 
                      bankName={BANKS.find(b => b.id === offer.bankId)?.name || ''} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className="fas fa-search text-gray-200 text-3xl"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No Matches</h3>
                  <p className="text-gray-400 max-w-xs mx-auto text-sm">We couldn't find any offers matching your current filters.</p>
                  <button 
                    onClick={() => {setActiveCategory('All'); setSearchQuery('');}}
                    className="mt-6 bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-indigo-600 transition-all"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-6">
            <CardNumberScanner onCardIdentified={handleCardIdentified} />
            <div className="bg-indigo-900 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="font-bold mb-2">New: Lounge Finder</h4>
                <p className="text-xs text-indigo-200 mb-4 font-medium opacity-80">Check airport lounge access for your {selectedCardIds.length} cards instantly.</p>
                <button className="bg-white text-indigo-900 px-4 py-2 rounded-xl text-xs font-bold hover:bg-indigo-50 transition-all">Explore Access</button>
              </div>
              <i className="fas fa-couch absolute -right-4 -bottom-4 text-indigo-800 text-6xl opacity-50"></i>
            </div>
          </aside>
        </div>

        {/* Legal & Tools */}
        <section className="mt-20 pt-12 border-t border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <i className="fas fa-shield-halved"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 uppercase tracking-tight">Security & Privacy</h4>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                CardPerks is built on a "Privacy First" architecture. We strictly aggregate public offer data. We never store your full card number. Identification happens via BIN (first 6 digits) only.
              </p>
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 mb-6">
                <h5 className="text-xs font-bold text-gray-400 uppercase mb-2">Transparency Report</h5>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-gray-600">Banks Tracked</span>
                  <span className="text-indigo-600">12+ Major Banks</span>
                </div>
                <div className="w-full bg-gray-200 h-1 rounded-full my-2">
                  <div className="bg-indigo-500 h-1 rounded-full w-[85%]"></div>
                </div>
              </div>
              <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors text-xl"><i className="fab fa-twitter"></i></a>
                <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors text-xl"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors text-xl"><i className="fas fa-envelope"></i></a>
              </div>
            </div>
            
            <ScraperSimulator />
          </div>
          
          <div className="mt-12 text-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] pb-8">
            &copy; 2024 CardPerks India • Built with Gemini 3
          </div>
        </section>
      </main>

      {/* Wallet Modal */}
      {isWalletOpen && (
        <WalletManager 
          selectedCardIds={selectedCardIds}
          onToggleCard={toggleCard}
          onClose={() => setIsWalletOpen(false)}
        />
      )}

      {/* Persistent Floating Widget */}
      {!isWalletOpen && (
        <div className="fixed bottom-6 right-6 flex flex-col items-end space-y-4 z-40">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center text-gray-400 border border-gray-100 hover:text-indigo-600 transition-all"
          >
            <i className="fas fa-arrow-up"></i>
          </button>
          <button 
            onClick={() => setIsWalletOpen(true)}
            className="group relative w-16 h-16 bg-indigo-600 rounded-3xl shadow-2xl shadow-indigo-300 flex items-center justify-center text-white text-2xl transition-all hover:scale-110 active:scale-95"
          >
            <i className="fas fa-wallet"></i>
            {selectedCardIds.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                {selectedCardIds.length}
              </span>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
