const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

export async function getProducts() {
  const res = await fetch(`${API_BASE_URL}/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getCart() {
  const res = await fetch(`${API_BASE_URL}/cart`);
  if (!res.ok) throw new Error("Failed to fetch cart");
  return res.json();
}

export async function addToCart(productId: string, quantity = 1) {
  const res = await fetch(`${API_BASE_URL}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });

  if (!res.ok) throw new Error("Failed to add to cart");
  return res.json();
}

export async function updateCart(productId: string, quantity: number) {
  const res = await fetch(`${API_BASE_URL}/cart`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });

  if (!res.ok) throw new Error("Failed to update cart");
  return res.json();
}

export async function checkoutCart() {
  const res = await fetch(`${API_BASE_URL}/cart/checkout`, {
    method: "POST",
  });

  if (!res.ok) throw new Error("Failed to checkout");
  return res.json();
}
