
import React from 'react';

const Navbar: React.FC<{ onSearch: (val: string) => void }> = ({ onSearch }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-2">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <i className="fas fa-credit-card text-white text-xl"></i>
        </div>
        <span className="text-xl font-bold text-gray-800 tracking-tight">CardPerks</span>
      </div>
      
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search merchants or offers..."
            className="w-full bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 rounded-full py-2 pl-10 pr-4 text-sm transition-all"
            onChange={(e) => onSearch(e.target.value)}
          />
          <i className="fas fa-search absolute left-3 top-2.5 text-gray-400"></i>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="text-gray-500 hover:text-indigo-600 transition-colors">
          <i className="fas fa-bell text-lg"></i>
        </button>
        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
          U
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
