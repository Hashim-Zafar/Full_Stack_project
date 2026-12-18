"use client";

import { create } from "zustand";

/**
 * Which service category tab is highlighted on the Services step.
 * `isAutoScrolling` pauses scroll-spy while a tab click scrolls the page.
 */
export const useServiceTabsStore = create((set) => ({
  activeId: "",
  isAutoScrolling: false,
  setActiveId: (id) => set({ activeId: id }),
  setIsAutoScrolling: (value) => set({ isAutoScrolling: value }),
}));
