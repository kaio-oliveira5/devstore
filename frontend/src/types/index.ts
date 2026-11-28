export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  description: string;
  price: string;
  discount_price: string | null;
  effective_price: string;
  image_url: string;
  category: number;
  category_name: string;
  is_featured: boolean;
  is_active: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  id: number;
  product: number | null;
  product_name: string;
  unit_price: string;
  quantity: number;
  subtotal: string;
}

export type PaymentMethod = "PIX" | "CARD";

export interface Payment {
  id: number;
  status: string;
  provider: string;
  method: PaymentMethod | string;
  checkout_url: string;
  provider_reference: string;
  demo_mode?: boolean;
  amount?: string;
}

export interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_email: string;
  subtotal: string;
  discount: string;
  total: string;
  status: string;
  items: OrderItem[];
  payment: Payment | null;
  created_at: string;
}
