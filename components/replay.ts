import type { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll trigger for an entrance that plays every time its element comes into view: scrolling down it plays from the
 * start, scrolling back up past it undoes it, and coming back from below plays it again. For something inside a sheet
 * that stays pinned, pass the sheet as `section`, so the replay starts while the next sheet still covers it. Where the
 * sheet is not pinned (small screens) the element itself decides, or it would play before it can be seen.
 */
export const replay = (trigger: Element, start: string, section?: Element, end = "bottom 12%"): ScrollTrigger.Vars => {
  const pinned = section && getComputedStyle(section).position === "sticky";
  return { trigger, start, endTrigger: pinned ? section : trigger, end: pinned ? "bottom 32%" : end, toggleActions: "restart none restart reverse" };
};
