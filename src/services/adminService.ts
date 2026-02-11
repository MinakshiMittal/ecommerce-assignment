import { orders } from "../store/orderStore";
import { discountCodes } from "../store/discountStore";

export function getMetrics() {
  let totalItemsPurchased = 0;
  let totalRevenue = 0;
  let totalDiscountGiven = 0;

  orders.forEach((order) => {
    order.items.forEach((item) => {
      totalItemsPurchased += item.quantity;
    });

    totalRevenue += order.finalAmount;
    totalDiscountGiven += order.discountAmount;
  });

  return {
    totalOrders: orders.length,
    totalItemsPurchased,
    totalRevenue,
    totalDiscountCodesGenerated: discountCodes.size,
    totalDiscountGiven,
  };
}
