import { Request, Response } from "express";
import { generateDiscountCode } from "../services/discountService";
import { getMetrics } from "../services/adminService";
import { NTH_ORDER } from "../config/constants";
import { orders } from "../store/orderStore";

export function generateCouponIfEligible(req: Request, res: Response) {
  try {
    const { userId } = req.body;

    const userOrdersCount = orders.filter((o) => o.userId === userId).length;

    if (userOrdersCount === 0 || userOrdersCount % NTH_ORDER !== 0) {
      return res.status(400).json({
        error: `User is not eligible. Coupon is generated every ${NTH_ORDER}th order.`,
      });
    }

    const coupon = generateDiscountCode(userId);

    return res.status(200).json({
      message: "Discount code generated successfully",
      coupon,
    });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
}

export function getAdminMetrics(req: Request, res: Response) {
  return res.status(200).json({
    metrics: getMetrics(),
  });
}
