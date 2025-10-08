import { User, Product, Order } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL as string;

export async function getUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getOrders(): Promise<Order[]> {
  const res = await fetch(`${BASE_URL}/carts`);
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
}
