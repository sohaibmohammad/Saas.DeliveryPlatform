export interface FoodCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  icon:
    | "pizza"
    | "burger"
    | "sushi"
    | "chicken"
    | "arabic"
    | "dessert"
    | "drink";
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  cuisine: string;
  categoryIds: string[];
  image: string;
  logo: string;
  rating: number;
  reviewCount: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  deliveryFee: number;
  isOpen: boolean;
  openingHours: string;
  address: string;
  offer?: string;
  isPopular: boolean;
  isRecommended: boolean;
  priceLevel: "Affordable" | "Moderate" | "Premium";
}

export interface MenuProduct {
  id: string;
  restaurantId: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isPopular?: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  calories?: number;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing"
  | "ReadyForPickup"
  | "OutForDelivery"
  | "Delivered"
  | "Cancelled";

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  image: string;
}

export interface MockOrder {
  id: string;
  orderNumber: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  date: string;
  total: number;
  deliveryFee: number;
  status: OrderStatus;
  items: OrderItem[];
  deliveryAddress: string;
  paymentMethod: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  street: string;
  area: string;
  city: string;
  isDefault: boolean;
}
