import { productsList } from "../config/constants";
import { Product } from "../types/product";

export const products: Map<string, Product> = new Map();

export function seedProducts() {
  const seeded: Product[] = productsList;

  seeded.forEach((p) => products.set(p.id, p));
}
