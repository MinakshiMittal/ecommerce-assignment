import { seedProducts } from "../store/productStore";
import { addItemToCart } from "../services/cartService";
import { checkout } from "../services/checkoutService";
import { discountCodes } from "../store/discountStore";
import { orders } from "../store/orderStore";

beforeEach(() => {
  discountCodes.clear();
  orders.length = 0;
  seedProducts();
});

describe("Checkout Service", () => {
  it("should throw error if cart is empty", () => {
    expect(() => checkout("u1")).toThrow("Cart is empty");
  });

  it("should checkout successfully without discount", () => {
    addItemToCart("u1", "p1", 2);

    const result = checkout("u1");

    expect(result.order.totalAmount).toBe(998);
    expect(result.order.discountAmount).toBe(0);
    expect(result.order.finalAmount).toBe(998);
  });

  it("should generate coupon on every 3rd order", () => {
    addItemToCart("u1", "p1", 1);
    checkout("u1");

    addItemToCart("u1", "p1", 1);
    checkout("u1");

    addItemToCart("u1", "p1", 1);
    const result = checkout("u1");

    expect(result.generatedCoupon).not.toBeNull();
    expect(result.generatedCoupon?.percentage).toBe(10);
  });

  it("should apply discount code correctly", () => {
    addItemToCart("u1", "p1", 1);
    const first = checkout("u1");

    addItemToCart("u1", "p1", 1);
    checkout("u1");

    addItemToCart("u1", "p1", 1);
    const third = checkout("u1");

    const coupon = third.generatedCoupon;
    expect(coupon).not.toBeNull();

    addItemToCart("u1", "p2", 1);

    const discountedOrder = checkout("u1", coupon!.code);

    expect(discountedOrder.order.discountAmount).toBeGreaterThan(0);
    expect(discountedOrder.order.finalAmount).toBeLessThan(
      discountedOrder.order.totalAmount,
    );
  });

  it("should not allow reusing discount code", () => {
    addItemToCart("u1", "p1", 1);
    checkout("u1");

    addItemToCart("u1", "p1", 1);
    checkout("u1");

    addItemToCart("u1", "p1", 1);
    const third = checkout("u1");

    const coupon = third.generatedCoupon;
    expect(coupon).not.toBeNull();

    addItemToCart("u1", "p2", 1);
    checkout("u1", coupon!.code);

    addItemToCart("u1", "p2", 1);
    expect(() => checkout("u1", coupon!.code)).toThrow(
      "Discount code already used",
    );
  });
});
