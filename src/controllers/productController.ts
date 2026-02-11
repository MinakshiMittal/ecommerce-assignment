import { Request, Response } from "express";
import { products } from "../store/productStore";

export function getAllProducts(req: Request, res: Response) {
  return res.json({
    products: Array.from(products.values()),
  });
}
