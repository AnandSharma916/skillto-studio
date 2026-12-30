"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { homeMotion, turnCards } from "./homeMotion";
import { replay } from "./replay";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const MOTION = "(prefers-reduced-motion: no-preference)";
const LARGE = `${MOTION} and (min-width: 901px) and (min-height: 640px)`;
const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

/**
 * All scroll and pointer animation for the site. It finds elements by class name, so pages stay plain markup:
 * add `className="rise"` to anything that should animate in. Visitors who prefer reduced motion get none of it.
 */
export function Motion() {
  const path = usePathname();
  const lenis = useRef<Lenis>(null);
  const cursor = useRef<HTMLDivElement>(null);

  // Smooth scrolling, kept for the whole visit
  useEffect(() => {
    if (!matchMedia(MOTION).matches) return;
    const instance = new Lenis({ lerp: 0.11, anchors: true });
    lenis.current = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  useGSAP(
    () => {
      // A new page starts where the router put it, not where the last scroll was heading
      lenis.current?.resize();
      lenis.current?.scrollTo(window.scrollY, { immediate: true, force: true });

      const mm = gsap.matchMedia();
      const faint = { opacity: 0.12, filter: "blur(6px)" };
      const inked = { opacity: 1, filter: "blur(0px)", stagger: 0.1, ease: "none" };
      const inkIn = (p: HTMLElement) => gsap.fromTo(p.children, faint, { ...inked, scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 50%", scrub: 0.6 } });

      // Switches on the pinned gallery's layout in globals.css. It makes the page much taller, so it comes
      // before everything that measures a scroll position.
      mm.add(LARGE, () => {
        document.documentElement.classList.add("pinned");
        return () => document.documentElement.classList.remove("pinned");
      });

      mm.add(MOTION, () => {
        // Headings: lines slide up from behind a mask
        all("main h2").filter((h) => !h.closest(".rise:not(.head), .fx")).forEach((h) => {
          SplitText.create(h, {
            type: "lines", mask: "lines", linesClass: "line", autoSplit: true,
            onSplit: (self) => gsap.from(self.lines, {
              yPercent: 115, rotation: 4, transformOrigin: "0 100%", duration: 1.1, stagger: 0.12, ease: "expo.out",
              scrollTrigger: replay(h, "top 88%"),
            }),
          });
        });

        homeMotion();

        // Paragraph that inks in word by word
        all(".statement").filter((p) => !p.closest(".iris")).forEach(inkIn);

        // Pictures wipe open; everything else marked .rise lifts in, neighbours one after another
        const framed = ".gallery .rise, .shots .rise, .shelf .rise, .mark > img.rise";
        const pictures = all(".gallery .rise img, .shots .rise img, .shelf .rise img, .mark > img.rise");
        const blocks = all(".rise:not(.head), .head > p").filter((el) => !el.matches(framed) && !el.closest(".results.fx .nums"));
        const spread = (els: Element[], each: number) => Math.min(each, 0.8 / els.length);
        const reveal = (els: HTMLElement[], start: string, from: gsap.TweenVars, to: gsap.TweenVars, each: number) => {
          if (!els.length) return;
          gsap.set(els, from);
          const show = (batch: Element[]) => gsap.fromTo(batch, from, { ...to, stagger: spread(batch, each), overwrite: true });
          ScrollTrigger.batch(els, {
            start, end: "bottom 12%", onEnter: show, onEnterBack: show,
            onLeaveBack: (batch) => gsap.to(batch, { ...from, duration: 0.4, overwrite: true }),
          });
        };
        reveal(pictures, "top 96%", { clipPath: "inset(100% 0% 0% 0% round 30px)", y: 60 },
          { clipPath: "inset(0% 0% 0% 0% round 30px)", y: 0, duration: 1.1, ease: "expo.out", clearProps: "clipPath,transform" }, 0.12);
        reveal(blocks, "top 94%", { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", clearProps: "opacity,transform" }, 0.07);

        // Pictures drift inside their frames
        all(".window img").forEach((img) => gsap.fromTo(img, { scale: 1.25, yPercent: -7 }, {
          scale: 1.06, yPercent: 3, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        }));
        all(".zoom img").forEach((img) => gsap.fromTo(img, { clipPath: "inset(8% 16% 8% 16% round 60px)", scale: 0.92 }, {
          clipPath: "inset(0% 0% 0% 0% round 30px)", scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top 85%", end: "center 55%", scrub: 0.6 },
        }));

        // Palette bars grow, points tip into place, the owl climbs up
        all(".bars").forEach((bars) => gsap.from(bars.querySelectorAll("button"), {
          clipPath: "inset(100% 0% 0% 0%)", duration: 1, stagger: 0.09, ease: "expo.out", scrollTrigger: replay(bars, "top 80%"),
        }));
        all(".cta").forEach((cta) => gsap.fromTo(cta.querySelector(".peek"), { yPercent: 80, rotation: 10 }, {
          yPercent: 0, rotation: 0, ease: "none", scrollTrigger: { trigger: cta, start: "top 75%", end: "bottom bottom", scrub: 0.8 },
        }));

        // Endless bands speed up and lean with the scroll, then settle again
        const bands = all(".ribbon p, .lane ul, .giant p").flatMap((el) => el.getAnimations());
        const pace = { rate: 1 };
        const applyPace = () => bands.forEach((a) => { a.playbackRate = pace.rate; });
        const lean = gsap.quickTo(".giant p em, .lane li", "skewX", { duration: 0.5, ease: "power3" });
        const calm = gsap.delayedCall(0.12, () => {
          gsap.to(pace, { rate: 1, duration: 1.1, ease: "power2.out", overwrite: true, onUpdate: applyPace });
          lean(0);
        }).pause();
        ScrollTrigger.create({
          start: 0, end: "max",
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-3000, 3000, self.getVelocity());
            gsap.to(pace, { rate: 1 + Math.abs(v) / 500, duration: 0.25, overwrite: true, onUpdate: applyPace });
            lean(v / -220);
            calm.restart(true);
          },
        });

        // Cards tilt towards the pointer, buttons pull towards it, and a label follows it over work
        const undo: (() => void)[] = [];
        const listen = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
          el.addEventListener(type, fn);
          undo.push(() => el.removeEventListener(type, fn));
        };
        if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
          all("main .btn").forEach((btn) => {
            const x = gsap.quickTo(btn, "x", { duration: 0.6, ease: "elastic.out(1,0.4)" });
            const y = gsap.quickTo(btn, "y", { duration: 0.6, ease: "elastic.out(1,0.4)" });
            listen(btn, "pointermove", (e) => {
              const b = btn.getBoundingClientRect();
              x((e.clientX - b.left - b.width / 2) * 0.22);
              y((e.clientY - b.top - b.height / 2) * 0.3);
            });
            listen(btn, "pointerleave", () => { x(0); y(0); });
          });
          all(".points li, .svchero .window").forEach((el) => {
            const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" });
            const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
            listen(el, "pointermove", (e) => {
              gsap.set(el, { transformPerspective: 900 });
              const b = el.getBoundingClientRect();
              ry(((e.clientX - b.left) / b.width - 0.5) * 12);
              rx(((e.clientY - b.top) / b.height - 0.5) * -12);
            });
            listen(el, "pointerleave", () => { rx(0); ry(0); });
          });
          const tag = cursor.current;
          if (tag) {
            gsap.set(tag, { xPercent: -50, yPercent: -50, scale: 0 });
            const x = gsap.quickTo(tag, "x", { duration: 0.35, ease: "power3" });
            const y = gsap.quickTo(tag, "y", { duration: 0.35, ease: "power3" });
            all(".card, a.next, .shelf a, .svc").forEach((el) => {
              listen(el, "pointerenter", (e) => {
                gsap.set(tag, { x: e.clientX, y: e.clientY });
                gsap.to(tag, { scale: 1, duration: 0.45, ease: "back.out(2)", overwrite: "auto" });
              });
              listen(el, "pointermove", (e) => { x(e.clientX); y(e.clientY); });
              listen(el, "pointerleave", () => gsap.to(tag, { scale: 0, duration: 0.25, overwrite: "auto" }));
            });
          }
        }
        return () => {
          undo.forEach((fn) => fn());
          bands.forEach((a) => { a.playbackRate = 1; });
        };
      });

      // Home opening on large screens: into the owl's eye, where the introduction inks in
      mm.add(LARGE, () => {
        all(".stage").forEach((stage) => {
          gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top top+=76", end: "bottom bottom", scrub: 0.6 } })
            .to(".stage .big", { scale: 3.2, duration: 4, ease: "power2.in" }, 0)
            .to(".stage .title", { y: -140, duration: 4 }, 0)
            .to(".stage .t1 img", { x: -60, y: 260, rotation: -30, duration: 3.4 }, 0)
            .to(".stage .t2 img", { x: 260, y: -160, rotation: 32, duration: 3.4 }, 0)
            .to(".stage .t3 img", { x: 300, y: 120, rotation: 22, duration: 3.4 }, 0)
            .fromTo(".stage .iris", { "--iris": 0 }, { "--iris": 125, duration: 3.4, ease: "power2.in" }, 0.8)
            .to(".stage .late > *", { x: -120, opacity: 0, stagger: 0.15, duration: 1 }, 0.5)
            .fromTo(".stage .statement", { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4 }, 3)
            .fromTo(".stage .statement span", faint, { ...inked, stagger: 0.17, duration: 0.8 }, 3.7)
            .to({}, { duration: 0.7 });
        });
      });

      // Smaller screens scroll through the same opening
      mm.add(`${MOTION} and (max-width: 900px), ${MOTION} and (max-height: 639px)`, () => {
        all(".iris .statement").forEach(inkIn);
        all(".hero").forEach((hero) => {
          const leave = { trigger: hero, start: "top top+=76", end: "bottom top", scrub: 0.5 };
          gsap.to(".t1 img", { x: -60, y: -90, rotation: -22, ease: "none", scrollTrigger: leave });
          gsap.to(".t2 img", { x: 60, y: -120, rotation: 24, ease: "none", scrollTrigger: leave });
          gsap.to(".t3 img", { x: 50, y: -50, rotation: 14, ease: "none", scrollTrigger: leave });
        });
      });

      // Pinned sideways gallery
      mm.add(LARGE, () => {
        all(".rail").forEach((rail) => {
          const track = rail.querySelector<HTMLElement>(".track");
          if (!track) return;
          const pan = gsap.to(track, {
            x: () => document.documentElement.clientWidth - track.offsetWidth, ease: "none",
            scrollTrigger: { trigger: rail, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
          });
          turnCards([...track.children] as HTMLElement[], pan);
        });
      });

      // Division sheets shrink back as the next one slides over them
      mm.add(`${MOTION} and (min-width: 901px) and (min-height: 760px)`, () => {
        const sheets = all(".panel");
        sheets.slice(0, -1).forEach((sheet, i) => gsap.fromTo(sheet, { scale: 1, "--dim": 0 }, {
          scale: 0.9, "--dim": 0.28, transformOrigin: "50% 0%", ease: "none",
          scrollTrigger: { trigger: sheets[i + 1], start: "top bottom", end: "top top+=73", scrub: true },
        }));
      });

      // Re-measure when the page changes height ("Show all brands", late fonts)
      let height = document.body.offsetHeight;
      const later = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
      const observer = new ResizeObserver(() => {
        if (Math.abs(document.body.offsetHeight - height) < 2) return;
        height = document.body.offsetHeight;
        later.restart(true);
      });
      observer.observe(document.body);
      return () => observer.disconnect();
    },
    { dependencies: [path], revertOnUpdate: true },
  );

  return <div ref={cursor} className="cursor" aria-hidden="true">Open</div>;
}
