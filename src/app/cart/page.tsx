"use client";

import { useCart } from "@/hooks/useCart";
import CartItem from "@/components/CartItem";

export default function CartPage() {
  const { state } = useCart();

  const total = state.items.reduce(
    (sum: number, i: any) => sum + i.price * i.quantity,
    0
  );

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>

      <div className="flex flex-col gap-4">
        {state.items.map((item: any) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="mt-6 text-2xl font-bold">
        Total: ${total}
      </div>
    </main>
  );
}
