import {
  BUSINESS_BRANCHES,
  BUSINESS_ORDERS,
  BUSINESS_PRODUCTS,
  BUSINESS_PROFILE,
  BUSINESS_SETTINGS,
} from "../utils/businessPaths";

export interface MockSummaryStat {
  id: string;
  label: string;
  value: string;
  change: string;
  icon: "orders" | "revenue" | "products" | "rating";
}

export interface MockRecentOrder {
  id: string;
  customer: string;
  items: number;
  total: string;
  status: "Preparing" | "On the way" | "Delivered" | "Pending";
  time: string;
}

export interface MockQuickAction {
  label: string;
  description: string;
  to: string;
  icon: "profile" | "branches" | "products" | "orders" | "settings";
}

export const MOCK_BUSINESS_SUMMARY_STATS: MockSummaryStat[] = [
  {
    id: "orders",
    label: "Orders Today",
    value: "128",
    change: "+12% vs yesterday",
    icon: "orders",
  },
  {
    id: "revenue",
    label: "Revenue Today",
    value: "842.500 JOD",
    change: "+8.4% vs yesterday",
    icon: "revenue",
  },
  {
    id: "products",
    label: "Menu Items",
    value: "36",
    change: "32 active, 4 hidden",
    icon: "products",
  },
  {
    id: "rating",
    label: "Average Rating",
    value: "4.8 / 5",
    change: "Based on 214 reviews",
    icon: "rating",
  },
];

export const MOCK_BUSINESS_RECENT_ORDERS: MockRecentOrder[] = [
  {
    id: "ORD-1042",
    customer: "Lina Haddad",
    items: 3,
    total: "18.750 JOD",
    status: "Preparing",
    time: "2 min ago",
  },
  {
    id: "ORD-1041",
    customer: "Omar Qureshi",
    items: 2,
    total: "11.200 JOD",
    status: "On the way",
    time: "9 min ago",
  },
  {
    id: "ORD-1040",
    customer: "Sara Al-Masri",
    items: 5,
    total: "34.500 JOD",
    status: "Delivered",
    time: "23 min ago",
  },
  {
    id: "ORD-1039",
    customer: "Yousef Nasser",
    items: 1,
    total: "6.250 JOD",
    status: "Pending",
    time: "28 min ago",
  },
  {
    id: "ORD-1038",
    customer: "Dana Khalil",
    items: 4,
    total: "24.900 JOD",
    status: "Delivered",
    time: "41 min ago",
  },
];

export const MOCK_BUSINESS_QUICK_ACTIONS: MockQuickAction[] = [
  {
    label: "Restaurant Profile",
    description: "Update your restaurant details and status",
    to: BUSINESS_PROFILE,
    icon: "profile",
  },
  {
    label: "Manage Branches",
    description: "Add locations and set service areas",
    to: BUSINESS_BRANCHES,
    icon: "branches",
  },
  {
    label: "Manage Products",
    description: "Build your menu and update prices",
    to: BUSINESS_PRODUCTS,
    icon: "products",
  },
  {
    label: "View Orders",
    description: "Track incoming orders and fulfillment",
    to: BUSINESS_ORDERS,
    icon: "orders",
  },
  {
    label: "Settings",
    description: "Configure your business preferences",
    to: BUSINESS_SETTINGS,
    icon: "settings",
  },
];
