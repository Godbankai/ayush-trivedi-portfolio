"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { projects } from "@/lib/data";
import { X, ExternalLink, ChevronLeft, ChevronRight, Sparkles, Terminal as TerminalIcon, ShieldCheck, Link2, Check } from "lucide-react";
import { sounds } from "@/lib/sounds";

function renderInlineMarkdown(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index} className="font-semibold text-white">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

function Description({ text }: { text: string }) {
  const lines = text.split("\n").map((line) => line.trim());
  const blocks: ReactNode[] = [];

  for (let index = 0; index < lines.length; ) {
    const line = lines[index];
    if (!line) {
      index += 1;
      continue;
    }
    const heading = line.match(/^\*\*(.+?)\*\*:?\s*$/);
    if (heading) {
      blocks.push(
        <h4
          key={`heading-${index}`}
          className="pt-4 pb-1 text-xs font-mono font-semibold uppercase tracking-[.2em] text-emerald-400 flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,.8)]" />
          <span>{heading[1].replace(/:$/, "")}</span>
        </h4>
      );
      index += 1;
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && lines[index].startsWith("- ")) {
        items.push(lines[index++].slice(2));
      }
      blocks.push(
        <ul key={`list-${index}`} className="space-y-2 my-2 ml-1">
          {items.map((item, itemIndex) => (
            <li key={itemIndex} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.6)]" />
              <span>{renderInlineMarkdown(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }
    const paragraph: string[] = [];
    while (
      index < lines.length &&
      lines[index] &&
      !lines[index].startsWith("- ") &&
      !/^\*\*.+\*\*:?\s*$/.test(lines[index])
    ) {
      paragraph.push(lines[index++]);
    }
    blocks.push(
      <p key={`paragraph-${index}`} className="text-sm leading-relaxed text-slate-400">
        {renderInlineMarkdown(paragraph.join(" "))}
      </p>
    );
  }

  return <div className="space-y-2">{blocks}</div>;
}

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string | null;
  onSelectProject?: (id: string) => void;
}

export function ProjectModal({ isOpen, onClose, projectId, onSelectProject }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [copiedLink, setCopiedLink] = useState(false);

  const copyProjectLink = () => {
    if (typeof window !== "undefined" && activeProject) {
      const url = `${window.location.origin}/#project-${activeProject.id}`;
      navigator.clipboard.writeText(url);
      sounds.playSuccess();
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Keep the last project during the exit animation after the dialog closes.
  const [activeProject, setActiveProject] = useState(() => projects.find((p) => p.id === projectId) ?? null);
  const selectedProject = projects.find((project) => project.id === projectId) ?? null;
  if (selectedProject && selectedProject.id !== activeProject?.id) {
    setActiveProject(selectedProject);
  }

  useEffect(() => {
    const scrollArea = modalRef.current?.querySelector<HTMLElement>("[data-project-modal-scroll]");
    if (scrollArea) scrollArea.scrollTop = 0;
  }, [projectId]);

  // Filter only showcase projects for smooth carousel browsing
  const navigableProjects = useMemo(() => projects.filter((p) => !p.isExperience), []);
  const currentIndex = activeProject ? navigableProjects.findIndex((p) => p.id === activeProject.id) : -1;
  const prevProject = currentIndex > 0 ? navigableProjects[currentIndex - 1] : null;
  const nextProject = currentIndex !== -1 && currentIndex < navigableProjects.length - 1 ? navigableProjects[currentIndex + 1] : null;

  // Stop/start Lenis smooth scroll so modal can scroll natively
  useEffect(() => {
    if (isOpen) {
      window.dispatchEvent(new Event("lenis:stop"));
    } else {
      window.dispatchEvent(new Event("lenis:start"));
    }
    return () => {
      if (isOpen) window.dispatchEvent(new Event("lenis:start"));
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    previousActiveElement.current = document.activeElement as HTMLElement;
    const originalBodyOverflow = document.body.style.overflow;
    const originalBodyPaddingRight = document.body.style.paddingRight;
    const originalDocumentOverflow = document.documentElement.style.overflow;
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    const timer = window.setTimeout(() => modalRef.current?.focus(), 50);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalBodyPaddingRight;
      document.documentElement.style.overflow = originalDocumentOverflow;
      previousActiveElement.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        sounds.playClick(400);
        onClose();
      } else if (e.key === "ArrowLeft" && prevProject && onSelectProject) {
        e.preventDefault();
        sounds.playClick(600);
        setSlideDirection(-1);
        onSelectProject(prevProject.id);
      } else if (e.key === "ArrowRight" && nextProject && onSelectProject) {
        e.preventDefault();
        sounds.playClick(600);
        setSlideDirection(1);
        onSelectProject(nextProject.id);
      } else if (e.key === "Tab") {
        const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, prevProject, nextProject, onSelectProject]);

  // Project accent colors
  const accentColor = useMemo(() => {
    const colors = ["#22c55e", "#38bdf8", "#a855f7", "#f59e0b", "#ef4444", "#06b6d4"];
    const idx = activeProject ? navigableProjects.findIndex(p => p.id === activeProject.id) : 0;
    return colors[idx % colors.length];
  }, [activeProject, navigableProjects]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && activeProject && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4 md:p-6 backdrop-blur-xl"
          onClick={() => {
            sounds.playClick(450);
            onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl h-[92vh] sm:h-[88vh] md:max-h-[85vh] overflow-hidden rounded-t-[28px] sm:rounded-[28px] border border-white/[0.1] bg-[#07090f] shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_40px_120px_rgba(0,0,0,0.9)] flex flex-col"
            onClick={(e) => e.stopPropagation()}
            tabIndex={-1}
          >
            {/* Decorative top accent line */}
            <div
              className="absolute top-0 inset-x-0 h-[2px] z-20 rounded-t-[28px]"
              style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
            />

            {/* Ambient glow */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-30"
              style={{ background: `radial-gradient(ellipse at top, ${accentColor}26, transparent 65%)` }}
            />

            {/* ── STICKY HEADER ── */}
            <div className="shrink-0 flex items-center justify-between border-b border-white/[0.07] bg-[#07090f]/95 px-5 py-3.5 sm:px-7 backdrop-blur-xl z-30">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-white/50 text-xs font-mono shrink-0">
                  <TerminalIcon className="w-3.5 h-3.5" style={{ color: accentColor }} />
                  <span>{currentIndex >= 0 ? `${currentIndex + 1} / ${navigableProjects.length}` : "—"}</span>
                </span>
                {activeProject.featured && (
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-medium shrink-0">
                    <Sparkles className="w-3 h-3" />
                    Featured
                  </span>
                )}
                <span className="hidden md:block text-white/30 text-xs font-mono truncate">— {activeProject.title}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline-block text-[11px] font-mono text-white/30">
                  ← → navigate · ESC close
                </span>
                <button
                  type="button"
                  onClick={copyProjectLink}
                  className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center gap-1.5 text-xs font-mono text-white/60 hover:text-white hover:bg-white/15 transition-all cursor-pointer"
                  title="Copy Direct Link to Project"
                  aria-label="Copy Direct Link to Project"
                >
                  {copiedLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Link2 className="w-3 h-3" />}
                  <span className="hidden md:inline">{copiedLink ? "Copied" : "Share"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick(450);
                    onClose();
                  }}
                  className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/15 transition-all cursor-pointer"
                  aria-label="Close dialog"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* ── SCROLLABLE BODY ── */}
            <div
              className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain touch-pan-y custom-scrollbar"
              data-lenis-prevent
              data-project-modal-scroll
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: slideDirection * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -slideDirection * 28 }}
                  transition={{ duration: 0.22, ease: "easeInOut" }}
                  className="p-5 sm:p-7 md:p-8"
                >
                  {/* ── TITLE AREA ── */}
                  <div className="mb-6 pb-6 border-b border-white/[0.07]">
                    {/* Period badge */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono border"
                        style={{ color: accentColor, borderColor: `${accentColor}40`, background: `${accentColor}12` }}
                      >
                        {activeProject.period}
                      </span>
                      {activeProject.isPrivate && (
                        <span className="px-2.5 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/40 text-orange-400 text-xs font-mono">
                          Private / Enterprise
                        </span>
                      )}
                    </div>

                    <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4 leading-tight">
                      {activeProject.title}
                    </h2>

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-2.5">
                      {activeProject.github && (
                        <a
                          href={activeProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sounds.playClick(500)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] border border-white/[0.1] text-white/80 hover:text-white hover:bg-white/[0.12] hover:border-white/25 transition-all text-sm font-mono"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                          </svg>
                          View Code
                        </a>
                      )}
                      {activeProject.liveDemo && (
                        <a
                          href={activeProject.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sounds.playClick(600)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl border transition-all text-sm font-mono"
                          style={{
                            color: accentColor,
                            borderColor: `${accentColor}60`,
                            background: `${accentColor}18`,
                          }}
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  {/* ── METRICS ── */}
                  {activeProject.metrics && Object.keys(activeProject.metrics).length > 0 && (
                    <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {Object.entries(activeProject.metrics).map(([key, value]) => (
                        <div
                          key={key}
                          className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-center group hover:border-white/[0.15] transition-colors relative overflow-hidden"
                        >
                          <div
                            className="text-2xl font-extrabold font-mono tracking-tight mb-1"
                            style={{ color: accentColor }}
                          >
                            {value}
                          </div>
                          <div className="text-white/40 text-[11px] font-mono uppercase tracking-wider">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* ── DESCRIPTION ── */}
                  <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <Description text={activeProject.fullDescription} />
                  </div>

                  {/* ── TECH STACK ── */}
                  <div className="mb-6">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5" style={{ color: accentColor }} />
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/70 text-xs font-mono hover:border-white/[0.18] hover:text-white/90 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ── PREV / NEXT NAVIGATION ── */}
                  <div className="flex items-center justify-between pt-5 border-t border-white/[0.07] mt-2">
                    {prevProject && onSelectProject ? (
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playClick(550);
                          setSlideDirection(-1);
                          onSelectProject(prevProject.id);
                        }}
                        className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/70 hover:text-white hover:bg-white/[0.08] transition-all text-xs font-mono cursor-pointer max-w-[45%]"
                      >
                        <ChevronLeft className="w-4 h-4 shrink-0 group-hover:-translate-x-0.5 transition-transform" />
                        <span className="truncate">{prevProject.title}</span>
                      </button>
                    ) : <div />}

                    {nextProject && onSelectProject ? (
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playClick(550);
                          setSlideDirection(1);
                          onSelectProject(nextProject.id);
                        }}
                        className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white/70 hover:text-white hover:bg-white/[0.08] transition-all text-xs font-mono cursor-pointer max-w-[45%]"
                      >
                        <span className="truncate">{nextProject.title}</span>
                        <ChevronRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    ) : <div />}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default ProjectModal;
