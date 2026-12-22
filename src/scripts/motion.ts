import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

let mm: gsap.MatchMedia | undefined;
let ctrl: AbortController | undefined;
let lenis: Lenis | undefined;

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

function heroTitle() {
  const title = $("[data-hero] [data-split]");
  if (!title) return;
  const split = SplitText.create(title, { type: "words,chars", mask: "words" });
  gsap.set(title, { opacity: 1 });
  gsap.from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.018, ease: "power4.out" });
}

// GSAP copies an element's current transform when it first touches it, so starting mid-entrance would freeze it there.
const heroEntered = () =>
  Promise.allSettled($$(".hero-card, .hero-visual .shape").flatMap((el) => el.getAnimations().map((a) => a.finished)));

function heroParallax(fine: boolean, signal: AbortSignal) {
  const root = $("[data-hero]");
  if (!root) return;

  gsap.to(".hero-visual .shape", {
    yPercent: (i) => -50 - i * 30,
    ease: "none",
    scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
  });

  // Shapes lean toward the cursor, scaled by their depth, to give the hero some parallax.
  if (fine) {
    const shapes = $$(".hero-visual .shape").map((el) => ({
      d: Number(el.dataset.depth ?? 0.3),
      x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
    }));
    const card = $(".hero-card", root)!;
    const rx = gsap.quickTo(card, "rotationY", { duration: 1, ease: "power3.out" });
    const ry = gsap.quickTo(card, "rotationX", { duration: 1, ease: "power3.out" });
    gsap.set(card, { transformPerspective: 1200 });
    root.addEventListener(
      "pointermove",
      (e) => {
        const nx = e.clientX / innerWidth - 0.5;
        const ny = e.clientY / innerHeight - 0.5;
        shapes.forEach((s) => {
          s.x(nx * 70 * s.d);
          s.y(ny * 70 * s.d);
        });
        rx(nx * 6);
        ry(-ny * 6);
      },
      { signal },
    );
  }
}

function reveals() {
  // Set the start state first and tween to the resting state, so nothing renders, vanishes, then animates.
  gsap.set(".reveal", { y: 32, opacity: 0 });
  ScrollTrigger.batch(".reveal", {
    start: "top 90%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
  });
}

function smoothScroll(signal: AbortSignal) {
  const l = new Lenis({ lerp: 0.1 });
  const raf = (time: number) => l.raf(time * 1000);
  l.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  lenis = l;

  // Glide to same-page section links ourselves; captured first so the router does not also jump.
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const dest = new URL(a.href, location.href);
      if (dest.origin !== location.origin || dest.pathname !== location.pathname || dest.hash.length < 2) return;
      const el = document.getElementById(decodeURIComponent(dest.hash.slice(1)));
      // The skip link keeps its native jump so keyboard focus moves with it.
      if (!el || el.id === "main") return;
      e.preventDefault();
      history.pushState(history.state, "", dest.hash);
      l.scrollTo(el, { duration: 1.2 });
    },
    { capture: true, signal },
  );

  return () => {
    gsap.ticker.remove(raf);
    gsap.ticker.lagSmoothing(500, 33);
    l.destroy();
    lenis = undefined;
  };
}

function jumpTo(top: number) {
  lenis?.scrollTo(top, { immediate: true, force: true });
  // Lenis ignores a target it believes it already reached, so make sure the page really is there.
  if (Math.abs(scrollY - top) > 1) window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
}

