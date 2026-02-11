import { carts } from "../store/cartStore";

export function addItemToCart(
  userId: string,
  productId: string,
  quantity: number,
) {
  if (!userId || !productId) {
    throw new Error("userId and productId are required");
  }

  if (quantity <= 0) {
    throw new Error("quantity must be greater than 0");
  }

  const existingCart = carts.get(userId);

  if (!existingCart) {
    carts.set(userId, {
      userId,
      items: [{ productId, quantity }],
    });

    return carts.get(userId);
  }

  const existingItem = existingCart.items.find(
    (i) => i.productId === productId,
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    existingCart.items.push({ productId, quantity });
  }

  carts.set(userId, existingCart);
  return existingCart;
}

export function getCart(userId: string) {
  return carts.get(userId) || { userId, items: [] };
}

export function clearCart(userId: string) {
  carts.delete(userId);
}
