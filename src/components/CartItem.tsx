"use client";

import Image from "next/image";
import { CartItemType } from "@/types/cart";
import { useCart } from "@/hooks/useCart";

export default function CartItem({ item }: { item: CartItemType }) {
  const { dispatch } = useCart();

  return (
    <div className="flex gap-4 border-b pb-4">
      <Image src={item.image} width={100} height={100} alt={item.title} />

      <div className="flex flex-col justify-between w-full">
        <div>
          <h3 className="font-semibold">{item.title}</h3>
          <p className="text-sm">${item.price}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch({ type: "DECREMENT", payload: item.id })}
            className="px-2 py-1 border rounded"
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() => dispatch({ type: "INCREMENT", payload: item.id })}
            className="px-2 py-1 border rounded"
          >
            +
          </button>

          <button
            onClick={() => dispatch({ type: "REMOVE", payload: item.id })}
            className="text-red-500 ml-auto"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
