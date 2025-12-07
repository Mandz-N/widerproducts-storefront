import type { Product } from "../models/product";

export const products: Product[] = [
  {
    id: "1",
    name: "Everyday Oversized Tee",
    description: "Relaxed fit cotton t-shirt, perfect for layering or lounging.",
    price: 249.0,
    imgUrl:
      "https://images.pexels.com/photos/7671168/pexels-photo-7671168.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&dpr=1",
    stockAvailable: true,
  },
  {
    id: "2",
    name: "Soft Knit Hoodie",
    description: "Mid-weight hoodie with a brushed inside for extra comfort.",
    price: 599.0,
    imgUrl:
      "https://images.pexels.com/photos/7671169/pexels-photo-7671169.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&dpr=1",
    stockAvailable: true,
  },
  {
    id: "3",
    name: "Tapered Joggers",
    description: "Slim tapered joggers with elastic cuff and drawstring waist.",
    price: 429.0,
    imgUrl:
      "https://images.pexels.com/photos/7671184/pexels-photo-7671184.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&dpr=1",
    stockAvailable: true,
  },
  {
    id: "4",
    name: "Lightweight Puffer Jacket",
    description: "Packable puffer jacket for chilly mornings and late nights.",
    price: 899.0,
    imgUrl:
      "https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&dpr=1",
    stockAvailable: false,
  },
];
