"use client";

import { createContext, useReducer, ReactNode } from "react";
import { CartItemType } from "@/types/cart";

type CartState = {
  items: CartItemType[];
};

type Action =
  | { type: "ADD"; payload: CartItemType }
  | { type: "INCREMENT"; payload: string }
  | { type: "DECREMENT"; payload: string }
  | { type: "REMOVE"; payload: string };

const initialState: CartState = {
  items: []
};

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD":
      const exists = state.items.find(i => i.id === action.payload.id);
      if (exists) {
        return {
          items: state.items.map(i =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        };
      }
      return {
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };

    case "INCREMENT":
      return {
        items: state.items.map(i =>
          i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
        )
      };

    case "DECREMENT":
      return {
        items: state.items
          .map(i =>
            i.id === action.payload
              ? { ...i, quantity: i.quantity - 1 }
              : i
          )
          .filter(i => i.quantity > 0)
      };

    case "REMOVE":
      return {
        items: state.items.filter(i => i.id !== action.payload)
      };

    default:
      return state;
  }
}

export const CartContext = createContext<any>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
