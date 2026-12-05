"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { useReducedMotion };

export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<T>(null);
  
  useEffect(() => {
    if (prefersReduced || !ref.current) return;
    const el = ref.current;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * strength, y: y * strength, duration: 0.4, ease: "power3.out" });
    };
    const handleLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => { el.removeEventListener("mousemove", handleMove); el.removeEventListener("mouseleave", handleLeave); };
  }, [prefersReduced, strength]);
  
  return ref;
}

interface ScrollRevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  once?: boolean;
  triggerMargin?: string;
}

export function useScrollReveal<T extends HTMLElement>(options: ScrollRevealOptions = {}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<T>(null);
  const { y = 50, duration = 1, delay = 0, ease = "power3.out", once = true, triggerMargin = "top 85%" } = options;

  useEffect(() => {
    if (prefersReduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current!, { opacity: 0, y }, { opacity: 1, y: 0, duration, delay, ease, scrollTrigger: { trigger: ref.current, start: triggerMargin, toggleActions: once ? "play none none none" : "play none none reverse" } });
    });
    return () => ctx.revert();
  }, [prefersReduced, y, duration, delay, ease, once, triggerMargin]);
  return ref;
}

interface StaggerRevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  triggerMargin?: string;
}

export function useStaggerReveal<T extends HTMLElement>(itemSelector: string, options: StaggerRevealOptions = {}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<T>(null);
  const { y = 40, duration = 0.8, stagger = 0.1, ease = "power3.out", triggerMargin = "top 85%" } = options;

  useEffect(() => {
    if (prefersReduced || !containerRef.current) return;
    const container = containerRef.current;
    const ctx = gsap.context(() => {
      const elements = container.querySelectorAll(itemSelector);
      if (!elements || elements.length === 0) return;
      Array.from(elements).forEach((el, i) => {
        gsap.fromTo(el, 
          { opacity: 0, y }, 
          { opacity: 1, y: 0, duration, ease, delay: stagger * i, scrollTrigger: { trigger: container, start: triggerMargin, toggleActions: "play none none reverse" } }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, [prefersReduced, y, duration, stagger, ease, triggerMargin, itemSelector]);
  return containerRef;
}

export function useParallax<T extends HTMLElement>(speed = 0.5) {
  const ref = useRef<T>(null);
  const prefersReduced = useReducedMotion();
  useEffect(() => {
    if (prefersReduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current!, { yPercent: -50 * speed, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => ctx.revert();
  }, [prefersReduced, speed]);
  return ref;
}