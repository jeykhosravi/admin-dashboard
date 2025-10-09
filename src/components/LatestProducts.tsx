import React from "react";
import Image from "next/image";
import { Product } from "@/types";

interface LatestProductsProps {
  products: Product[];
}

export const LatestProducts: React.FC<LatestProductsProps> = ({ products }) => {
  return (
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
  );
};
