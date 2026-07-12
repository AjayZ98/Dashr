export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  unit: string;
  image: string;
}

export interface Store {
  id: string;
  name: string;
  logo: string;
  distance: string;
  deliveryTime: string;
  isDefault?: boolean;
  currency: '₹' | '$';
  products: Product[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  storeId: string;
  currency: '₹' | '$';
}

export interface Order {
  id: string;
  storeId: string;
  storeName: string;
  storeLogo: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: 'Delivered' | 'Cancelled' | 'Pending' | 'On the Way';
  deliveryAddress: {
    label: string;
    line1: string;
    line2: string;
  };
  paymentMethod: string;
  deliverySlot: string;
  driverName?: string;
  droppedOffLocation?: string;
  currency: '₹' | '$';
}

export interface UserProfile {
  name: string;
  avatar: string;
  isPremium: boolean;
  phone: string;
  ordersThisMonth: number;
  savedWithPerks: string;
}

export type ViewType =
  | 'onboarding'
  | 'stores'
  | 'store-detail'
  | 'cart'
  | 'orders'
  | 'order-detail'
  | 'profile';
