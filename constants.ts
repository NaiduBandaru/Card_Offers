
import { Bank, Card, Offer, Category } from './types';

export const BANKS: Bank[] = [
  { id: 'hdfc', name: 'HDFC Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg', color: '#004c8f' },
  { id: 'sbi', name: 'State Bank of India', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/SBI-Logo.svg', color: '#255099' },
  { id: 'icici', name: 'ICICI Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg', color: '#f27c21' },
  { id: 'axis', name: 'Axis Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Axis_Bank_logo.svg', color: '#ae285d' },
  { id: 'kotak', name: 'Kotak Mahindra', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Kotak_Mahindra_Bank_Logo.svg', color: '#ed1c24' },
];

export const CARDS: Card[] = [
  { id: 'hdfc-regalia', bankId: 'hdfc', name: 'Regalia Gold', type: 'Credit', image: 'https://picsum.photos/seed/regalia/400/250' },
  { id: 'hdfc-millennia', bankId: 'hdfc', name: 'Millennia', type: 'Credit', image: 'https://picsum.photos/seed/millennia/400/250' },
  { id: 'sbi-cashback', bankId: 'sbi', name: 'Cashback SBI Card', type: 'Credit', image: 'https://picsum.photos/seed/sbicash/400/250' },
  { id: 'icici-amazon', bankId: 'icici', name: 'Amazon Pay ICICI', type: 'Credit', image: 'https://picsum.photos/seed/amazon/400/250' },
  { id: 'axis-ace', bankId: 'axis', name: 'Axis Ace', type: 'Credit', image: 'https://picsum.photos/seed/axisace/400/250' },
];

export const OFFERS: Offer[] = [
  {
    id: 'o1',
    bankId: 'hdfc',
    cardIds: ['hdfc-regalia', 'hdfc-millennia'],
    merchant: 'Swiggy',
    merchantLogo: 'https://logo.clearbit.com/swiggy.com',
    description: 'Flat 20% off on food orders above ₹500',
    category: Category.DINING,
    expiryDate: '2024-12-31',
    terms: 'Valid on select restaurants only.',
    discountType: 'percent',
    discountValue: 20,
    cap: 150
  },
  {
    id: 'o2',
    bankId: 'icici',
    cardIds: ['icici-amazon'],
    merchant: 'Amazon',
    merchantLogo: 'https://logo.clearbit.com/amazon.in',
    description: 'Unlimited 5% Cashback on all spends',
    category: Category.SHOPPING,
    expiryDate: '2025-12-31',
    terms: 'Only for Prime Members.',
    discountType: 'percent',
    discountValue: 5
  },
  {
    id: 'o3',
    bankId: 'axis',
    cardIds: ['axis-ace'],
    merchant: 'Zomato',
    merchantLogo: 'https://logo.clearbit.com/zomato.com',
    description: '₹100 flat discount on orders above ₹399',
    category: Category.DINING,
    expiryDate: '2024-09-15',
    terms: 'Twice per user per month.',
    discountType: 'flat',
    discountValue: 100
  },
  {
    id: 'o4',
    bankId: 'hdfc',
    cardIds: ['hdfc-regalia'],
    merchant: 'MakeMyTrip',
    merchantLogo: 'https://logo.clearbit.com/makemytrip.com',
    description: 'Up to ₹2000 off on International Flights',
    category: Category.TRAVEL,
    expiryDate: '2024-10-10',
    terms: 'Min booking value ₹30,000.',
    discountType: 'flat',
    discountValue: 2000
  },
  {
    id: 'o5',
    bankId: 'sbi',
    cardIds: ['sbi-cashback'],
    merchant: 'BigBasket',
    merchantLogo: 'https://logo.clearbit.com/bigbasket.com',
    description: '10% instant discount on grocery shopping',
    category: Category.GROCERY,
    expiryDate: '2024-08-30',
    terms: 'Min spend ₹1500.',
    discountType: 'percent',
    discountValue: 10,
    cap: 250
  }
];
