import { Router } from "express";
import { cart } from "../data/cart";
import { products } from "../data/products";

const router = Router();

const calculateSubtotal = () =>
  cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );


router.get("/", (_req, res) => {
  res.json({
    items: cart.items,
    subtotal: calculateSubtotal(),
  });
});


router.post("/", (req, res) => {
  const { productId, quantity } = req.body as {
    productId?: string;
    quantity?: number;
  };

  if (!productId || typeof quantity !== "number" || quantity <= 0) {
    return res.status(400).json({ message: "Invalid payload" });
  }

  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const existing = cart.items.find((i) => i.product.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ product, quantity });
  }

  res.status(201).json({
    items: cart.items,
    subtotal: calculateSubtotal(),
  });
});

router.post("/checkout", (_req, res) => {  
  cart.items.length = 0;

  res.json({
    items: cart.items,
    subtotal: 0,
  });
});

router.patch("/", (req, res) => {
  const { productId, quantity } = req.body as {
    productId?: string;
    quantity?: number;
  };

  if (!productId || typeof quantity !== "number") {
    return res.status(400).json({ message: "Invalid payload" });
  }

  const index = cart.items.findIndex((i) => i.product.id === productId);
  if (index === -1) {
    return res.status(404).json({ message: "Item not in cart" });
  }

  if (quantity <= 0) {
    cart.items.splice(index, 1);
  } else {
    cart.items[index].quantity = quantity;
  }

  res.json({
    items: cart.items,
    subtotal: calculateSubtotal(),
  });
});

export default router;
