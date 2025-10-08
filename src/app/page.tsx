import { getUsers, getProducts, getOrders } from "@/lib/data";
import Link from "next/link";

export default async function Page() {
  const [users, products, orders] = await Promise.all([
    getUsers(),
    getProducts(),
    getOrders(),
  ]);

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      color: "from-indigo-500 to-blue-500",
    },
    {
      title: "Total Products",
      value: products.length,
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Total Orders",
      value: orders.length,
      color: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 w-full max-w-[1000px]">
      {stats.map((item) => (
        <div
          key={item.title}
          className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-xl shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1`}
        >
          <h2 className="text-sm font-medium opacity-90">{item.title}</h2>
          <p className="text-4xl font-bold mt-2">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
