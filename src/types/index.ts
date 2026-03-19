// Tipos do sistema

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: "CUSTOMER" | "ADMIN";
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  id: string;
  userId: string;
  name: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  parent?: Category;
  children?: Category[];
  isActive: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  categoryId: string;
  category?: Category;
  team?: string;
  league?: string;
  season?: string;
  isActive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  stock: number;
  images?: ProductImage[];
  variants?: ProductVariant[];
  customizations?: ProductCustomization[];
  reviews?: Review[];
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  alt?: string;
  isPrimary: boolean;
  order: number;
}

export interface ProductVariant {
  id: string;
  productId: string;
  size: string;
  color?: string;
  stock: number;
  price?: number;
  sku?: string;
}

export interface ProductCustomization {
  id: string;
  productId: string;
  name: string;
  type: "TEXT" | "NUMBER" | "PATCH";
  price: number;
  isRequired: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  user?: User;
  addressId: string;
  address?: Address;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  trackingCode?: string;
  trackingUrl?: string;
  notes?: string;
  items?: OrderItem[];
  statusHistory?: OrderStatusHistory[];
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product?: Product;
  variantId?: string;
  variant?: ProductVariant;
  quantity: number;
  price: number;
  customizations?: CartItemCustomization[];
}

export interface OrderStatusHistory {
  id: string;
  orderId: string;
  status: string;
  notes?: string;
  createdAt: Date;
}

export interface Review {
  id: string;
  productId: string;
  product?: Product;
  userId: string;
  user?: User;
  rating: number;
  title?: string;
  comment?: string;
  images?: string[];
  isApproved: boolean;
  createdAt: Date;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  userId: string;
  user?: User;
  orderId?: string;
  order?: Order;
  subject: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  messages?: SupportMessage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SupportMessage {
  id: string;
  ticketId: string;
  senderId: string;
  senderType: "CUSTOMER" | "ADMIN" | "SYSTEM";
  message: string;
  attachments?: string[];
  createdAt: Date;
}

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  mobileImage?: string;
  link?: string;
  buttonText?: string;
  position: "HOME" | "CATEGORY" | "PROMO";
  order: number;
  isActive: boolean;
  startDate?: Date;
  endDate?: Date;
}

export interface Coupon {
  id: string;
  code: string;
  description?: string;
  discountType: "PERCENTAGE" | "FIXED";
  discountValue: number;
  minOrderValue?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
  startDate?: Date;
  endDate?: Date;
}

// Tipos do Carrinho
export interface CartItem {
  id: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  customizations?: CartItemCustomization[];
}

export interface CartItemCustomization {
  customizationId: string;
  name: string;
  type: string;
  value: string;
  price: number;
}
