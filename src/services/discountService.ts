import { discountCodes } from "../store/discountStore";
import { DiscountCode } from "../types/discount";
import { DISCOUNT_PERCENTAGE } from "../config/constants";

export function generateDiscountCode(userId: string): DiscountCode {
  const code = `SAVE${Math.floor(1000 + Math.random() * 9000)}`;

  const newCode: DiscountCode = {
    code,
    percentage: DISCOUNT_PERCENTAGE,
    isUsed: false,
    issuedToUserId: userId,
    createdAt: new Date().toISOString(),
  };

  discountCodes.set(code, newCode);
  return newCode;
}

export function validateDiscountCode(code: string, userId: string) {
  const found = discountCodes.get(code);

  if (!found) {
    throw new Error("Invalid discount code");
  }

  if (found.isUsed) {
    throw new Error("Discount code already used");
  }

  if (found.issuedToUserId !== userId) {
    throw new Error("Discount code does not belong to this user");
  }

  return found;
}

export function markDiscountUsed(code: string) {
  const found = discountCodes.get(code);
  if (!found) return;

  found.isUsed = true;
  found.usedAt = new Date().toISOString();
  discountCodes.set(code, found);
}
