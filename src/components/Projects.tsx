"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { ProjectModal } from "./ProjectModal";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { sounds } from "@/lib/sounds";

export function Projects() {
  const [openProject, setOpenProject] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash && hash.startsWith("#project-")) {
        const id = hash.replace("#project-", "");
        if (projects.some((p) => p.id === id)) {
          setOpenProject(id);
        }
      }
    }

    const handleOpenProject = (e: CustomEvent<string>) => {
      sounds.playClick(680);
      setOpenProject(e.detail);
    };
    window.addEventListener("open-project", handleOpenProject as EventListener);
    return () => window.removeEventListener("open-project", handleOpenProject as EventListener);
  }, []);

  const handleSelectModalProject = (id: string | null) => {
    setOpenProject(id);
    if (typeof window !== "undefined") {
      if (id) {
        window.history.replaceState(null, "", `#project-${id}`);
      } else {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    }
  };

  const featuredProjects = projects.filter(p => p.featured && !p.isExperience);
  const otherProjects = projects.filter(p => !p.featured && !p.isExperience);
  const experienceProjects = projects.filter(p => p.isExperience);

  const GithubIcon = () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );

  return (
    <section id="projects" className="relative py-24 md:py-32 lg:py-40 px-6">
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
            Projects
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Featured Work
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Production-ready systems solving real-world problems with AI/ML and modern web technologies
          </p>
        </motion.div>

        {featuredProjects.length > 0 && (
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-white/80 mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-sm font-mono">★</span>
              Featured Projects
            </h3>
            <div className="space-y-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  index={index}
                  onClick={() => handleSelectModalProject(project.id)}
                  isFeatured
                  GithubIcon={GithubIcon}
                />
              ))}
            </div>
          </motion.div>
        )}

        {otherProjects.length > 0 && (
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-white/80 mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-green-500/20 border border-green-500/50 flex items-center justify-center text-sm font-mono">🚀</span>
              Other Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {otherProjects.map((project, index) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  index={index}
                  onClick={() => handleSelectModalProject(project.id)}
                  GithubIcon={GithubIcon}
                />
              ))}
            </div>
          </motion.div>
        )}

        {experienceProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-white/80 mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/50 flex items-center justify-center text-sm font-mono">💼</span>
              Experience
            </h3>
            <div className="space-y-6">
              {experienceProjects.map((project, index) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  index={index}
                  isExperience
                  GithubIcon={GithubIcon}
                />
              ))}
            </div>
          </motion.div>
        )}

        <ProjectModal
          isOpen={Boolean(openProject)}
          onClose={() => handleSelectModalProject(null)}
          projectId={openProject}
          onSelectProject={(id) => handleSelectModalProject(id)}
        />
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
  onClick?: () => void;
  isFeatured?: boolean;
  isExperience?: boolean;
  GithubIcon: () => React.ReactNode;
}

function ProjectCard({ project, index, onClick, isFeatured, isExperience, GithubIcon }: ProjectCardProps) {
  const isInteractive = onClick && !isExperience;

  return (
    <motion.article
      className={`project-card group relative bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm hover:border-white/20 hover:bg-white/5 transition-all duration-500 overflow-hidden ${isInteractive ? 'cursor-pointer' : ''}`}
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={onClick}
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onKeyDown={(e) => { if (e.key === 'Enter' && onClick) onClick(); }}
      whileHover={{ y: -8, boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {isFeatured && (
        <div className="absolute top-4 right-4 z-10">
          <span className="px-2 py-1 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-400 text-xs font-medium">
            Featured
          </span>
        </div>
      )}

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
              {project.title}
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-white/60 text-sm">
              <span className="font-mono">{project.period}</span>
              {isExperience && (
                <span className="px-2 py-0.5 rounded text-xs bg-amber-500/20 border border-amber-500/50 text-amber-400">
                  Experience
                </span>
              )}
              {project.isPrivate && !isExperience && (
                <span className="px-2 py-0.5 rounded text-xs bg-orange-500/20 border border-orange-500/50 text-orange-400">
                  Private / Case Study
                </span>
              )}
            </div>
          </div>
          
          {isInteractive && (
            <motion.button
              onClick={(e) => { e.stopPropagation(); onClick?.(); }}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex-shrink-0"
              aria-label={`View ${project.title} details`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUpRight className="w-5 h-5" />
            </motion.button>
          )}
        </div>

        <p className="text-white/70 leading-relaxed mb-6 line-clamp-3">{project.shortDesc}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.slice(0, 8).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-medium"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 8 && (
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs font-medium">
              +{project.tech.length - 8} more
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/90 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-sm font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <GithubIcon />
              View Code
            </motion.a>
          )}
          {project.liveDemo && (
            <motion.a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/50 text-green-400 hover:bg-green-500/30 transition-all duration-300 text-sm font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </motion.a>
          )}
          {isInteractive && !project.github && !project.liveDemo && (
            <motion.button
              onClick={(e) => { e.stopPropagation(); onClick?.(); }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/90 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-sm font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ArrowUpRight className="w-4 h-4" />
              View Details
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  );
}