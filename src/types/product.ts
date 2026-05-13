export type Category =
  | "Living Room"
  | "Bedroom"
  | "Dining"
  | "Office"
  | "Outdoor"
  | "Storage"
  | "Decor"
  | "Lighting";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: Category;
  material: string;
  price: number;
  discount?: number;
  image: string;
  description: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  options: string[];
};

export type CartItem = Product & {
  quantity: number;
  variant: string;
};
