"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import { sounds } from "@/lib/sounds";
import { Volume2, VolumeX, FileText } from "lucide-react";

interface Section { id: string; label: string; }
const sections: Section[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "timeline", label: "Timeline" },
  { id: "terminal", label: "CLI" },
  { id: "contact", label: "Contact" },
];

interface SectionPosition { id: string; top: number; }

export function Navigation() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    setSoundEnabled(sounds.enabled);
  }, []);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => setScrollProgress(self.progress),
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);

      const sectionPositions: SectionPosition[] = sections
        .map((section) => {
          const element = document.getElementById(section.id);
          if (element) {
            const rect = element.getBoundingClientRect();
            return { id: section.id, top: rect.top + scrollY };
          }
          return null;
        })
        .filter((item): item is SectionPosition => item !== null);

      for (let i = sectionPositions.length - 1; i >= 0; i--) {
        if (scrollY >= sectionPositions[i].top - 200) {
          setActiveSection(sectionPositions[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    sounds.playClick(600);
    const element = document.getElementById(id);
    if (!element) return;
    const lenisInstance = (window as unknown as { lenis?: { scrollTo: (target: HTMLElement | string, options?: Record<string, unknown>) => void } }).lenis;
    if (lenisInstance) {
      lenisInstance.scrollTo(element, { offset: 0, duration: 1.2 });
    } else {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleToggleSound = () => {
    const state = sounds.toggle();
    setSoundEnabled(state);
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-green-500 via-cyan-500 to-blue-500 origin-left z-[60]"
        style={{ transformOrigin: "left center" }}
        animate={{ scaleX: scrollProgress }}
        transition={{ duration: 0.1, ease: "linear" }}
        aria-hidden="true"
      />
      
      <nav
        className={`fixed top-0 left-[280px] right-0 z-50 transition-all duration-300 max-[900px]:left-0 ${
          scrolled ? "bg-[#050a12]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/50" : "bg-slate-950/50 backdrop-blur-xl border-b border-white/[.06]"
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <motion.a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollToSection("hero"); }}
              className="text-lg font-bold text-white hover:text-green-400 transition-colors flex items-center gap-2 group font-mono"
              aria-label="Ayush Trivedi - Home"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#22c55e]" />
              <span>AYUSH TRIVEDI</span>
            </motion.a>

            <div className="hidden lg:flex items-center gap-2 xl:gap-4">
              {sections.map((section) => (
                <NavLink
                  key={section.id}
                  section={section}
                  activeSection={activeSection}
                  onClick={() => scrollToSection(section.id)}
                />
              ))}

              <div className="w-[1px] h-5 bg-white/15 mx-1" />

              <button
                type="button"
                onClick={handleToggleSound}
                className={`p-2 rounded-lg border transition-all ${
                  soundEnabled
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-[0_0_10px_rgba(34,197,94,0.3)]"
                    : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                }`}
                title={soundEnabled ? "Mute SFX" : "Enable Cyber SFX"}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => sounds.playClick(700)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>CV</span>
              </a>
            </div>

            <div className="lg:hidden flex items-center gap-3">
              <button
                type="button"
                onClick={handleToggleSound}
                className={`p-2 rounded-lg border text-xs ${
                  soundEnabled
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                    : "bg-white/5 border-white/10 text-white/50"
                }`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <MobileMenuButton sections={sections} scrollToSection={scrollToSection} activeSection={activeSection} />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

interface NavLinkProps {
  section: Section;
  activeSection: string;
  onClick: () => void;
}

function NavLink({ section, activeSection, onClick }: NavLinkProps) {
  const isActive = activeSection === section.id;
  const ref = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    if (isActive && ref.current) {
      gsap.fromTo(ref.current, { scale: 0.95 }, { scale: 1, duration: 0.3, ease: "back.out(2)" });
    }
  }, [isActive]);

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 ${
        isActive ? "text-green-400" : "text-white/70 hover:text-white"
      }`}
      aria-current={isActive ? "page" : undefined}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {section.label}
      <AnimatePresence mode="wait">
        {isActive && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100%", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-green-400 to-blue-400 rounded-full"
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}

interface MobileMenuButtonProps {
  sections: Section[];
  scrollToSection: (id: string) => void;
  activeSection: string;
}

function MobileMenuButton({ sections, scrollToSection, activeSection }: MobileMenuButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/90 hover:bg-white/10 transition-colors"
        aria-expanded={isOpen}
        aria-label="Toggle menu"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute right-0 top-full mt-2 w-56 bg-black/95 backdrop-blur-md border border-white/10 rounded-xl py-2 shadow-xl"
            role="menu"
          >
            {sections.map((section) => (
              <motion.button
                key={section.id}
                onClick={() => { scrollToSection(section.id); setIsOpen(false); }}
                className={`w-full px-4 py-3 text-left text-sm font-medium transition-colors ${
                  activeSection === section.id ? "text-green-400 bg-white/5" : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
                role="menuitem"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {section.label}
              </motion.button>
            ))}

            <div className="pt-2 mt-1 border-t border-white/10 px-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => { sounds.playClick(700); setIsOpen(false); }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-medium hover:bg-emerald-500/25 transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume PDF (CV)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
