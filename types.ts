
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  colors: string[];
}

export interface LookbookItem {
  id: string;
  image: string;
  title: string;
  description: string;
}

export type Page = 'home' | 'shop' | 'about' | 'lookbook' | 'sustainability' | 'contact' | 'product-detail';
