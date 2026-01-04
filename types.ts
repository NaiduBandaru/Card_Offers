
export enum Category {
  DINING = 'Dining',
  TRAVEL = 'Travel',
  SHOPPING = 'Shopping',
  GROCERY = 'Grocery',
  ELECTRONICS = 'Electronics',
  LIFESTYLE = 'Lifestyle',
  LOUNGE = 'Lounge Access'
}

export interface Bank {
  id: string;
  name: string;
  logo: string;
  color: string;
}

export interface Card {
  id: string;
  bankId: string;
  name: string;
  type: 'Credit' | 'Debit';
  image: string;
}

export interface Offer {
  id: string;
  bankId: string;
  cardIds: string[]; // List of card IDs this offer applies to
  merchant: string;
  merchantLogo: string;
  description: string;
  category: Category;
  expiryDate: string;
  terms: string;
  discountType: 'percent' | 'flat' | 'points' | 'none';
  discountValue?: number;
  cap?: number;
}

export interface UserWallet {
  selectedCardIds: string[];
}
