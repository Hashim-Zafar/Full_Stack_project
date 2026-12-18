/** Join class names, skipping falsy values: cx("a", isOn && "b") */
export function cx(...classNames) {
  return classNames.filter(Boolean).join(" ");
}

/** Write a CSS variable on <html>, e.g. setRootCssVar("--header-height", "64px"). */
export function setRootCssVar(name, value) {
  document.documentElement.style.setProperty(name, value);
}

/** Height of the sticky booking header + category tabs, used as a scroll offset. */
export function getStickyTopOffset() {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--actionContainer-height");
  const tabsHeight = 56;
  return (Number.parseFloat(value) || 0) + tabsHeight;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
