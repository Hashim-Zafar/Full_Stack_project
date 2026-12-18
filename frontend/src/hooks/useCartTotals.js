"use client";

import { useMemo } from "react";
import { useCartStore } from "@/store/cart.store";
import { getCartTotals } from "@/helpers/cart";

/** { totalPrice, totalMinutes, count } for the current cart. */
export function useCartTotals() {
  const services = useCartStore((state) => state.services);

  return useMemo(() => ({ ...getCartTotals(services), count: services.length }), [services]);
}
