"use client";

import { motion } from "framer-motion";
import { HeroBackground } from "./HeroBackground";
import { personalInfo } from "@/lib/data";
import { useMagnetic, useScrollReveal, useStaggerReveal } from "@/hooks/useMotion";

export function Hero() {
  const magneticBtnRef = useMagnetic<HTMLButtonElement>(0.15);
  const titleRef = useScrollReveal<HTMLDivElement>({ y: 40, duration: 1.2 });
  const taglineRef = useScrollReveal<HTMLParagraphElement>({ y: 30, duration: 1, delay: 0.2 });
  const techRef = useScrollReveal<HTMLDivElement>({ y: 20, duration: 0.8, delay: 0.4 });
  const ctaRef = useStaggerReveal<HTMLDivElement>(".hero-cta", { stagger: 0.1 });

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroBackground />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start min-h-[90vh]">
          <div className="relative lg:col-span-1 hidden lg:block min-h-[600px] md:min-h-[700px] lg:min-h-[800px]">
            <HeroBackground />
            <div className="absolute bottom-6 left-6 right-6 text-white/30 text-xs font-mono text-center pointer-events-none">
              kali@kali:~$ whoami && pwd && ls -la projects/
            </div>
          </div>

          <div className="relative lg:col-span-1 flex flex-col justify-center min-h-[600px]">
            <div className="text-center lg:text-left relative z-20 max-w-xl mx-auto lg:mx-0">
              <motion.div
                ref={titleRef as React.RefObject<HTMLDivElement>}
                className="mb-6 inline-block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <span className="inline-block px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 backdrop-blur-sm text-xs font-mono tracking-wider text-green-400">
                  AI/ML Developer & Full-Stack Engineer
                </span>
              </motion.div>

              <motion.h1
                ref={titleRef as React.RefObject<HTMLHeadingElement>}
                className="mb-6 text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                Ayush Trivedi
              </motion.h1>

              <motion.p
                ref={taglineRef as React.RefObject<HTMLParagraphElement>}
                className="mb-8 text-lg md:text-xl text-white/70 font-light leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {personalInfo.tagline}
              </motion.p>

              <motion.div
                ref={techRef as React.RefObject<HTMLDivElement>}
                className="mb-10 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-white/60 text-sm font-mono"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <span className="px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30">Python</span>
                <span className="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30">FastAPI</span>
                <span className="px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30">OpenCV</span>
                <span className="px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30">React/Next.js</span>
                <span className="px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30">TypeScript</span>
                <span className="px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30">ML/DL</span>
              </motion.div>

              <motion.div
                ref={ctaRef as React.RefObject<HTMLDivElement>}
                className="flex flex-col sm:flex-row items-center sm:items-center justify-center lg:justify-start gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <motion.button
                  ref={magneticBtnRef as React.RefObject<HTMLButtonElement>}
                  className="hero-cta group flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-white/90 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.open("https://github.com/Godbankai", "_blank")}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </motion.button>
                <motion.button
                  className="hero-cta group flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-white/90 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.open("https://linkedin.com/in/ayush-trivedi", "_blank")}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </motion.button>
                <motion.a
                  href="/resume.pdf"
                  download
                  className="hero-cta group flex items-center gap-2 px-6 py-3 rounded-full bg-green-500/20 border border-green-500/50 text-green-400 hover:bg-green-500/30 transition-all duration-300 text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Resume
                </motion.a>
              </motion.div>

              <motion.div
                className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-white/50 text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{personalInfo.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>{personalInfo.location}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}