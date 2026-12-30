import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { replay } from "./replay";

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

/** Splits a heading into words and letters, and hands the letters to `animate` (again whenever a new width re-splits it). */
function letters(h: HTMLElement, animate: (chars: Element[]) => gsap.core.Animation, mask?: "chars") {
  SplitText.create(h, { type: "words,chars", charsClass: "char", mask, autoSplit: true, onSplit: (split) => animate(split.chars) });
}

/**
 * The home page's sections, each with an entrance of its own. A section marked `fx` is left out of the shared
 * animations in Motion.tsx, which calls this inside its "motion allowed" block.
 */
export function homeMotion() {
  // Opening: once the visitor is well past it, coming back up plays the hero's CSS entrance again
  all(".stage").forEach((stage) => {
    const hero = stage.querySelector<HTMLElement>(".hero");
    if (!hero) return;
    ScrollTrigger.create({
      trigger: stage, start: "45% top",
      onLeaveBack: () => {
        hero.classList.add("rewind");
        void hero.offsetWidth;
        hero.classList.remove("rewind");
      },
    });
  });

  all(".panel .lead").forEach((p) => gsap.from(p, { opacity: 0, y: 50, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: replay(p, "top 92%", p.closest(".panel") ?? p) }));

  // Work: the heading's words shoot in from alternate sides. The cards turn in 3D, see turnCards.
  all(".rail.fx h2").forEach((h) => SplitText.create(h, {
    type: "words", autoSplit: true,
    onSplit: (self) => gsap.from(self.words, {
      x: (i) => (i % 2 ? 1 : -1) * innerWidth * 0.5, skewX: (i) => (i % 2 ? 35 : -35), opacity: 0, duration: 1.1, stagger: 0.07, ease: "expo.out", clearProps: "transform,opacity",
      scrollTrigger: replay(h.closest(".rail") ?? h, "top 75%", undefined, "bottom 40%"),
    }),
  }));

  // Services: the heading's letters turn over like cards, then the pile below is dealt out into its row
  all(".deal").forEach((section) => {
    const h = section.querySelector<HTMLElement>("h2");
    const row = section.querySelector<HTMLElement>(".svcrow");
    if (!h || !row) return;
    letters(h, (chars) => gsap.from(chars, {
      rotationY: 180, opacity: 0, transformPerspective: 500, duration: 0.8, stagger: 0.03, ease: "back.out(1.6)", clearProps: "transform,opacity", scrollTrigger: replay(h, "top 85%"),
    }));
    // Only as many as fit on a screen: a pile of all of them would load every picture at once
    const cards = [...row.children].slice(0, 7) as HTMLElement[];
    gsap.set(cards, { zIndex: (i) => cards.length - i });
    gsap.from(cards, {
      x: (_, li: HTMLElement) => (row.clientWidth - li.offsetWidth) / 2 - li.offsetLeft, y: 50,
      rotation: (i) => [-3, 6, -9, 11, -6][i % 5], duration: 1.2, stagger: { amount: 0.5, from: "end" }, ease: "back.out(1.1)", clearProps: "transform",
      scrollTrigger: replay(row, "top 65%"),
      // The pile sits at the start of the row, so go back there if it was scrolled sideways
      onStart: () => { row.scrollLeft = 0; },
    });
  });

  // Technology: the camera backs away from close up like a drone, letters walk up from the distance, the route rises
  all(".tech").forEach((panel) => {
    const h = panel.querySelector<HTMLElement>("h2");
    const sky = panel.querySelector<HTMLElement>(".sky");
    const route = panel.querySelector<HTMLElement>(".route");
    if (!h || !sky || !route) return;
    letters(h, (chars) => gsap.from(chars, { z: -900, opacity: 0, transformPerspective: 400, duration: 1, stagger: 0.025, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: replay(h, "top 82%", panel) }));
    gsap.fromTo(sky, { scale: 2, transformOrigin: "62% 45%" }, { scale: 1, ease: "power1.out", scrollTrigger: { trigger: panel, start: "top 90%", end: "top 12%", scrub: 0.6 } });
    gsap.from(route.children, { yPercent: 130, opacity: 0, duration: 0.9, stagger: 0.1, ease: "back.out(1.5)", clearProps: "transform,opacity", scrollTrigger: replay(route, "top 98%", panel) });
  });

  // Marketing: the heading is pulled out like a tape measure, a line scans the picture in, the list is ruled off
  all(".mkt").forEach((panel) => {
    const h = panel.querySelector<HTMLElement>("h2");
    const measure = panel.querySelector<HTMLElement>(".measure");
    const lines = panel.querySelector<HTMLElement>(".lines");
    if (!h || !measure || !lines) return;
    gsap.timeline({ scrollTrigger: replay(h, "top 80%", panel) })
      .from(h, { scaleX: 0, transformOrigin: "0% 50%", duration: 1.1, ease: "expo.out", clearProps: "transform" })
      .fromTo(h, { "--tape": 0 }, { "--tape": 1, duration: 0.9, ease: "power2.inOut" }, 0.5);
    gsap.fromTo(measure, { "--scan": 0 }, { "--scan": 100, duration: 2, ease: "power2.inOut", scrollTrigger: replay(measure, "top 72%", panel) });
    gsap.timeline({ scrollTrigger: replay(lines, "top 85%", panel) })
      .fromTo(lines.children, { "--rule": 0 }, { "--rule": 1, duration: 0.9, stagger: 0.12, ease: "power3.inOut" })
      .from(lines.querySelectorAll("a"), { yPercent: 110, duration: 0.7, stagger: 0.12, ease: "power3.out", clearProps: "transform" }, 0.3);
  });

  // Branding: pictures and words are stamped down one by one, the tags swing on their strings
  all(".brand").forEach((panel) => {
    const h = panel.querySelector<HTMLElement>("h2");
    const tags = panel.querySelector<HTMLElement>(".tags");
    const stickers = panel.querySelectorAll(".stickers img");
    if (!h || !tags) return;
    SplitText.create(h, {
      type: "words", autoSplit: true,
      onSplit: (self) => gsap.from(self.words, { scale: 2.6, opacity: 0, duration: 0.4, stagger: 0.13, ease: "power4.in", clearProps: "transform,opacity", scrollTrigger: replay(h, "top 72%", panel) }),
    });
    gsap.from(stickers, {
      scale: 2.4, opacity: 0, rotation: (i) => [-50, 40, 55, -45][i], duration: 0.55, stagger: { each: 0.2, from: "random" }, ease: "power4.in", clearProps: "transform,opacity",
      scrollTrigger: replay(stickers[0], "top 72%", panel),
    });
    gsap.from(tags.children, { rotation: (i) => (i % 2 ? 48 : -48), duration: 3.2, stagger: 0.08, ease: "elastic.out(1.3,.22)", clearProps: "transform", scrollTrigger: replay(tags, "top 60%", panel) });
  });

  // Results: the heading rolls into place like a counter and the boxes fold open like a book
  all(".results.fx").forEach((section) => {
    const h = section.querySelector<HTMLElement>("h2");
    const boxes = section.querySelector<HTMLElement>(".nums");
    if (!h || !boxes) return;
    letters(h, (chars) => gsap.from(chars, {
      yPercent: (i) => (i % 2 ? 140 : -140), duration: 1, stagger: 0.025, ease: "power4.out", clearProps: "transform", scrollTrigger: replay(h, "top 85%"),
    }), "chars");
    gsap.from(boxes.children, {
      rotationY: (i) => (i ? 0 : 95), rotationX: (i) => [0, -95, 95][i], transformOrigin: (i) => ["0% 50%", "50% 0%", "50% 100%"][i],
      transformPerspective: 1600, duration: 1.3, stagger: 0.22, ease: "power3.out", clearProps: "transform", scrollTrigger: replay(boxes, "top 72%"),
    });
  });

  // Clients: scattered letters fly together with the scroll, and the bands of logos open from the middle
  all(".clients.fx").forEach((section) => {
    const h = section.querySelector<HTMLElement>("h2");
    const logos = section.querySelector<HTMLElement>(".logos");
    if (!h || !logos) return;
    letters(h, (chars) => gsap.from(chars, {
      x: () => gsap.utils.random(-0.3, 0.3) * innerWidth, y: () => gsap.utils.random(-220, 260), rotation: () => gsap.utils.random(-140, 140),
      scale: () => gsap.utils.random(0.3, 1.6), opacity: 0, ease: "power2.out", stagger: { amount: 0.3, from: "random" },
      scrollTrigger: { trigger: h, start: "top 95%", end: "center 55%", scrub: 0.6 },
    }));
    gsap.from(logos.children, { clipPath: "inset(0% 50%)", duration: 1.4, stagger: 0.15, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: replay(logos, "top 85%") });
  });

  // Closing call: the colour spreads out from the owl, the heading types itself and a marker underlines it
  all(".cta.fx").forEach((section) => {
    const h = section.querySelector<HTMLElement>("h2");
    if (!h) return;
    gsap.fromTo(section, { clipPath: "circle(6% at 82% 100%)" }, {
      clipPath: "circle(150% at 82% 100%)", ease: "power1.in", scrollTrigger: { trigger: section, start: "top 92%", end: "top 40%", scrub: 0.5 },
    });
    letters(h, (chars) => gsap.timeline({ scrollTrigger: replay(section, "top 45%") })
      .from(chars, { opacity: 0, duration: 0.01, stagger: 0.045 })
      .fromTo(h, { "--mark": "0%" }, { "--mark": "100%", duration: 0.8, ease: "power2.inOut" })
      .from(section.querySelector(".btn"), { scale: 0, duration: 0.9, ease: "elastic.out(1,.55)" }, "<.2"));
  });
}

/** Work cards swing round as they pass: facing in from the right, flat in the middle, turning away on the left. */
export function turnCards(cards: HTMLElement[], pan: gsap.core.Animation) {
  cards.forEach((li, i) => {
    if (i > 1) gsap.fromTo(li, { rotationY: -62, z: -160, transformPerspective: 1100, transformOrigin: "0% 50%" }, {
      rotationY: 0, z: 0, ease: "power1.out", scrollTrigger: { trigger: li, containerAnimation: pan as gsap.core.Tween, start: "left 105%", end: "left 58%", scrub: true },
    });
    // The card inside takes the second turn, so the two never fight over one element
    if (i < cards.length - 2) gsap.fromTo(li.firstElementChild, { rotationY: 0, transformPerspective: 1100, transformOrigin: "100% 50%" }, {
      rotationY: 62, ease: "power1.in", scrollTrigger: { trigger: li, containerAnimation: pan as gsap.core.Tween, start: "right 36%", end: "right -4%", scrub: true },
    });
  });
}
