"use client";

import { useEffect, useState } from "react";
import { getUsers, getProducts, getOrders } from "@/lib/data";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Product, Order } from "@/types";
import Image from "next/image";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        getUsers(),
        getProducts(),
        getOrders(),
      ]);

      setStats({
        users: usersRes.length,
        products: productsRes.length,
        orders: ordersRes.length,
      });
      setOrders(ordersRes);
      setProducts(productsRes);
      setLoading(false);
    }

    fetchData();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  // Generate fake chart data (using order count by month)
  const chartData = Array.from({ length: 6 }).map((_, i) => ({
    month: `Month ${i + 1}`,
    orders: Math.floor(Math.random() * 50) + 10,
  }));

  return (
    <div className="space-y-8">
      {/* --- Top Stats Cards --- */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Users"
          value={stats.users}
          color="from-indigo-500 to-blue-500"
        />
        <StatCard
          title="Total Products"
          value={stats.products}
          color="from-pink-500 to-rose-500"
        />
        <StatCard
          title="Total Orders"
          value={stats.orders}
          color="from-amber-500 to-orange-500"
        />
      </div>

      {/* --- Chart Section --- */}
      <section className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          Sales Overview
        </h2>
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* --- Latest Products --- */}
      <section className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          Latest Products
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <div
              key={p.id}
              className="border rounded-xl p-4 hover:shadow-md transition"
            >
              <div className="relative w-full h-40 mb-3">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>
              <h3 className="text-sm font-medium line-clamp-2">{p.title}</h3>
              <p className="text-indigo-600 font-semibold mt-1">${p.price}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// 🔹 Small reusable stat card component
function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div
      className={`bg-gradient-to-r ${color} text-white p-6 rounded-xl shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1`}
    >
      <h2 className="text-sm font-medium opacity-90">{title}</h2>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}
