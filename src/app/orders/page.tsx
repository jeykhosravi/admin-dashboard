
import { getOrders } from "@/lib/data";
import { Order } from "@/types";

export default async function OrdersPage() {
  const orders: Order[] = await getOrders();

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Orders</h1>
      <div className="overflow-x-auto bg-white rounded-xl shadow-sm">
        <table className="min-w-full text-sm text-gray-700">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="py-3 px-4">Order ID</th>
              <th className="py-3 px-4">User ID</th>
              <th className="py-3 px-4">Products Count</th>
              <th className="py-3 px-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-4 font-medium">{order.id}</td>
                <td className="py-3 px-4">{order.userId}</td>
                <td className="py-3 px-4">{order.products.length}</td>
                <td className="py-3 px-4">
                  {new Date(order.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
