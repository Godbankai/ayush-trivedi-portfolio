"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { useStaggerReveal } from "@/hooks/useMotion";
import { sounds } from "@/lib/sounds";
import { Mail, Phone, MapPin, Send, Check, Copy, FileText } from "lucide-react";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const cardRef = useStaggerReveal(".contact-card", { stagger: 0.1 });
  const socialRef = useStaggerReveal(".social-link", { stagger: 0.08, triggerMargin: "top 90%" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    sounds.playSuccess();
    setSubmitted(true);
    // In demo / portfolio mode: opens mail client with prefilled details
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.name} (${formData.email})`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    sounds.playClick(600);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <footer id="contact" className="relative py-24 md:py-32 px-6 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/[0.02] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono tracking-wider text-emerald-400 mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
            Let&apos;s build something <span className="text-emerald-400">intelligent</span> together
          </h2>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto">
            Available for full-time roles, AI/ML engineering collaborations, and research problems to solve.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          ref={cardRef as React.RefObject<HTMLDivElement>}
        >
          {/* Email Card with 1-click copy */}
          <div className="contact-card group relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 transition-all duration-300 backdrop-blur-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(personalInfo.email, "email")}
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-emerald-400 hover:border-emerald-500/40 text-xs font-mono flex items-center gap-1.5 transition-all"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div>
              <p className="text-xs font-mono text-white/40 uppercase mb-1">Direct Email</p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-white font-medium hover:text-emerald-400 transition-colors text-sm md:text-base break-all"
              >
                {personalInfo.email}
              </a>
            </div>
          </div>

          {/* Phone Card with 1-click copy */}
          <div className="contact-card group relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-500/40 transition-all duration-300 backdrop-blur-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/40 text-sky-400 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(personalInfo.phone, "phone")}
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-sky-400 hover:border-sky-500/40 text-xs font-mono flex items-center gap-1.5 transition-all"
                title="Copy Phone"
              >
                {copiedPhone ? <Check className="w-3.5 h-3.5 text-sky-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPhone ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div>
              <p className="text-xs font-mono text-white/40 uppercase mb-1">Mobile / WhatsApp</p>
              <a
                href={`tel:${personalInfo.phone}`}
                className="text-white font-medium hover:text-sky-400 transition-colors text-sm md:text-base"
              >
                +91 {personalInfo.phone}
              </a>
            </div>
          </div>

          {/* Location / Status Card */}
          <div className="contact-card group relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all duration-300 backdrop-blur-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-400 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active
              </span>
            </div>
            <div>
              <p className="text-xs font-mono text-white/40 uppercase mb-1">Location &amp; Zone</p>
              <p className="text-white font-medium text-sm md:text-base">
                India (IST / GMT+5:30)
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Send Message Form */}
        <motion.div
          className="max-w-2xl mx-auto mb-16 p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <span>Send Direct Message</span>
          </h3>
          <p className="text-white/50 text-xs md:text-sm mb-6 font-mono">
            Sends an inquiry directly to Ayush&apos;s verified inbox
          </p>

          {submitted ? (
            <div className="p-6 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-5 h-5" />
              </div>
              <p className="text-white font-semibold">Message Dispatched!</p>
              <p className="text-white/60 text-xs font-mono">
                Opening mail client to confirm transmission. Thank you for reaching out!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-white/60 mb-1.5">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Hunter"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-white/60 mb-1.5">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors font-mono"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-mono text-white/60">Message / Project Details</label>
                  <span className="text-[10px] font-mono text-white/40">{formData.message.length} chars</span>
                </div>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project, problem statement, or opportunity..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors font-mono resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-600 hover:from-emerald-400 hover:to-sky-500 text-black font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Transmit Message</span>
              </button>
            </form>
          )}
        </motion.div>

        {/* Social Links Row */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
          ref={socialRef as React.RefObject<HTMLDivElement>}
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sounds.playClick(500)}
            className="social-link flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white/80 hover:text-white hover:border-emerald-500/40 hover:bg-emerald-500/10 text-xs font-mono transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub (@Godbankai)</span>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sounds.playClick(500)}
            className="social-link flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white/80 hover:text-white hover:border-sky-500/40 hover:bg-sky-500/10 text-xs font-mono transition-all"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn (Ayush Trivedi)</span>
          </a>

          <a
            href={personalInfo.resumeUrl}
            download
            onClick={() => sounds.playClick(600)}
            className="social-link flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/25 text-xs font-mono transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>Download Resume PDF</span>
          </a>
        </div>

        {/* Footer Bottomline */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <p>&copy; {new Date().getFullYear()} Ayush Trivedi · Built with Next.js, Three.js, GSAP &amp; Framer Motion.</p>
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              sounds.playClick(650);
              const lenisInstance = (window as unknown as { lenis?: { scrollTo: (target: number | string | HTMLElement, options?: Record<string, unknown>) => void } }).lenis;
              if (lenisInstance) {
                lenisInstance.scrollTo(0, { duration: 1.2 });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="hover:text-emerald-400 transition-colors"
          >
            ▲ Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Contact;