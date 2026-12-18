/**
 * Booking-step rules shared by the step links, the Continue button and the route guard.
 * Each step needs everything chosen on the steps before it.
 */

/** Can the customer open the step at `stepIndex`? */
export function isStepReachable(stepIndex, { servicesCount, selectedProfessionalId }) {
  if (stepIndex >= 1 && servicesCount === 0) return false;
  if (stepIndex >= 2 && selectedProfessionalId === null) return false;
  return true;
}

/** Has the customer finished the step at `stepIndex`, so Continue is enabled? */
export function isStepComplete(stepIndex, { servicesCount, selectedProfessionalId, selectedDateKey, selectedTime }) {
  switch (stepIndex) {
    case 0:
      return servicesCount > 0;
    case 1:
      return servicesCount > 0 && selectedProfessionalId !== null;
    case 2:
      return servicesCount > 0 && selectedProfessionalId !== null && Boolean(selectedDateKey) && selectedTime !== null;
    default:
      return true;
  }
}