function parallaxShapes() {
  $$(".shape[data-depth]").forEach((el) => {
    // The strip already moves as one layer; shapes turning inside it would force a repaint on every frame.
    if (el.closest(".hero-visual, [data-track]")) return;
    const d = Number(el.dataset.depth ?? 0.3);
    gsap.fromTo(
      el,
      { yPercent: 40 * d, rotate: -10 * d },
      {
        yPercent: -60 * d,
        rotate: 14 * d,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}

// Mockups start tilted, like the devices in the original deck, and settle as they scroll in.
function featureRows() {
  $$(".feature-media").forEach((el, i) => {
    gsap.fromTo(
      el,
      { rotate: i % 2 ? 4 : -4, yPercent: 10, scale: 0.92 },
      {
        rotate: 0,
        yPercent: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "center 60%", scrub: 0.6 },
      },
    );
  });
  // The device drifts against the shapes behind it, which gives the flat cutouts some depth.
  $$(".feature-media .stage-device, .case-hero .stage-device").forEach((el) => {
    gsap.fromTo(
      el,
      { y: 28 },
      { y: -28, ease: "none", scrollTrigger: { trigger: el.closest(".stage"), start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
}

function track(signal: AbortSignal) {
  const section = $("[data-track-section]");
  const pin = $("[data-track-pin]");
  const viewport = $("[data-track-viewport]");
  const list = $("[data-track]");
  const hint = $("[data-track-hint]");
  if (!section || !pin || !viewport || !list) return;

  const distance = () => Math.max(0, list.scrollWidth - innerWidth);
  gsap.set(viewport, { overflow: "visible" });
  gsap.set(pin, { height: "100dvh" });
  const oldHint = hint?.textContent;
  if (hint) hint.textContent = "Keep scrolling";

  gsap.set(list, { x: 0, force3D: true });
  const setX = gsap.quickSetter(list, "x", "px") as (x: number) => void;
  let start = 0;
  let span = 0;
  // ScrollTrigger rounds to whole pixels, which makes the strip tick as it slows down, so read Lenis's exact position.
  // Lenis skips some instant jumps, so fall back to the real position when the two disagree.
  let last = NaN;
  const place = () => {
    const exact = lenis?.animatedScroll ?? scrollY;
    const x = -gsap.utils.clamp(0, span, (Math.abs(exact - scrollY) < 2 ? exact : scrollY) - start);
    if (x !== last) setX((last = x));
  };
  ScrollTrigger.create({
    trigger: section,
    pin,
    start: "top top",
    end: () => `+=${distance()}`,
    onRefresh: (self) => {
      start = self.start;
      span = self.end - self.start;
      place();
    },
  });
  gsap.ticker.add(place);

  // Load and decode the cards while the strip is still two screens away, so none decode mid-scroll.
  ScrollTrigger.create({
    trigger: section,
    start: "top 300%",
    once: true,
    onEnter: () =>
      $$<HTMLImageElement>("img", list).forEach((img) => {
        img.loading = "eager";
        img.decode().catch(() => {});
      }),
  });

  // Keyboard users tab through cards that sit off-screen while pinned, so scroll the page to each one.
  list.addEventListener(
    "focusin",
    (e) => {
      const card = (e.target as HTMLElement).closest("li");
      if (!card) return;
      jumpTo(start + gsap.utils.clamp(0, span, card.offsetLeft - innerWidth * 0.2));
    },
    { signal },
  );

  return () => {
    gsap.ticker.remove(place);
    if (hint && oldHint) hint.textContent = oldHint;
  };
}

function timeline() {
  const fill = $("[data-timeline-fill]");
  if (!fill) return;
  gsap.fromTo(
    fill,
    { scaleY: 0 },
    { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-timeline]", start: "top 70%", end: "bottom 70%", scrub: true } },
  );
}

function magnetic(signal: AbortSignal) {
  $$(".magnetic").forEach((el) => {
    el.classList.add("is-magnetic");
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    el.addEventListener(
      "pointermove",
      (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.25);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      },
      { signal },
    );
    el.addEventListener(
      "pointerleave",
      () => gsap.to(el, { x: 0, y: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" }),
      { signal },
    );
    el.addEventListener("pointerdown", () => gsap.to(el, { scale: 0.96, duration: 0.15 }), { signal });
    el.addEventListener("pointerup", () => gsap.to(el, { scale: 1, duration: 0.4, ease: "back.out(2)" }), { signal });
  });
  return () => $$(".magnetic").forEach((el) => el.classList.remove("is-magnetic"));
}

function setup() {
  ctrl = new AbortController();
  const { signal } = ctrl;
  mm = gsap.matchMedia();
  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 1024px)",
      fine: "(hover: hover) and (pointer: fine)",
    },
    (ctx) => {
      const { motion, desktop, fine } = ctx.conditions as Record<string, boolean>;
      if (!motion) return;
      const undo: (() => void)[] = [smoothScroll(signal)];
      reveals();
      // Split the headline only after Poppins loads, or the letters reflow mid-animation.
      document.fonts.ready.then(() => {
        if (!signal.aborted) ctx.add(() => heroTitle());
      });
      heroEntered().then(() => {
        if (!signal.aborted) ctx.add(() => heroParallax(fine, signal));
      });
      parallaxShapes();
      featureRows();
      timeline();
      if (desktop) {
        const t = track(signal);
        if (t) undo.push(t);
      }
      if (fine) undo.push(magnetic(signal));
      return () => undo.forEach((f) => f());
    },
  );
  window.__motionReady = true;
  addEventListener("load", () => ScrollTrigger.refresh(), { once: true, signal });

  // The pin spacer adds height after the browser has already jumped to the hash, so jump again.
  const target = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (target)
    requestAnimationFrame(() => jumpTo(target.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(target).scrollMarginTop || "0")));
}

function teardown() {
  ctrl?.abort();
  mm?.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

export function initMotion() {
  // Already running from another version of this bundle; two would fight over the same pinned section.
  if (window.__motionReady) return;
  document.addEventListener("astro:page-load", setup);
  document.addEventListener("astro:before-swap", teardown);
}
