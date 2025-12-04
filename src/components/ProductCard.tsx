"use client";

import Image from "next/image";
import { Product } from "@/types/product";
import { useCart } from "@/hooks/useCart";

export default function ProductCard({ product }: { product: Product }) {
  const { dispatch } = useCart();

  return (
    <div className=" bg-white text-black border rounded-xl p-4 shadow hover:shadow-lg transition">
      <Image
        src={product.image}
        alt={product.title}
        width={300}
        height={300}
        className="rounded-lg"
      />
      <h3 className="mt-2 font-semibold">{product.title}</h3>
      <p className="text-lg font-bold">${product.price}</p>

      <button
        onClick={() =>
          dispatch({
            type: "ADD",
            payload: { ...product, quantity: 1 }
          })
        }
        className="mt-3 w-ful p-2 rounded-lg border "
      >
        Add to basket
      </button>
    </div>
  );
}
