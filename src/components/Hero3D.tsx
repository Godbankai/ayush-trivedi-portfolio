"use client";

import React, { Suspense, useRef, useEffect, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { a, useSpring } from "@react-spring/web";
import * as THREE from "three";
import { sounds } from "@/lib/sounds";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";
import styles from "./Hero3D.module.css";

const subscribeMounted = () => () => {};
const getMountedSnapshot = () => true;
const getMountedServerSnapshot = () => false;

function useMounted() {
  return useSyncExternalStore(subscribeMounted, getMountedSnapshot, getMountedServerSnapshot);
}

// ─────────────────────────────────────────────────────────────────────────────
// HACKER ROOM SCENE
// ─────────────────────────────────────────────────────────────────────────────
function HackerRoomModel() {
  const { scene } = useGLTF("/models/hacker-room.glb");

  useEffect(() => {
    if (!scene) return;
    scene.traverse(obj => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = false;
        obj.receiveShadow = false;
        const mat = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat) {
          mat.roughness = Math.min(mat.roughness, 0.75);
          mat.envMapIntensity = 1.2;
        }
      }
    });
  }, [scene]);

  const roomGroupRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (roomGroupRef.current) {
      roomGroupRef.current.rotation.y = Math.PI + pointer.x * 0.12;
      roomGroupRef.current.rotation.x = pointer.y * 0.08;
    }
  });

  return (
    <group ref={roomGroupRef} position={[0, -0.85, 0]} scale={0.0125}>
      <primitive object={scene} />
      <pointLight position={[0, 1.2, 0.4]} color={0x00ff88} intensity={2.4} distance={4} />
      <pointLight position={[-0.8, 1.0, 0.2]} color={0x38bdf8} intensity={1.8} distance={3} />
    </group>
  );
}

useGLTF.preload("/models/hacker-room.glb");

// ─────────────────────────────────────────────────────────────────────────────
// COMPLETE 3D SCENE
// ─────────────────────────────────────────────────────────────────────────────
function HackerRoomScene() {
  return (
    <group>
      {/* Studio Lighting System - No HDR Environment needed */}
      <ambientLight color={0x475569} intensity={1.8} />

      <directionalLight
        position={[2.2, 4.0, 3.2]}
        color={0xfffbf2}
        intensity={2.6}
        castShadow
      />

      <directionalLight
        position={[-2.8, 2.5, 2.0]}
        color={0x38bdf8}
        intensity={1.8}
      />

      <directionalLight
        position={[0, 3.2, -2.5]}
        color={0x00ff88}
        intensity={1.6}
      />

      {/* Emissive Monitor Glows */}
      <pointLight position={[0, 1.2, 0.4]} color={0x00ff88} intensity={2.0} distance={4.0} decay={2} />
      <pointLight position={[0.9, 1.1, 0.3]} color={0x38bdf8} intensity={1.7} distance={3.8} decay={2} />
      <pointLight position={[-0.9, 1.1, 0.3]} color={0x00ff77} intensity={1.7} distance={3.8} decay={2} />

      <HackerRoomModel />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO SECTION COMPONENT EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export function Hero3D() {
  const mounted = useMounted();

  const orbitControlsRef = useRef<OrbitControlsImpl>(null);

  useEffect(() => {
    const controls = orbitControlsRef.current;
    if (!controls) return;

    controls.object.position.set(0.2, 1.9, 4.0);
    if (controls.object instanceof THREE.PerspectiveCamera) {
      controls.object.fov = 50;
      controls.object.updateProjectionMatrix();
    }
    controls.target.set(0, 0.28, 0);
    controls.update();
  }, []);

  const springProps = useSpring({
    from: { opacity: 0, transform: "translateY(40px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 70, friction: 20 },
    delay: 350,
  });

  const handleNavClick = (id: string, sfxFreq = 600) => (e: React.MouseEvent) => {
    e.preventDefault();
    sounds.playClick(sfxFreq);
    const element = document.getElementById(id);
    if (!element) return;
    const lenisInstance = (window as unknown as { lenis?: { scrollTo: (target: HTMLElement | string, options?: Record<string, unknown>) => void } }).lenis;
    if (lenisInstance) {
      lenisInstance.scrollTo(element, { offset: 0, duration: 1.2 });
    } else {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className={styles.heroSection} id="hero">
      {/* Left Column: Interactive 3D Cinematic Scene */}
      <div className={styles.sceneContainer}>
        {mounted && (
          <CanvasErrorBoundary>
            <Canvas
              className={styles.canvas}
              camera={{ position: [0.2, 1.9, 4.0], fov: 50 }}
              dpr={[1, 1.1]}
              gl={{ antialias: true, powerPreference: "high-performance" }}
              shadows={false}
              frameloop="always"
            >
              <color attach="background" args={["#080e18"]} />
              <fog attach="fog" args={["#080e18", 6.5, 14]} />

              <OrbitControls
                ref={orbitControlsRef}
                target={[0, 0.28, 0]}
                enableRotate={true}
                enableZoom={false}
                enablePan={false}
                minAzimuthAngle={-0.85}
                maxAzimuthAngle={0.85}
                minPolarAngle={1.05}
                maxPolarAngle={1.55}
                minDistance={2.8}
                maxDistance={5}
                enableDamping
                dampingFactor={0.08}
              />

              <Suspense fallback={null}>
                <HackerRoomScene />
              </Suspense>
            </Canvas>
          </CanvasErrorBoundary>
        )}

        <div className={styles.sceneOverlay} />

      </div>

      {/* Right Column: Hero Headline & CTA Actions */}
      <div className={styles.textSide}>
        <a.div style={springProps} className={styles.headline}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Available for opportunities
          </div>

          <h1>
            Building<br />
            <span className={styles.gradientWord}>the Future</span><br />
            with AI &amp; Code
          </h1>

          <p className={styles.subText}>
            <strong>AYUSH TRIVEDI</strong> — Master of Computer Applications (MCA) student.
          </p>

          <div className={styles.ctaRow}>
            <a
              href="#projects"
              className={styles.ctaPrimary}
              onClick={handleNavClick("projects", 600)}
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              className={styles.ctaSecondary}
              onClick={handleNavClick("contact", 500)}
            >
              Get In Touch
            </a>
            <a
              href="#terminal"
              className={styles.ctaTerminal}
              onClick={handleNavClick("terminal", 750)}
              title="Open Interactive Terminal"
            >
              &gt;_ CLI
            </a>
          </div>

          <div className={styles.quickStatsRow}>
            <div className={styles.quickStat}>
              <span className={styles.quickStatVal}>95%+</span>
              <span className={styles.quickStatLabel}>Model Accuracy</span>
            </div>
            <div className={styles.quickStat}>
              <span className={styles.quickStatVal}>&lt;200ms</span>
              <span className={styles.quickStatLabel}>Inference Latency</span>
            </div>
            <div className={styles.quickStat}>
              <span className={styles.quickStatVal}>6+</span>
              <span className={styles.quickStatLabel}>Production Apps</span>
            </div>
          </div>
        </a.div>
      </div>

      {/* Scroll indicator */}
      <div
        className={styles.scrollHint}
        aria-hidden="true"
        onClick={handleNavClick("about", 500)}
        style={{ cursor: "pointer" }}
      >
        <span>Scroll Down</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}

export default Hero3D;
