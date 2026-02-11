import { getCart, clearCart } from "./cartService";
import { products } from "../store/productStore";
import { orders } from "../store/orderStore";
import {
  validateDiscountCode,
  markDiscountUsed,
  generateDiscountCode,
} from "./discountService";
import { NTH_ORDER } from "../config/constants";

function generateOrderId() {
  return `order_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

export function checkout(userId: string, discountCode?: string) {
  const cart = getCart(userId);

  if (!cart.items.length) {
    throw new Error("Cart is empty");
  }

  let totalAmount = 0;

  const orderItems = cart.items.map((item) => {
    const product = products.get(item.productId);

    if (!product) {
      throw new Error(`Product not found: ${item.productId}`);
    }

    const itemTotal = product.price * item.quantity;
    totalAmount += itemTotal;

    return {
      productId: item.productId,
      quantity: item.quantity,
      price: product.price,
    };
  });

  let discountAmount = 0;
  let discountCodeUsed: string | undefined;

  if (discountCode) {
    const validDiscount = validateDiscountCode(discountCode, userId);
    discountAmount = (totalAmount * validDiscount.percentage) / 100;
    discountCodeUsed = discountCode;
    markDiscountUsed(discountCode);
  }

  const finalAmount = totalAmount - discountAmount;

  const order = {
    id: generateOrderId(),
    userId,
    items: orderItems,
    totalAmount,
    discountAmount,
    finalAmount,
    createdAt: new Date().toISOString(),
    ...(discountCodeUsed ? { discountCodeUsed } : {}),
  };

  orders.push(order);
  clearCart(userId);

  // Reward logic: Every nth order
  const userOrdersCount = orders.filter((o) => o.userId === userId).length;

  let generatedCoupon = null;
  if (userOrdersCount % NTH_ORDER === 0) {
    generatedCoupon = generateDiscountCode(userId);
  }

  return {
    order,
    generatedCoupon,
  };
}
