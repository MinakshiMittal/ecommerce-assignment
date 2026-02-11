import { Request, Response } from "express";
import { addItemToCart, getCart } from "../services/cartService";

export function addToCart(req: Request, res: Response) {
  try {
    const { userId, productId, quantity } = req.body;
    const cart = addItemToCart(userId, productId, quantity);

    return res.status(200).json({
      message: "Item added to cart successfully",
      cart,
    });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
}

export function getUserCart(req: Request, res: Response) {
  try {
    const userId = req.params.userId;

    if (!userId || typeof userId !== "string") {
      return res.status(400).json({ error: "Invalid userId" });
    }

    const cart = getCart(userId);

    return res.status(200).json({ cart });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
}
