export interface Product {
  id: string;
  name: string;
  description: string;
  short_description: string;
  price: number;
  discount_price?: number;
  images: string[];
  sizes: string[];
  category: string;
  status: 'regular' | 'new' | 'sale';
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}