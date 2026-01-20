export type Registry = {
  id: string;
  name: string;
  type: 'Wedding' | 'Baby Shower' | 'Birthday' | 'Other';
  date: string;
  items: RegistryItem[];
};

export type RegistryItem = {
  id: string;
  name:string;
  description: string;
  imageUrl: string;
  price: number;
  quantity: number;
  isGroupGift: boolean;
  contributions: Contribution[];
  purchasedCount: number;
};

export type Contribution = {
  id: string;
  guestName: string;
  amount: number;
};
