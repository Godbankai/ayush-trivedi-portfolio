"use client";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/lib/data";
import { GraduationCap, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Timeline() {

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const line = document.querySelector<HTMLElement>(".timeline-line");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#timeline",
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" className="relative py-24 md:py-32 lg:py-40 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 400 400%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-[0.02] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-mono tracking-wider text-white/70 mb-4">
            Journey
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            My Timeline
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Education, certifications, and milestones that shaped my engineering path
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical progress line */}
          <div className="timeline-line absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500/70 via-blue-500/40 to-transparent transform -translate-x-1/2 origin-top" />

          <div className="space-y-8 md:space-y-12">
            {timeline.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }: { item: (typeof timeline)[0]; index: number }) {
  const isEducation = item.type === "education";
  const isEven = index % 2 === 0;

  return (
    <motion.div
      className="relative flex items-start"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      {/* Central timeline marker dot */}
      <div
        className="absolute left-4 md:left-1/2 top-5 w-3.5 h-3.5 rounded-full transform -translate-x-1/2 z-10 border-2 border-slate-950 shadow-[0_0_10px_rgba(34,197,94,0.6)]"
        style={{ backgroundColor: isEducation ? "#22c55e" : "#38bdf8" }}
      />

      <div
        className={`w-full md:w-1/2 pl-12 pr-2 py-2 md:py-4 ${
          isEven ? "md:pr-12 md:pl-0 md:text-right" : "md:pl-12 md:pr-0 md:ml-auto md:text-left"
        }`}
      >
        <motion.div
          className={`timeline-card relative bg-white/[0.03] border border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-md hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300 group ${
            isEven ? "md:ml-auto" : ""
          }`}
          whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
        >
          {/* Subtle gradient accent */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

          <div className="relative">
            <div className={`flex flex-wrap items-center gap-2 mb-3 ${isEven ? "md:justify-end" : "justify-start"}`}>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium ${
                  isEducation
                    ? "bg-emerald-500/15 border border-emerald-500/40 text-emerald-400"
                    : "bg-sky-500/15 border border-sky-500/40 text-sky-400"
                }`}
              >
                {isEducation ? <GraduationCap className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5" />}
                <span>{isEducation ? "Degree" : "Certification"}</span>
              </span>
              <span className="text-white/50 text-xs font-mono">{item.period}</span>
            </div>

            <h3 className="text-lg md:text-xl font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">
              {item.title}
            </h3>
            <p className="text-white/80 font-medium text-sm mb-2">{item.institution}</p>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed">{item.details}</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Timeline;