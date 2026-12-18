/** Totals for the services in the cart. Each service reserves its maximum duration. */
export function getCartTotals(services) {
  return services.reduce(
    (totals, service) => ({
      totalPrice: totals.totalPrice + service.price,
      totalMinutes: totals.totalMinutes + service.time,
    }),
    { totalPrice: 0, totalMinutes: 0 },
  );
}
