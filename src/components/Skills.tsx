"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { sounds } from "@/lib/sounds";
import { Search, Code2, Brain, Layers, Wrench, Database, Sparkles } from "lucide-react";

interface SkillItem {
  name: string;
  level?: number;
  category?: string;
}

const skillCategories = [
  { key: "all", title: "All Technologies", color: "green", icon: "all" },
  { key: "aiMl", title: "AI / Machine Learning", items: skills.aiMl, color: "blue", icon: "brain" },
  { key: "languages", title: "Languages", items: skills.languages, color: "green", icon: "code" },
  { key: "frameworks", title: "Frameworks & Web", items: skills.frameworks, color: "cyan", icon: "layers" },
  { key: "tools", title: "Tools & DevOps", items: skills.tools, color: "purple", icon: "tool" },
  { key: "databases", title: "Databases", items: skills.databases, color: "orange", icon: "database" },
];

const colorStyles = {
  green: "bg-emerald-500/15 border-emerald-500/40 text-emerald-400 hover:border-emerald-400",
  blue: "bg-sky-500/15 border-sky-500/40 text-sky-400 hover:border-sky-400",
  cyan: "bg-cyan-500/15 border-cyan-500/40 text-cyan-400 hover:border-cyan-400",
  purple: "bg-purple-500/15 border-purple-500/40 text-purple-400 hover:border-purple-400",
  orange: "bg-orange-500/15 border-orange-500/40 text-orange-400 hover:border-orange-400",
};

const categoryIcons: Record<string, React.ReactNode> = {
  all: <Sparkles className="w-4 h-4" />,
  code: <Code2 className="w-4 h-4" />,
  brain: <Brain className="w-4 h-4" />,
  layers: <Layers className="w-4 h-4" />,
  tool: <Wrench className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
};

export function Skills() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter skills based on tab and search
  const displayedCategories = useMemo(() => {
    const rawCategories = skillCategories.filter((c) => c.key !== "all");

    return rawCategories
      .map((cat) => {
        const filteredItems = (cat.items || []).filter((item: SkillItem) => {
          const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesTab = activeTab === "all" || activeTab === cat.key;
          return matchesSearch && matchesTab;
        });

        return {
          ...cat,
          filteredItems,
        };
      })
      .filter((cat) => cat.filteredItems.length > 0);
  }, [activeTab, searchQuery]);

  return (
    <section id="skills" className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/[0.02] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono tracking-wider text-emerald-400 mb-4">
            Technical Stack
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Skills &amp; Capabilities
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg">
            Specialized in AI/ML, Real-time Computer Vision, and High-Performance Full-Stack Engineering.
          </p>
        </motion.div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
            {skillCategories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  sounds.playClick(600);
                  setActiveTab(cat.key);
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-medium transition-all ${
                  activeTab === cat.key
                    ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 shadow-[0_0_12px_rgba(34,197,94,0.25)]"
                    : "text-white/60 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {categoryIcons[cat.icon]}
                <span>{cat.title}</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors font-mono"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="space-y-12">
          {displayedCategories.map((category) => (
            <motion.div
              key={category.key}
              className="skill-category"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2.5 rounded-xl ${colorStyles[category.color as keyof typeof colorStyles]}`}>
                  {categoryIcons[category.icon]}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  <p className="text-white/40 text-xs font-mono">{category.filteredItems.length} technologies</p>
                </div>
              </div>

              {/* Skills Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.filteredItems.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-300 group backdrop-blur-sm"
                    whileHover={{ y: -3, scale: 1.01 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-white text-sm group-hover:text-emerald-400 transition-colors">
                        {skill.name}
                      </span>
                      {skill.level && (
                        <span className="text-xs font-mono text-white/50 group-hover:text-emerald-400 transition-colors">
                          {skill.level}%
                        </span>
                      )}
                    </div>

                    {skill.level && (
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                        />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}

          {displayedCategories.length === 0 && (
            <div className="text-center py-12 text-white/40 font-mono text-sm space-y-3">
              <p>No matching technologies found for &quot;{searchQuery}&quot;.</p>
              <button
                type="button"
                onClick={() => {
                  sounds.playClick(500);
                  setSearchQuery("");
                  setActiveTab("all");
                }}
                className="px-4 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-mono hover:bg-emerald-500/30 transition-colors cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

        {/* Currently Exploring / Research Area */}
        <motion.div
          className="mt-16 p-6 md:p-8 bg-gradient-to-r from-emerald-950/20 via-sky-950/20 to-purple-950/20 border border-white/10 rounded-2xl backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="text-emerald-400 font-mono">⚡</span>
            <span>Current Research &amp; Deep Explorations</span>
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Agentic AI Workflows (LangGraph)",
              "Computer Vision Face Mesh & Head Pose",
              "Low-Latency Speech Inference (Vosk / PyAudio)",
              "Multi-Model RAG Pipelines",
              "FastAPI Async Concurrency",
              "Three.js Shader Interactivity",
            ].map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 text-xs font-mono hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;