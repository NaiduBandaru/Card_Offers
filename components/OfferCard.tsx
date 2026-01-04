
import React from 'react';
import { Offer, Category } from '../types';

interface OfferCardProps {
  offer: Offer;
  bankName: string;
}

const CategoryIcon = ({ category }: { category: Category }) => {
  switch (category) {
    case Category.DINING: return <i className="fas fa-utensils"></i>;
    case Category.TRAVEL: return <i className="fas fa-plane"></i>;
    case Category.SHOPPING: return <i className="fas fa-shopping-bag"></i>;
    case Category.GROCERY: return <i className="fas fa-apple-whole"></i>;
    default: return <i className="fas fa-tag"></i>;
  }
};

const OfferCard: React.FC<OfferCardProps> = ({ offer, bankName }) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center overflow-hidden bg-gray-50">
            <img src={offer.merchantLogo} alt={offer.merchant} className="w-8 h-8 object-contain" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{offer.merchant}</h3>
            <p className="text-xs text-gray-500">{bankName}</p>
          </div>
        </div>
        <div className="bg-indigo-50 text-indigo-600 p-2 rounded-lg text-xs font-medium uppercase tracking-wider flex items-center space-x-1">
          <CategoryIcon category={offer.category} />
          <span>{offer.category}</span>
        </div>
      </div>

      <p className="text-sm text-gray-700 mb-4 line-clamp-2 font-medium">
        {offer.description}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div className="text-[10px] text-gray-400 font-medium">
          EXP: {new Date(offer.expiryDate).toLocaleDateString()}
        </div>
        <button className="bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-semibold hover:bg-indigo-600 transition-colors">
          View Details
        </button>
      </div>

      <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/5 rounded-full -mr-8 -mt-8"></div>
    </div>
  );
};

export default OfferCard;
