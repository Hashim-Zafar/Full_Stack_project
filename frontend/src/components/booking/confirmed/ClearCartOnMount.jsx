"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart.store";

/** Empties the cart once the customer has left the booking flow with a confirmed booking. */
export default function ClearCartOnMount() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
