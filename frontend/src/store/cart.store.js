"use client";

import { create } from "zustand";
import { ANY_PROFESSIONAL } from "@/config/booking";
import { todayDateKey } from "@/helpers/datetime";

const initialState = () => ({
  services: [],
  selectedProfessionalId: null,
  selectedProfessionalName: "",
  selectedDateKey: todayDateKey(),
  selectedTime: null,
  customerNote: "",
});

/**
 * Everything the customer picks during the booking flow.
 * Changing services, professional or date clears the chosen time, because
 * that time may no longer be free.
 */
export const useCartStore = create((set) => ({
  ...initialState(),

  addService: (service) =>
    set((state) =>
      state.services.some((existing) => existing.id === service.id)
        ? state
        : { services: [...state.services, service], selectedTime: null },
    ),

  removeService: (id) =>
    set((state) => ({ services: state.services.filter((service) => service.id !== id), selectedTime: null })),

  /** Selecting the same professional again clears the choice. */
  toggleProfessional: (id, name) =>
    set((state) => {
      if (state.selectedProfessionalId === id) {
        return { selectedProfessionalId: null, selectedProfessionalName: ANY_PROFESSIONAL.name, selectedTime: null };
      }
      return { selectedProfessionalId: id, selectedProfessionalName: name, selectedTime: null };
    }),

  setSelectedDateKey: (dateKey) => set({ selectedDateKey: dateKey, selectedTime: null }),
  setSelectedTime: (minute) => set({ selectedTime: minute }),
  setCustomerNote: (note) => set({ customerNote: note }),

  clearCart: () => set(initialState()),
}));
