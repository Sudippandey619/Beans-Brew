export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'hot' | 'cold' | 'snacks' | 'vegan';
  ingredients?: string[];
  sizes?: { name: string; price: number }[];
  isVegan?: boolean;
  inStock?: boolean;
  stockQuantity?: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'preparing' | 'delivered' | 'cancelled';
  createdAt: Date;
  customerName: string;
  customerEmail: string;
  deliveryAddress?: string;
  deliveryType: 'pickup' | 'delivery';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin' | 'superadmin';
  createdAt: Date;
  orderCount?: number;
  savedAddresses?: string[];
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'superadmin';
  permissions: string[];
  createdAt: Date;
  lastLogin?: Date;
}

export interface DashboardStats {
  totalOrders: number;
  revenue: number;
  pendingOrders: number;
  customersToday: number;
}

export interface AuditLog {
  id: string;
  action: string;
  adminId: string;
  adminName: string;
  timestamp: Date;
  details: string;
}
