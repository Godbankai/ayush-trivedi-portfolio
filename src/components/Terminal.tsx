"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { personalInfo, skills, projects } from "@/lib/data";
import { sounds } from "@/lib/sounds";
import { Terminal as TerminalIcon, Copy, Check, Maximize2, Minimize2 } from "lucide-react";

interface HistoryItem {
  id: string;
  command: string;
  output: React.ReactNode;
}

export function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: "welcome-1",
      command: "welcome",
      output: (
        <div className="space-y-1 text-xs md:text-sm font-mono leading-relaxed">
          <p className="text-emerald-400 font-bold">
            ⚡ Welcome to Ayush Trivedi&apos;s Interactive Cyber Terminal [v3.4.2]
          </p>
          <p className="text-white/60">
            Type <span className="text-cyan-400 font-semibold">&apos;help&apos;</span> to explore available commands or interact with the system.
          </p>
        </div>
      ),
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isCopied, setIsCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const rawCmd = cmdStr.trim();
    if (!rawCmd) return;

    sounds.playClick(600);
    const args = rawCmd.toLowerCase().split(" ");
    const primary = args[0];

    setCmdHistory((prev) => [...prev, rawCmd]);
    setHistoryIndex(-1);

    let output: React.ReactNode = null;

    switch (primary) {
      case "help":
        output = (
          <div className="space-y-1 text-xs md:text-sm font-mono text-white/80">
            <p className="text-cyan-400 font-semibold mb-2">Available Commands:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
              <div><span className="text-emerald-400 font-semibold">about</span> - Background &amp; skills</div>
              <div><span className="text-emerald-400 font-semibold">skills</span> - Tech stack &amp; proficiency</div>
              <div><span className="text-emerald-400 font-semibold">projects</span> - Production projects &amp; systems</div>
              <div><span className="text-emerald-400 font-semibold">contact</span> - Email, phone &amp; socials</div>
              <div><span className="text-emerald-400 font-semibold">resume</span> / <span className="text-emerald-400 font-semibold">cv</span> - Download/open resume PDF</div>
              <div><span className="text-emerald-400 font-semibold">matrix</span> - Digital rain stream</div>
              <div><span className="text-emerald-400 font-semibold">pwn</span> - Security flag capture</div>
              <div><span className="text-emerald-400 font-semibold">clear</span> - Clear terminal display</div>
              <div><span className="text-emerald-400 font-semibold">date</span> - Current system timestamp</div>
            </div>
          </div>
        );
        break;

      case "resume":
      case "cv":
        if (typeof window !== "undefined") {
          window.open(personalInfo.resumeUrl, "_blank");
        }
        output = (
          <p className="text-xs md:text-sm font-mono text-emerald-400">
            ✓ Opened resume in a new tab (<a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer" className="underline">{personalInfo.resumeUrl}</a>)
          </p>
        );
        break;

      case "about":
        output = (
          <div className="space-y-2 text-xs md:text-sm font-mono text-white/80 leading-relaxed">
            <p className="text-emerald-400 font-bold">{personalInfo.name} — {personalInfo.role}</p>
            <p className="text-white/70">{personalInfo.tagline}</p>
            <p className="text-white/60">
              MCA student at Lovely Professional University (2025–2027).
              Passionate about Computer Vision, Edge AI, and Full-Stack Engineering.
            </p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-3 text-xs md:text-sm font-mono">
            <div>
              <p className="text-emerald-400 font-bold">Programming Languages:</p>
              <p className="text-white/70">{skills.languages.map((s) => s.name).join(" · ")}</p>
            </div>
            <div>
              <p className="text-cyan-400 font-bold">AI / Machine Learning:</p>
              <p className="text-white/70">{skills.aiMl.map((s) => s.name).join(" · ")}</p>
            </div>
            <div>
              <p className="text-amber-400 font-bold">Frameworks &amp; Web:</p>
              <p className="text-white/70">{skills.frameworks.map((s) => s.name).join(" · ")}</p>
            </div>
            <div>
              <p className="text-purple-400 font-bold">Tools &amp; DevOps:</p>
              <p className="text-white/70">{skills.tools.map((s) => s.name).join(" · ")}</p>
            </div>
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-3 text-xs md:text-sm font-mono">
            {projects.slice(0, 4).map((p) => (
              <div key={p.id} className="border-l-2 border-emerald-500/40 pl-3">
                <p className="text-emerald-400 font-bold">{p.title}</p>
                <p className="text-white/60 text-xs mt-0.5">{p.shortDesc}</p>
                <p className="text-cyan-400/80 text-[11px] mt-1">Tech: {p.tech.slice(0, 5).join(", ")}</p>
              </div>
            ))}
            <p className="text-white/40 text-xs italic">Scroll to the Projects section for interactive details &amp; live modal.</p>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="space-y-1.5 text-xs md:text-sm font-mono">
            <p className="text-cyan-400 font-bold">Direct Channels:</p>
            <p className="text-white/80">📧 Email: <a href={`mailto:${personalInfo.email}`} className="text-emerald-400 underline">{personalInfo.email}</a></p>
            <p className="text-white/80">📱 Phone: <span className="text-emerald-400">{personalInfo.phone}</span></p>
            <p className="text-white/80">🐙 GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{personalInfo.github}</a></p>
            <p className="text-white/80">💼 LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{personalInfo.linkedin}</a></p>
          </div>
        );
        break;

      case "matrix":
        output = (
          <div className="text-emerald-400 font-mono text-xs leading-none tracking-widest animate-pulse py-2">
            01000001 01011001 01010101 01010011 01001000<br />
            アイウエオカキクケコサシスセソタチツテトナニヌネノ<br />
            01010000 01010111 01001110 01000101 01000100<br />
            [SYSTEM INFILTRATION COMPLETE: WELCOME TO THE MATRIX]
          </div>
        );
        break;

      case "pwn":
      case "flag":
        sounds.playBeep(920, 0.15);
        output = (
          <div className="p-3 bg-red-950/40 border border-red-500/40 rounded text-xs md:text-sm font-mono space-y-1">
            <p className="text-red-400 font-bold">🚩 ROOT PRIVILEGE ACQUIRED</p>
            <p className="text-emerald-400 font-semibold">HTB&#123;4YUSH_TR1VED1_PWN_G0D_2026&#125;</p>
            <p className="text-white/50 text-[11px]">Identity verified: Master of Computer Applications · Security Research Node</p>
          </div>
        );
        break;

      case "date":
        output = (
          <p className="text-xs md:text-sm font-mono text-cyan-400">
            {new Date().toUTCString()} (Local: {new Date().toLocaleString()})
          </p>
        );
        break;

      case "whoami":
        output = (
          <p className="text-xs md:text-sm font-mono text-emerald-400">
            {personalInfo.name} — {personalInfo.role} ({personalInfo.email})
          </p>
        );
        break;

      case "ls":
        output = (
          <div className="text-xs md:text-sm font-mono flex flex-wrap gap-4 text-white/80">
            <span className="text-cyan-400">about.md</span>
            <span className="text-emerald-400">skills.py</span>
            <span className="text-sky-400">projects/</span>
            <span className="text-amber-400">resume.pdf</span>
            <span className="text-red-400">flag.txt</span>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        return;

      default:
        output = (
          <p className="text-xs md:text-sm font-mono text-red-400">
            zsh: command not found: {rawCmd}. Type <span className="text-cyan-400 font-bold">&apos;help&apos;</span> to see list.
          </p>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}-${prev.length + 1}`,
        command: rawCmd,
        output,
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const available = [
        "help", "about", "skills", "projects", "contact",
        "resume", "cv", "matrix", "pwn", "clear", "date",
        "whoami", "ls"
      ];
      const trimmed = input.trim().toLowerCase();
      if (trimmed) {
        const match = available.find((c) => c.startsWith(trimmed));
        if (match) {
          setInput(match);
          sounds.playClick(650);
        }
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdHistory.length === 0 || historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setIsCopied(true);
    sounds.playBeep(800, 0.05);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="terminal" className="relative py-16 md:py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Interactive CLI Shell</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Developer Console
          </h2>
          <p className="text-white/50 text-sm mt-1">
            Execute commands directly to query projects, skills, or system metrics
          </p>
        </div>

        {/* Terminal Window Box */}
        <motion.div
          className={`relative rounded-xl border border-white/10 bg-[#090d16]/95 backdrop-blur-xl shadow-2xl shadow-emerald-950/20 overflow-hidden transition-all duration-300 ${
            isExpanded ? "min-h-[560px]" : "min-h-[380px]"
          }`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onClick={() => {
            if (!window.getSelection()?.toString()) {
              inputRef.current?.focus();
            }
          }}
        >
          {/* Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0d1424] border-b border-white/10 select-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block shadow-sm" />
              <span className="text-xs font-mono text-white/60 ml-2">ayush@kali: ~ (zsh)</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  copyEmail();
                }}
                className="text-white/50 hover:text-emerald-400 text-xs font-mono flex items-center gap-1.5 transition-colors"
                title="Copy Contact Email"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isCopied ? "Copied" : "Copy Email"}</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(!isExpanded);
                  sounds.playClick(500);
                }}
                className="text-white/50 hover:text-white transition-colors"
                title={isExpanded ? "Collapse Terminal" : "Expand Terminal"}
              >
                {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div ref={terminalBodyRef} className="p-4 md:p-6 overflow-y-auto max-h-[460px] space-y-4 font-mono">
            {history.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs md:text-sm">
                  <span className="text-emerald-400 font-bold">ayush@kali:~$</span>
                  <span className="text-white font-medium">{item.command}</span>
                </div>
                <div className="pl-4 border-l border-white/5">{item.output}</div>
              </div>
            ))}

            {/* Live Input Prompt */}
            <div className="flex items-center gap-2 text-xs md:text-sm">
              <span className="text-emerald-400 font-bold">ayush@kali:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type 'help', 'skills', 'projects', 'contact'..."
                className="flex-1 bg-transparent text-white focus:outline-none placeholder:text-white/20 font-mono text-xs md:text-sm caret-emerald-400"
                autoComplete="off"
                spellCheck="false"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export default Terminal;
