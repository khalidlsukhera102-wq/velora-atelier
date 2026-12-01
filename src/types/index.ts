export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  category: string;
  subCategory?: string;
  room: string;
  badge?: "NEW" | "BESTSELLER" | "LIMITED" | "ARCHITECTURAL EDIT" | string;
  rating: number;
  reviewsCount: number;
  images: string[];
  materials: string[];
  dimensions: string;
  finishes: { name: string; hex: string }[];
  description: string;
  details: string[];
  inStock: boolean;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedFinish?: string;
}

export interface RoomLook {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  products: Product[];
}

export interface NavCategory {
  title: string;
  href: string;
  items?: { name: string; href: string; badge?: string }[];
  featuredImage?: {
    src: string;
    caption: string;
    href: string;
  };
}
