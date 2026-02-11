import { carts } from "../store/cartStore";
import { addItemToCart, clearCart, getCart } from "../services/cartService";

describe("cartService", () => {
  const userId = "user-1";
  const productId = "product-1";

  beforeEach(() => {
    carts.clear(); // reset in-memory store before each test
  });

  it("should throw error if userId is missing", () => {
    expect(() => addItemToCart("", productId, 1)).toThrow(
      "userId and productId are required",
    );
  });

  it("should throw error if productId is missing", () => {
    expect(() => addItemToCart(userId, "", 1)).toThrow(
      "userId and productId are required",
    );
  });

  it("should throw error if quantity is 0 or less", () => {
    expect(() => addItemToCart(userId, productId, 0)).toThrow(
      "quantity must be greater than 0",
    );

    expect(() => addItemToCart(userId, productId, -5)).toThrow(
      "quantity must be greater than 0",
    );
  });

  it("should create a new cart if cart does not exist", () => {
    const cart = addItemToCart(userId, productId, 2);

    expect(cart).toBeDefined();
    expect(cart?.userId).toBe(userId);
    expect(cart?.items.length).toBe(1);
    expect(cart?.items[0]).toEqual({ productId, quantity: 2 });
  });

  it("should add a new item to existing cart", () => {
    addItemToCart(userId, productId, 2);

    const cart = addItemToCart(userId, "product-2", 1);

    expect(cart).toBeDefined();
    expect(cart!.items.length).toBe(2);
    expect(cart!.items).toEqual([
      { productId: "product-1", quantity: 2 },
      { productId: "product-2", quantity: 1 },
    ]);
  });

  it("should increase quantity if product already exists in cart", () => {
    addItemToCart(userId, productId, 2);

    const cart = addItemToCart(userId, productId, 3);

    expect(cart!.items.length).toBe(1);
    expect(cart!.items[0]).toEqual({ productId, quantity: 5 });
  });

  it("should return empty cart if no cart exists", () => {
    const cart = getCart(userId);

    expect(cart.userId).toBe(userId);
    expect(cart.items).toEqual([]);
  });

  it("should return existing cart if cart exists", () => {
    addItemToCart(userId, productId, 2);

    const cart = getCart(userId);

    expect(cart.userId).toBe(userId);
    expect(cart.items.length).toBe(1);
    expect(cart.items[0]).toEqual({ productId, quantity: 2 });
  });

  it("should clear cart successfully", () => {
    addItemToCart(userId, productId, 2);

    clearCart(userId);

    const cart = getCart(userId);

    expect(cart.items).toEqual([]);
  });
});
