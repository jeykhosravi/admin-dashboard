import { getProducts } from "@/lib/data";
import { Product } from "@/types";
import Image from "next/image";

export default async function ProductsPage() {
  const products: Product[] = await getProducts();
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Products</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="relative w-full h-40 mb-3">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain rounded-lg"
              />
            </div>
            <h2 className="text-sm font-medium line-clamp-2">
              {product.title}
            </h2>
            <p className="text-indigo-600 font-bold mt-2">${product.price}</p>
            <p className="text-xs text-gray-500 mt-1 capitalize">
              {product.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
