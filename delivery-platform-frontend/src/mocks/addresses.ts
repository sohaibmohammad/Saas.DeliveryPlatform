import type { SavedAddress } from "../types/customer";

export const savedAddresses: SavedAddress[] = [
  {
    id: "addr-1",
    label: "Home",
    recipient: "Customer",
    phone: "+962 79 123 4567",
    street: "Building 14, Street 21",
    area: "Al-Abdali",
    city: "Amman",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Work",
    recipient: "Customer",
    phone: "+962 79 123 4567",
    street: "Tower B, 5th Floor, Circle 3",
    area: "Shmeisani",
    city: "Amman",
    isDefault: false,
  },
];
