import type { FoodCategory } from "../types/customer";

export const categories: FoodCategory[] = [
  {
    id: "pizza",
    name: "Pizza",
    description: "Stone-baked classics & signature pies",
    image: "/assets/images/food/pizza-1.jpg",
    icon: "pizza",
  },
  {
    id: "burgers",
    name: "Burgers",
    description: "Juicy smashed burgers & loaded fries",
    image: "/assets/images/food/burger-1.jpg",
    icon: "burger",
  },
  {
    id: "sushi",
    name: "Sushi",
    description: "Fresh rolls, sashimi & Japanese bites",
    image: "/assets/images/food/sushi-1.jpg",
    icon: "sushi",
  },
  {
    id: "chicken",
    name: "Chicken",
    description: "Crispy fried, grilled & spicy wings",
    image: "/assets/images/food/chicken-1.jpg",
    icon: "chicken",
  },
  {
    id: "arabic",
    name: "Arabic Food",
    description: "Shawarma, kebabs & mezze platters",
    image: "/assets/images/food/arabic-1.jpg",
    icon: "arabic",
  },
  {
    id: "desserts",
    name: "Desserts",
    description: "Cakes, waffles & sweet treats",
    image: "/assets/images/food/dessert-1.jpg",
    icon: "dessert",
  },
  {
    id: "drinks",
    name: "Drinks",
    description: "Fresh juices, coffee & coolers",
    image: "/assets/images/food/drinks-1.jpg",
    icon: "drink",
  },
];

export const getCategoryById = (id: string): FoodCategory | undefined =>
  categories.find((category) => category.id === id);
