"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { sounds } from "@/lib/sounds";
import styles from "./Sidebar.module.css";

const navLinks = [
  { id: "hero",     label: "Home",     icon: "⌂" },
  { id: "about",    label: "About",    icon: "◈" },
  { id: "skills",   label: "Skills",   icon: "⚡" },
  { id: "projects", label: "Projects", icon: "◉" },
  { id: "timeline", label: "Timeline", icon: "◎" },
  { id: "terminal", label: "Terminal", icon: "⌨" },
  { id: "contact",  label: "Contact",  icon: "✦" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: personalInfo.github,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: personalInfo.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: `mailto:${personalInfo.email}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];


export function Sidebar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [hovered, setHovered] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState(false);
  const [time, setTime] = useState("");
  const orbRef = useRef<NodeJS.Timeout | null>(null);

  // Live clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    orbRef.current = setInterval(tick, 1000);
    return () => { if (orbRef.current) clearInterval(orbRef.current); };
  }, []);

  // Track active section reliably even on tall sections
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sectionPositions = navLinks
        .map(({ id }) => {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            return { id, top: rect.top + scrollY };
          }
          return null;
        })
        .filter((item): item is { id: string; top: number } => item !== null);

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

  const scrollTo = (id: string) => {
    sounds.playClick(500);
    const el = document.getElementById(id);
    if (!el) return;
    const lenisInstance = (window as unknown as { lenis?: { scrollTo: (target: HTMLElement | string, options?: Record<string, unknown>) => void } }).lenis;
    if (lenisInstance) {
      lenisInstance.scrollTo(el, { offset: 0, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.aside
      className={styles.sidebar}
      initial={{ x: -280, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ambient orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      {/* ── Profile ── */}
      <div className={styles.profile}>
        <div className={styles.avatarWrapper}>
          {!avatarError ? (
            <Image
              src="/avatar.jpg"
              alt="Ayush Trivedi"
              width={92}
              height={92}
              className={styles.avatarImage}
              onError={() => setAvatarError(true)}
              priority
            />
          ) : (
            <span className={styles.avatarInitials}>AT</span>
          )}
        </div>

        <motion.h2
          className={styles.name}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          AYUSH TRIVEDI
        </motion.h2>
        <motion.p
          className={styles.role}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          AI/ML Engineer · Full‑Stack Dev
        </motion.p>

        {/* Live clock badge */}
        <motion.div
          className={styles.clockBadge}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <span className={styles.clockDot} />
          <span className={styles.clockText}>{time}</span>
        </motion.div>
      </div>

      {/* ── Divider ── */}
      <div className={styles.divider} />

      {/* ── Navigation ── */}
      <nav className={styles.nav} aria-label="Portfolio sections">
        <ul>
          {navLinks.map(({ id, label, icon }, i) => {
            const isActive = activeSection === id;
            return (
              <motion.li
                key={id}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i + 0.5 }}
              >
                <button
                  onClick={() => scrollTo(id)}
                  onMouseEnter={() => setHovered(id)}
                  onMouseLeave={() => setHovered(null)}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className={styles.navIcon}>{icon}</span>
                  <span className={styles.navLabel}>{label}</span>

                  <AnimatePresence>
                    {(isActive || hovered === id) && (
                      <motion.span
                        className={styles.navPill}
                        layoutId="nav-pill"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        exit={{ opacity: 0, scaleX: 0 }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                  </AnimatePresence>

                  {isActive && (
                    <motion.span
                      className={styles.activeDot}
                      layoutId="active-dot"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  )}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      {/* ── Divider ── */}
      <div className={styles.divider} />

      {/* ── Stats strip ── */}
      <motion.div
        className={styles.stats}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <div className={styles.stat}>
          <span className={styles.statNum}>15+</span>
          <span className={styles.statLabel}>Projects</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>3+</span>
          <span className={styles.statLabel}>Years</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>98%</span>
          <span className={styles.statLabel}>Accuracy</span>
        </div>
      </motion.div>

      {/* ── Social links ── */}
      <motion.div
        className={styles.socials}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
      >
        {socialLinks.map(({ label, href, icon }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={styles.socialIcon}
            whileHover={{ scale: 1.2, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            {icon}
          </motion.a>
        ))}
      </motion.div>

      {/* ── Footer brand ── */}
      <motion.p
        className={styles.footerBrand}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        © 2026 · Ayush Trivedi
      </motion.p>
    </motion.aside>
  );
}
