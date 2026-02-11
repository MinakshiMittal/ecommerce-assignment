import { Request, Response } from "express";
import { checkout } from "../services/checkoutService";

export function checkoutCart(req: Request, res: Response) {
  try {
    const { userId, discountCode } = req.body;

    const result = checkout(userId, discountCode);

    return res.status(200).json({
      message: "Order placed successfully",
      order: result.order,
      generatedCoupon: result.generatedCoupon,
    });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
}
