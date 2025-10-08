export default function Page() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-gray-500 text-sm">Total Users</h2>
        <p className="text-3xl font-bold mt-2">124</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-gray-500 text-sm">Total Orders</h2>
        <p className="text-3xl font-bold mt-2">312</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-gray-500 text-sm">Revenue</h2>
        <p className="text-3xl font-bold mt-2">€18,920</p>
      </div>
    </div>
  );
}
