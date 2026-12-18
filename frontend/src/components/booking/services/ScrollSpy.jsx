"use client";

import { useEffect } from "react";
import { getStickyTopOffset } from "@/helpers/dom";
import { useServiceTabsStore } from "@/store/serviceTabs.store";

/** Highlights the tab of the category section that is most visible. Renders nothing. */
export default function ScrollSpy({ sectionIds }) {
  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const { setActiveId } = useServiceTabsStore.getState();

    const observer = new IntersectionObserver(
      (entries) => {
        if (useServiceTabsStore.getState().isAutoScrolling) return;

        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (mostVisible) setActiveId(mostVisible.target.id);
      },
      { rootMargin: `-${getStickyTopOffset()}px 0px -55% 0px`, threshold: [0.2, 0.35, 0.5, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    if (!useServiceTabsStore.getState().activeId) setActiveId(sections[0].id);

    return () => observer.disconnect();
  }, [sectionIds]);

  return null;
}
