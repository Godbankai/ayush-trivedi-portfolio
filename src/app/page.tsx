"use client";

import { LenisProvider } from "@/components/LenisProvider";
import { GSAPProvider } from "@/components/GSAPProvider";
import { Navigation } from "@/components/Navigation";
import { Hero3D } from "@/components/Hero3D";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Timeline } from "@/components/Timeline";
import { Terminal } from "@/components/Terminal";
import { Contact } from "@/components/Contact";

import { Sidebar } from "@/components/Sidebar";

export default function Home() {
  return (
    <LenisProvider>
      <GSAPProvider>
        <Navigation />
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="min-w-0 flex-1 overflow-x-hidden">
            <Hero3D />
            <About />
            <Skills />
            <Projects />
            <Timeline />
            <Terminal />
            <Contact />
          </main>
        </div>
      </GSAPProvider>
    </LenisProvider>
  );
}
