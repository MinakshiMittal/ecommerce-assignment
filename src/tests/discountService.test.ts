import { discountCodes } from "../store/discountStore";
import {
  generateDiscountCode,
  markDiscountUsed,
  validateDiscountCode,
} from "../services/discountService";
import { DISCOUNT_PERCENTAGE } from "../config/constants";

describe("discountService", () => {
  const userId = "user-1";

  beforeEach(() => {
    discountCodes.clear();
  });

  it("should generate a discount code and store it", () => {
    const codeObj = generateDiscountCode(userId);

    expect(codeObj).toBeDefined();
    expect(codeObj.code).toContain("SAVE");
    expect(codeObj.percentage).toBe(DISCOUNT_PERCENTAGE);
    expect(codeObj.isUsed).toBe(false);
    expect(codeObj.issuedToUserId).toBe(userId);
    expect(codeObj.createdAt).toBeDefined();

    const stored = discountCodes.get(codeObj.code);
    expect(stored).toBeDefined();
    expect(stored?.code).toBe(codeObj.code);
  });

  it("should validate a valid discount code", () => {
    const codeObj = generateDiscountCode(userId);

    const validated = validateDiscountCode(codeObj.code, userId);

    expect(validated.code).toBe(codeObj.code);
    expect(validated.isUsed).toBe(false);
    expect(validated.issuedToUserId).toBe(userId);
  });

  it("should throw error if discount code does not exist", () => {
    expect(() => validateDiscountCode("INVALID123", userId)).toThrow(
      "Invalid discount code",
    );
  });

  it("should throw error if discount code already used", () => {
    const codeObj = generateDiscountCode(userId);

    markDiscountUsed(codeObj.code);

    expect(() => validateDiscountCode(codeObj.code, userId)).toThrow(
      "Discount code already used",
    );
  });

  it("should throw error if discount code belongs to another user", () => {
    const codeObj = generateDiscountCode("user-2");

    expect(() => validateDiscountCode(codeObj.code, userId)).toThrow(
      "Discount code does not belong to this user",
    );
  });

  it("should mark discount code as used", () => {
    const codeObj = generateDiscountCode(userId);

    markDiscountUsed(codeObj.code);

    const stored = discountCodes.get(codeObj.code);

    expect(stored).toBeDefined();
    if (!stored) return;

    expect(stored.isUsed).toBe(true);
    expect(stored.usedAt).toBeDefined();
  });

  it("should do nothing if markDiscountUsed is called with invalid code", () => {
    expect(() => markDiscountUsed("INVALID")).not.toThrow();
  });
});
