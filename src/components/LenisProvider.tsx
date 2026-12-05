"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const isInitialized = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Prevent scroll restoration behavior
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const initialHash = window.location.hash;
    if (!initialHash) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    // Expose instance so modals can pause smooth scroll
    (window as unknown as Record<string, unknown>).lenis = lenis;

    if (!initialHash) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      setTimeout(() => {
        try {
          const targetEl = document.querySelector(initialHash);
          if (targetEl) {
            lenis.scrollTo(targetEl as HTMLElement, { offset: -20, duration: 1 });
          }
        } catch {}
      }, 150);
    }

    // Synchronize Lenis scroll with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis via GSAP's ticker for zero lag between animations and scroll
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Allow other components to pause/resume Lenis via custom events
    const onStop = () => lenis.stop();
    const onStart = () => lenis.start();
    window.addEventListener("lenis:stop", onStop);
    window.addEventListener("lenis:start", onStart);

    isInitialized.current = true;

    return () => {
      gsap.ticker.remove(updateTicker);
      window.removeEventListener("lenis:stop", onStop);
      window.removeEventListener("lenis:start", onStart);
      delete (window as unknown as Record<string, unknown>).lenis;
      lenis.destroy();
      isInitialized.current = false;
    };
  }, []);

  return <>{children}</>;
}