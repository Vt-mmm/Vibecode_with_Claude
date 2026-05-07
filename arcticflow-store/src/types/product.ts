export type Category = "may-lanh" | "may-giat";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  category: Category;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  badge?: "new" | "sale" | "hot";
  energyRating: string;
  shortDesc: string;
  description: string;
  specs: ProductSpec[];
  features: string[];
}
