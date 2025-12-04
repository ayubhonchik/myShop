"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export default function Navbar() {
  const { state } = useCart();

  return (
    <nav className="w-full flex justify-between px-6 py-4 shadow-sm bg-white">
      <Link href="/" className="text-2xl font-bold">
        SHOP.CO
      </Link>
      <a className="text-black" href="">Shop</a>
      <a className="text-black" href="">On sale</a>
      <a className="text-black" href="">New arrivals</a>
      <a className="text-black" href="">Brands</a>
      <span className="w-90"></span>

      <Link href="/cart" className="relative text-black">
        basket
        {state.items.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-2 py-0.5 rounded-full">
            {state.items.length}
          </span>
        )}
      </Link>
    </nav>
  );
}
