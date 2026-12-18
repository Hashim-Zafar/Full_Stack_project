"use client";

import { useEffect, useRef } from "react";
import { SERVICE_CATEGORIES } from "@/content/services";
import { cx } from "@/helpers/dom";
import { useServiceTabsStore } from "@/store/serviceTabs.store";
import styles from "./Services.module.css";

const AUTO_SCROLL_MS = 800;

/** Sticky category pills. The active pill follows the scroll position (see ScrollSpy). */
export default function ServiceTabs() {
  const scrollerRef = useRef(null);
  const activeId = useServiceTabsStore((state) => state.activeId);
  const setActiveId = useServiceTabsStore((state) => state.setActiveId);
  const setIsAutoScrolling = useServiceTabsStore((state) => state.setIsAutoScrolling);

  // Keep the active pill centred in the horizontal scroller.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const activeTab = scroller?.querySelector(`[data-tab-id="${activeId}"]`);
    if (!scroller || !activeTab) return;

    const scrollerBox = scroller.getBoundingClientRect();
    const tabBox = activeTab.getBoundingClientRect();
    const tabCenter = tabBox.left - scrollerBox.left + tabBox.width / 2;

    scroller.scrollTo({ left: scroller.scrollLeft + tabCenter - scrollerBox.width / 2, behavior: "smooth" });
  }, [activeId]);

  const handleClick = (event, id) => {
    setActiveId(id);
    setIsAutoScrolling(true);
    window.setTimeout(() => setIsAutoScrolling(false), AUTO_SCROLL_MS);
    event.currentTarget.blur();
  };

  return (
    <div className={styles.tabsBar}>
      <nav ref={scrollerRef} className={styles.tabsScroller} aria-label="Service categories">
        <div className={styles.tabs}>
          {SERVICE_CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              data-tab-id={category.id}
              aria-current={activeId === category.id ? "true" : undefined}
              onClick={(event) => handleClick(event, category.id)}
              className={cx(styles.tab, activeId === category.id && styles.tabActive)}
            >
              {category.navLabel}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
