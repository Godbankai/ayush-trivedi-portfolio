"use client";

import { useRef, useEffect, useState, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette, DepthOfField } from "@react-three/postprocessing";
import * as THREE from "three";

const SCREEN_CONTENTS = [
  { type: "code", lines: ["┌─[root@kali]─[~/projects/proctoring]", "└──╼ $ python3 train_model.py", "", "Epoch 1/100 ████████████  95%  loss: 0.0234", "Epoch 2/100 ███████████▌  92%  loss: 0.0189", "Epoch 3/100 ███████████   89%  loss: 0.0156", "", "Face embeddings computed: 12,847", "Eye tracking accuracy: 98.7%", "Head pose estimation: 96.2%", "", "> model.save('proctoring_v2.pt')", "> Model saved successfully ✓"], color: 0x00ff88, speed: 0.8 },
  { type: "terminal", lines: ["kali@kali:~$ nmap -sS 192.168.1.0/24", "", "Starting Nmap 7.94 at 2024-01-15 03:42 UTC", "Nmap scan report for 192.168.1.1", "Host is up (0.002s latency).", "PORT     STATE SERVICE", "22/tcp   open  ssh", "80/tcp   open  http", "443/tcp  open  https", "", "Nmap scan report for 192.168.1.47", "Host is up (0.005s latency).", "PORT     STATE SERVICE", "22/tcp   open  ssh", "3306/tcp open  mysql", "", "kali@kali:~$ msfconsole -q", "msf6 > use exploit/multi/handler", "msf6 exploit(multi/handler) > set PAYLOAD"], color: 0x00ccff, speed: 0.6 },
  { type: "logs", lines: ["[2024-01-15 03:42:11] INFO  Exam session started: EXM-2024-001", "[2024-01-15 03:42:15] INFO  Candidate verified: ID-847291", "[2024-01-15 03:42:18] WARN  Gaze deviation detected: 23°", "[2024-01-15 03:42:22] INFO  Head pose: yaw=12°, pitch=-3°", "[2024-01-15 03:42:25] CRITICAL Multiple faces detected!", "[2024-01-15 03:42:28] INFO  Evidence captured: snap_001.jpg", "[2024-01-15 03:42:31] INFO  Violation report generated", "[2024-01-15 03:42:35] INFO  PDF report: report_EXM-001.pdf", "", "Active sessions: 847", "Violations today: 23", "Accuracy: 98.7%"], color: 0xffaa00, speed: 0.5 },
];

interface ScreenContent { type: string; lines: string[]; color: number; speed: number; }

function HackerWorkstation() {
  const workstationRef = useRef<THREE.Group | null>(null);
  const monitorMeshes = useRef<(THREE.Mesh | null)[]>([null, null, null]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const { clock } = useThree();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    const checkMotion = () => setPrefersReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    checkMobile(); checkMotion();
    window.addEventListener("resize", checkMobile);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", checkMotion);
    return () => { window.removeEventListener("resize", checkMobile); mq.removeEventListener("change", checkMotion); };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    const time = state.clock.getElapsedTime();
    if (workstationRef.current) {
      workstationRef.current.rotation.y = mouseRef.current.x * 0.015;
      workstationRef.current.rotation.x = mouseRef.current.y * 0.008;
    }
    monitorMeshes.current.forEach((mesh, i) => {
      if (mesh && mesh.userData.scrollOffset !== undefined) {
        mesh.userData.scrollOffset += delta * 8 * SCREEN_CONTENTS[i].speed;
        if (mesh.userData.scrollOffset > SCREEN_CONTENTS[i].lines.length * 1.2) mesh.userData.scrollOffset = 0;
      }
    });
  });

  return (
    <group ref={workstationRef} position={[0, -0.4, -0.8]} scale={1.1}>
      <Desk />
      <ChairWithAvatar />
      <MonitorStack monitorMeshes={monitorMeshes} />
      <Keyboard position={[0, 0.88, 1.6]} />
      <Mouse position={[0.55, 0.88, 1.8]} />
      <Mousepad position={[0.45, 0.85, 1.7]} />
      <CoffeeMug position={[0.35, 0.9, 1.55]} />
      <Headphones position={[-1.6, 1.15, 1.0]} />
      <Notebook position={[-1.8, 0.9, 1.2]} />
      <WallSetup />
      <AmbientParticles />
    </group>
  );
}

function Desk() {
  const woodTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#1a1510'; ctx.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 80; i++) {
      ctx.strokeStyle = `rgba(80, 55, 40, ${Math.random() * 0.08})`;
      ctx.lineWidth = Math.random() * 1 + 0.3;
      ctx.beginPath();
      ctx.moveTo(0, Math.random() * 1024);
      ctx.lineTo(1024, Math.random() * 1024);
      ctx.stroke();
    }
    for (let i = 0; i < 15; i++) {
      ctx.beginPath();
      const x = Math.random() * 1024;
      const y = Math.random() * 1024;
      const r = Math.random() * 30 + 5;
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(60, 40, 30, ${Math.random() * 0.03})`;
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 2);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  return (
    <group>
      {/* Desktop surface */}
      <mesh
        geometry={new THREE.BoxGeometry(4.8, 0.06, 2.8)}
        material={new THREE.MeshStandardMaterial({ 
          map: woodTexture,
          color: 0x1a1510,
          roughness: 0.85,
          metalness: 0.0,
          normalScale: new THREE.Vector2(0.3, 0.3),
        })}
        position={[0, 0.83, 0]}
        receiveShadow
      />
      {/* Desk edge bevel */}
      <mesh
        geometry={new THREE.BoxGeometry(4.84, 0.03, 2.84)}
        material={new THREE.MeshStandardMaterial({ color: 0x0d0805, roughness: 0.9, metalness: 0.0 })}
        position={[0, 0.8, 0]}
      />
      {/* Cable tray */}
      <mesh
        geometry={new THREE.BoxGeometry(4.3, 0.12, 0.25)}
        material={new THREE.MeshStandardMaterial({ color: 0x111122, roughness: 0.9 })}
        position={[0, 0.32, -1.1]}
      />
      {/* Desk legs - realistic */}
      {[-2.1, 2.1].flatMap((x) =>
        [-1.1, 1.1].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0, z]}>
            <mesh
              geometry={new THREE.CylinderGeometry(0.07, 0.055, 0.8, 16)}
              material={new THREE.MeshStandardMaterial({ color: 0x0a0806, roughness: 0.5, metalness: 0.15 })}
              position={[0, 0.4, 0]}
              castShadow
            />
            <mesh
              geometry={new THREE.CylinderGeometry(0.09, 0.09, 0.025, 16)}
              material={new THREE.MeshStandardMaterial({ color: 0x1a1510, roughness: 0.7, metalness: 0.1 })}
              position={[0, -0.01, 0]}
            />
            <mesh
              geometry={new THREE.CylinderGeometry(0.05, 0.05, 0.035, 16)}
              material={new THREE.MeshStandardMaterial({ color: 0x333344, roughness: 0.3, metalness: 0.7 })}
              position={[0, -0.03, 0]}
            />
          </group>
        ))
      )}
    </group>
  );
}

function ChairWithAvatar() {
  const groupRef = useRef<THREE.Group | null>(null);
  const { clock } = useThree();

  useFrame(() => {
    if (groupRef.current) {
      const time = clock.getElapsedTime();
      groupRef.current.rotation.y = Math.sin(time * 0.15) * 0.01;
    }
  });

  return (
    <group position={[0, 0, 3.2]} ref={groupRef}>
      {/* Chair base - five star base */}
      <mesh
        geometry={new THREE.CylinderGeometry(0.55, 0.55, 0.08, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x181822, roughness: 0.4, metalness: 0.4 })}
        position={[0, 0.04, 0]}
      />
      {/* Gas lift */}
      <mesh
        geometry={new THREE.CylinderGeometry(0.045, 0.045, 0.35, 12)}
        material={new THREE.MeshStandardMaterial({ color: 0x2a2a35, roughness: 0.25, metalness: 0.6 })}
        position={[0, 0.22, 0]}
      />
      {/* 5-star wheel base */}
      {Array.from({ length: 5 }, (_, i) => i * Math.PI * 2 / 5).map((angle, i) => (
        <group key={i} rotation={[0, angle, 0]}>
          <mesh
            geometry={new THREE.CylinderGeometry(0.045, 0.045, 0.03, 10)}
            material={new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.25, metalness: 0.85 })}
            position={[0.5, 0.025, 0]}
            rotation={[Math.PI / 2, 0, 0] as [number, number, number]}
          />
          <mesh
            geometry={new THREE.CylinderGeometry(0.06, 0.06, 0.01, 14)}
            material={new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.4, metalness: 0.4 })}
            position={[0.5, 0.025, 0.012]}
          />
        </group>
      ))}
      
      {/* Seat pan */}
      <mesh
        geometry={new THREE.BoxGeometry(0.8, 0.05, 0.8)}
        material={new THREE.MeshStandardMaterial({ color: 0x0d0d12, roughness: 0.85, metalness: 0.05 })}
        position={[0, 0.48, 0]}
        castShadow
      />
      {/* Backrest */}
      <mesh
        geometry={new THREE.BoxGeometry(0.78, 0.95, 0.06)}
        material={new THREE.MeshStandardMaterial({ color: 0x0d0d12, roughness: 0.85, metalness: 0.05 })}
        position={[0, 0.95, -0.41]}
        rotation={[-0.12, 0, 0] as [number, number, number]}
        castShadow
      />
      {/* Lumbar support */}
      <mesh
        geometry={new THREE.BoxGeometry(0.5, 0.25, 0.05)}
        material={new THREE.MeshStandardMaterial({ color: 0x121218, roughness: 0.7, metalness: 0.1 })}
        position={[0, 0.72, -0.41]}
        rotation={[-0.12, 0, 0] as [number, number, number]}
      />
      
      {/* Avatar - properly seated facing monitor */}
      <AvatarUpperBody position={[0, 1.1, 0.05]} />
    </group>
  );
}

function AvatarUpperBody({ position }: { position: [number, number, number] }) {
  const { clock } = useThree();
  const bodyRef = useRef<THREE.Group | null>(null);
  const interactionState = useRef<'IDLE' | 'REACH' | 'GRAB' | 'HOLD'>('IDLE');
  const interactionTime = useRef(0);

  useFrame(() => {
    if (!bodyRef.current) return;
    const time = clock.getElapsedTime();
    const dt = clock.getDelta();
    
    // Interaction state machine
    if (interactionState.current === 'IDLE') {
      if (time > interactionTime.current + 8 + Math.random() * 4) {
        interactionState.current = 'REACH';
        interactionTime.current = time;
      }
    } else if (interactionState.current === 'REACH') {
      if (time > interactionTime.current + 1.2) {
        interactionState.current = 'GRAB';
        interactionTime.current = time;
      }
    } else if (interactionState.current === 'GRAB') {
      if (time > interactionTime.current + 0.8) {
        interactionState.current = 'HOLD';
        interactionTime.current = time;
      }
    } else if (interactionState.current === 'HOLD') {
      if (time > interactionTime.current + 3 + Math.random() * 2) {
        interactionState.current = 'IDLE';
        interactionTime.current = time;
      }
    }

    const reachProgress = interactionState.current === 'REACH' ? 
      Math.min(1, (time - interactionTime.current) / 1.2) : 
      interactionState.current === 'GRAB' || interactionState.current === 'HOLD' ? 1 : 0;
    
    const holdProgress = interactionState.current === 'HOLD' ? 1 : 0;

    // Body subtle movements - facing monitor (-Z direction)
    bodyRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.15) * 0.05;
    bodyRef.current.position.y = position[1] + Math.sin(time * 1.2) * 0.005;

    // Head tracking - look at monitor (center monitor at z=-1.3)
    const head = bodyRef.current.getObjectByName('head');
    if (head) {
      head.rotation.y = -0.15 + reachProgress * 0.1;
      head.rotation.x = -0.05;
    }

    // Arm typing motion (idle)
    const leftArm = bodyRef.current.getObjectByName('leftArm');
    const rightArm = bodyRef.current.getObjectByName('rightArm');
    const leftHand = bodyRef.current.getObjectByName('leftHand');
    const rightHand = bodyRef.current.getObjectByName('rightHand');
    const leftShoulder = bodyRef.current.getObjectByName('leftShoulder');
    const rightShoulder = bodyRef.current.getObjectByName('rightShoulder');

    const typingPhase = time * 2.8;
    
    if (leftArm) {
      leftArm.rotation.x = -0.9 + Math.sin(typingPhase) * 0.25;
      leftArm.rotation.z = -0.2 + Math.sin(typingPhase * 1.1) * 0.08;
    }
    if (rightArm) {
      rightArm.rotation.x = -0.9 + Math.sin(typingPhase + 1.3) * 0.22;
      rightArm.rotation.z = 0.2 + Math.sin(typingPhase * 0.9) * 0.08;
    }
    if (leftHand) {
      leftHand.rotation.x = -0.6 + Math.sin(typingPhase) * 0.15;
      leftHand.rotation.z = 0.15;
    }
    if (rightHand) {
      rightHand.rotation.x = -0.6 + Math.sin(typingPhase + 1.3) * 0.12;
      rightHand.rotation.z = -0.15;
    }

    // Coffee interaction - right arm
    const coffeeReach = reachProgress * 1.3;
    const coffeeHold = holdProgress * 1.0;
    
    if (rightShoulder) {
      rightShoulder.position.x = 0.25 + coffeeReach * 0.18;
      rightShoulder.position.z = coffeeReach * 0.08;
    }
    if (rightArm) {
      rightArm.rotation.x = -0.8 - coffeeReach * 0.6;
      rightArm.rotation.z = 0.15 + coffeeReach * 0.35;
      rightArm.rotation.y = coffeeReach * 0.25;
      rightArm.position.x = 0.35 + coffeeReach * 0.25;
      rightArm.position.z = coffeeReach * 0.15;
    }
    if (rightHand) {
      rightHand.rotation.x = -0.5 - coffeeReach * 0.4;
      rightHand.rotation.z = -0.2 + coffeeReach * 0.5;
      rightHand.rotation.y = coffeeReach * 0.1;
      rightHand.position.x = 0.38 + coffeeReach * 0.3;
      rightHand.position.z = -1.25 + coffeeReach * 0.9;
      rightHand.position.y = -0.15 + coffeeReach * 0.08;
    }

    // Left hand on keyboard when not reaching
    if (leftHand && reachProgress < 0.3) {
      leftHand.position.x = -0.38 + reachProgress * 0.1;
      leftHand.position.z = -1.25 + reachProgress * 0.05;
    }

    // Leg subtle movement
    const leftLeg = bodyRef.current.getObjectByName('leftLeg');
    const rightLeg = bodyRef.current.getObjectByName('rightLeg');
    if (leftLeg) leftLeg.rotation.x = 0.1 + Math.sin(time * 2.5 + 0.5) * 0.02;
    if (rightLeg) rightLeg.rotation.x = -0.1 + Math.sin(time * 2.5 + 1.7) * 0.02;
  });

  return (
    <group ref={bodyRef} position={position} rotation={[0, Math.PI, 0] as [number, number, number]}>
      {/* Torso */}
      <mesh
        name="torso"
        geometry={new THREE.CapsuleGeometry(0.17, 0.38, 8, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.75, metalness: 0.08 })}
        position={[0, 0.22, 0]}
        castShadow
      />
      
      {/* Head */}
      <mesh
        name="head"
        geometry={new THREE.SphereGeometry(0.105, 32, 32)}
        material={new THREE.MeshStandardMaterial({ color: 0xdbc9b8, roughness: 0.85, metalness: 0.0 })}
        position={[0, 0.58, 0]}
        castShadow
      />
      {/* Hair */}
      <mesh
        geometry={new THREE.SphereGeometry(0.11, 32, 32)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.95, metalness: 0.0 })}
        position={[0, 0.61, 0.015]}
      />
      {/* Hoodie hood */}
      <mesh
        geometry={new THREE.SphereGeometry(0.12, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2.1)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.8, metalness: 0.1 })}
        position={[0, 0.58, -0.015]}
        rotation={[-0.18, 0, 0] as [number, number, number]}
      />
      
      {/* Left shoulder */}
      <mesh
        name="leftShoulder"
        geometry={new THREE.SphereGeometry(0.065, 16, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.7, metalness: 0.1 })}
        position={[-0.23, 0.34, 0]}
      />
      {/* Left arm */}
      <mesh
        name="leftArm"
        geometry={new THREE.CapsuleGeometry(0.05, 0.3, 8, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.7, metalness: 0.1 })}
        position={[-0.33, 0.1, 0]}
        rotation={[-0.85, 0, -0.18] as [number, number, number]}
        castShadow
      />
      {/* Left hand - on keyboard */}
      <mesh
        name="leftHand"
        geometry={new THREE.SphereGeometry(0.05, 16, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0xdbc9b8, roughness: 0.85, metalness: 0.0 })}
        position={[-0.36, -0.12, -1.1]}
        rotation={[-0.55, 0, 0.15] as [number, number, number]}
      />
      
      {/* Right shoulder */}
      <mesh
        name="rightShoulder"
        geometry={new THREE.SphereGeometry(0.065, 16, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.7, metalness: 0.1 })}
        position={[0.23, 0.34, 0]}
      />
      {/* Right arm */}
      <mesh
        name="rightArm"
        geometry={new THREE.CapsuleGeometry(0.05, 0.3, 8, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.7, metalness: 0.1 })}
        position={[0.33, 0.1, 0]}
        rotation={[-0.85, 0, 0.18] as [number, number, number]}
        castShadow
      />
      {/* Right hand - coffee interaction */}
      <mesh
        name="rightHand"
        geometry={new THREE.SphereGeometry(0.05, 16, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0xdbc9b8, roughness: 0.85, metalness: 0.0 })}
        position={[0.36, -0.1, -1.15]}
        rotation={[-0.5, 0, -0.18] as [number, number, number]}
      />
      
      {/* Legs - properly seated */}
      <mesh
        name="leftLeg"
        geometry={new THREE.CapsuleGeometry(0.06, 0.4, 8, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.7, metalness: 0.1 })}
        position={[-0.09, -0.42, 0]}
        rotation={[0.15, 0, 0] as [number, number, number]}
        castShadow
      />
      <mesh
        name="rightLeg"
        geometry={new THREE.CapsuleGeometry(0.06, 0.4, 8, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.7, metalness: 0.1 })}
        position={[0.09, -0.42, 0]}
        rotation={[-0.15, 0, 0] as [number, number, number]}
        castShadow
      />
      {/* Feet - flat on floor */}
      <mesh
        name="leftFoot"
        geometry={new THREE.BoxGeometry(0.1, 0.035, 0.22)}
        material={new THREE.MeshStandardMaterial({ color: 0x0a0a15, roughness: 0.8, metalness: 0.1 })}
        position={[-0.09, -0.82, 0.08]}
        castShadow
      />
      <mesh
        name="rightFoot"
        geometry={new THREE.BoxGeometry(0.1, 0.035, 0.22)}
        material={new THREE.MeshStandardMaterial({ color: 0x0a0a15, roughness: 0.8, metalness: 0.1 })}
        position={[0.09, -0.82, 0.08]}
        castShadow
      />
    </group>
  );
}

function MonitorStack({ monitorMeshes }: { monitorMeshes: React.MutableRefObject<(THREE.Mesh | null)[]> }) {
  const monitorPositions = [
    { x: -1.5, y: 2.1, z: -1.1, rotation: [ -0.08, 0.12, 0 ] as [number, number, number], scale: 1.15 },
    { x: 0, y: 2.35, z: -1.3, rotation: [ -0.06, 0, 0 ] as [number, number, number], scale: 1.4 },
    { x: 1.5, y: 2.1, z: -1.1, rotation: [ -0.08, -0.12, 0 ] as [number, number, number], scale: 1.15 },
  ];

  return (
    <group>
      {monitorPositions.map((pos, i) => (
        <Monitor
          key={i}
          position={[pos.x, pos.y, pos.z]}
          rotation={pos.rotation}
          scale={pos.scale}
          content={SCREEN_CONTENTS[i]}
          meshRef={(el: THREE.Mesh | null) => { monitorMeshes.current[i] = el; }}
          isMain={i === 1}
        />
      ))}
      {monitorPositions.map((pos, i) => (
        <MonitorStand key={i} position={[pos.x, 1.4, pos.z - 0.25]} height={pos.y - 1.4} />
      ))}
    </group>
  );
}

function MonitorStand({ position, height }: { position: [number, number, number]; height: number }) {
  return (
    <group position={position}>
      <mesh
        geometry={new THREE.CylinderGeometry(0.03, 0.03, height, 12)}
        material={new THREE.MeshStandardMaterial({ color: 0x2a2a3e, roughness: 0.3, metalness: 0.6 })}
      />
      <mesh
        geometry={new THREE.CylinderGeometry(0.15, 0.18, 0.035, 16)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.4, metalness: 0.5 })}
        position={[0, -height/2 - 0.017, 0]}
      />
      <mesh
        geometry={new THREE.BoxGeometry(0.16, 0.07, 0.035)}
        material={new THREE.MeshStandardMaterial({ color: 0x2a2a3e, roughness: 0.3, metalness: 0.6 })}
        position={[0, height/2, 0]}
      />
    </group>
  );
}

function Monitor({ position, rotation, scale, content, meshRef, isMain }: { 
  position: [number, number, number]; 
  rotation: [number, number, number];
  scale: number;
  content: ScreenContent;
  meshRef: (el: THREE.Mesh | null) => void;
  isMain: boolean;
}) {
  const screenRef = useRef<THREE.Mesh | null>(null);
  const [scrollOffset, setScrollOffset] = useState(0);
  const lineHeight = 0.18;

  useFrame((_, delta) => {
    if (screenRef.current) {
      const newOffset = scrollOffset + delta * 7 * content.speed;
      setScrollOffset(newOffset > content.lines.length * lineHeight ? 0 : newOffset);
    }
  });

  const screenWidth = 1.7 * scale;
  const screenHeight = 1.05 * scale;
  const bezel = 0.03;

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1536; canvas.height = 1536;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#060e06'; ctx.fillRect(0, 0, 1536, 1536);
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.015)'; ctx.lineWidth = 1;
    for (let i = 0; i < 1536; i += 48) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1536); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1536, i); ctx.stroke();
    }
    const fontSize = 17; ctx.font = `${fontSize}px 'JetBrains Mono', 'Fira Code', monospace`; 
    ctx.fillStyle = `#${content.color.toString(16).padStart(6, '0')}`; 
    ctx.textBaseline = 'top';
    content.lines.forEach((line: string, i: number) => {
      const lineY = 28 + i * (fontSize + 7);
      if (lineY > -30 && lineY < 1500) {
        if (line.startsWith('┌') || line.startsWith('└') || line.startsWith('>')) ctx.fillStyle = '#00ff88';
        else if (line.includes('ERROR') || line.includes('CRITICAL') || line.includes('WARN')) ctx.fillStyle = '#ff4444';
        else if (line.includes('INFO') || line.includes('SUCCESS') || line.includes('✓')) ctx.fillStyle = '#00ff88';
        else if (line.startsWith('[') || line.startsWith('Epoch')) ctx.fillStyle = '#00ccff';
        else ctx.fillStyle = `#${content.color.toString(16).padStart(6, '0')}`;
        if (line.trim() !== '') ctx.fillText(line, 32, lineY);
      }
    });
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [content]);

  const screenMaterial = useMemo(() => new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide }), [texture]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh
        geometry={new THREE.BoxGeometry(screenWidth + bezel * 2, screenHeight + bezel * 2, 0.05)}
        material={new THREE.MeshStandardMaterial({ 
          color: 0x06060a, 
          roughness: 0.2, 
          metalness: 0.25,
        })}
        receiveShadow
      />
      <mesh
        ref={(el) => { screenRef.current = el; meshRef(el); }}
        geometry={new THREE.PlaneGeometry(screenWidth, screenHeight)}
        material={screenMaterial}
        position={[0, 0, 0.028]}
      />
      <mesh
        geometry={new THREE.SphereGeometry(0.016, 16, 16)}
        material={new THREE.MeshBasicMaterial({ color: isMain ? 0x00ff88 : 0x0088ff })}
        position={[-screenWidth/2 + 0.08, -screenHeight/2 + 0.08, 0.035]}
      />
      <mesh
        geometry={new THREE.PlaneGeometry(screenWidth + 0.35, screenHeight + 0.35)}
        material={new THREE.MeshBasicMaterial({ 
          color: content.color, 
          transparent: true, 
          opacity: 0.025, 
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        })}
        position={[0, 0, 0.22]}
      />
      <mesh
        geometry={new THREE.PlaneGeometry(screenWidth, screenHeight * 0.12)}
        material={new THREE.MeshBasicMaterial({ 
          color: 0xffffff, 
          transparent: true, 
          opacity: 0.015, 
          side: THREE.DoubleSide,
          depthWrite: false,
        })}
        position={[0, screenHeight/2 - 0.06, 0.035]}
        rotation={[-0.25, 0, 0] as [number, number, number]}
      />
    </group>
  );
}

function Keyboard({ position }: { position: [number, number, number] }) {
  const keyCaps = useMemo(() => {
    const positions: [number, number, number][] = [];
    const rows = [
      ['Esc','F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12','Del'],
      ['`','1','2','3','4','5','6','7','8','9','0','-','=','Backspace'],
      ['Tab','Q','W','E','R','T','Y','U','I','O','P','[',']','\\'],
      ['Caps','A','S','D','F','G','H','J','K','L',';',"'",'Enter'],
      ['Shift','Z','X','C','V','B','N','M',',','.','/','Shift'],
      ['Ctrl','Win','Alt','','Space','','Alt','Fn','Ctrl'],
    ];
    
    rows.forEach((row, rowIdx) => {
      let xOffset = -row.length * 0.046 / 2;
      row.forEach((key, keyIdx) => {
        const keyWidth = key === 'Space' ? 0.22 : key === 'Shift' || key === 'Enter' || key === 'Backspace' || key === 'Tab' || key === 'Caps' || key === 'Ctrl' || key === 'Alt' || key === 'Win' || key === 'Fn' ? 0.065 : 0.046;
        if (key === 'Space') {
          positions.push([xOffset + 0.11, position[1], position[2] + rowIdx * 0.055]);
          xOffset += 0.11;
        } else if (key === '') {
          xOffset += 0.046;
        } else {
          positions.push([xOffset, position[1], position[2] + rowIdx * 0.055]);
          xOffset += keyWidth;
        }
      });
    });
    return positions;
  }, [position]);

  return (
    <group position={position}>
      {/* Keyboard base */}
      <mesh
        geometry={new THREE.BoxGeometry(1.5, 0.03, 0.58)}
        material={new THREE.MeshStandardMaterial({ color: 0x101015, roughness: 0.75, metalness: 0.03 })}
        position={[0, 0.015, 0]}
        castShadow
      />
      {/* Keycaps */}
      {keyCaps.map((keyPos, i) => (
        <group key={i} position={keyPos}>
          {/* Key switch housing */}
          <mesh
            geometry={new THREE.BoxGeometry(0.04, 0.03, 0.04)}
            material={new THREE.MeshStandardMaterial({ 
              color: 0x15151a, 
              roughness: 0.5, 
              metalness: 0.08,
            })}
            position={[0, 0.015, 0]}
            castShadow
          />
          {/* Keycap */}
          <mesh
            geometry={new THREE.BoxGeometry(0.036, 0.006, 0.036)}
            material={new THREE.MeshStandardMaterial({ 
              color: 0x1e1e24, 
              roughness: 0.25, 
              metalness: 0.03,
            })}
            position={[0, 0.033, 0]}
          />
          {/* RGB backlight hint */}
          <mesh
            geometry={new THREE.PlaneGeometry(0.025, 0.025)}
            material={new THREE.MeshBasicMaterial({ 
              color: new THREE.Color().setHSL(0.55 + Math.random() * 0.1, 0.8, 0.5),
              transparent: true,
              opacity: 0.08,
              blending: THREE.AdditiveBlending,
              side: THREE.DoubleSide,
            })}
            position={[0, 0.038, 0]}
          />
        </group>
      ))}
    </group>
  );
}

function Mouse({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Mouse body - ergonomic shape */}
      <mesh
        geometry={new THREE.CapsuleGeometry(0.055, 0.07, 6, 12)}
        material={new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.3, metalness: 0.15 })}
        position={[0, 0.03, 0]}
        rotation={[-Math.PI / 2, 0, 0] as [number, number, number]}
        castShadow
      />
      {/* Left button */}
      <mesh
        geometry={new THREE.BoxGeometry(0.038, 0.012, 0.045)}
        material={new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.3, metalness: 0.15 })}
        position={[-0.022, 0.04, 0.02]}
      />
      {/* Right button */}
      <mesh
        geometry={new THREE.BoxGeometry(0.038, 0.012, 0.045)}
        material={new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.3, metalness: 0.15 })}
        position={[0.022, 0.04, 0.02]}
      />
      {/* Scroll wheel */}
      <mesh
        geometry={new THREE.CylinderGeometry(0.008, 0.008, 0.03, 12)}
        material={new THREE.MeshStandardMaterial({ color: 0x2a2a35, roughness: 0.2, metalness: 0.6 })}
        position={[0, 0.035, -0.025]}
      />
      {/* RGB accent */}
      <mesh
        geometry={new THREE.CylinderGeometry(0.004, 0.004, 0.55, 10)}
        material={new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending })}
        position={[0, 0.02, -0.12]}
      />
      {/* Cable */}
      <mesh
        geometry={new THREE.CylinderGeometry(0.005, 0.005, 0.65, 8)}
        material={new THREE.MeshStandardMaterial({ color: 0x2a2a35, roughness: 0.3, metalness: 0.5 })}
        position={[0, 0.25, -0.18]}
      />
    </group>
  );
}

function Mousepad({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh
        geometry={new THREE.BoxGeometry(0.85, 0.004, 0.35)}
        material={new THREE.MeshStandardMaterial({ color: 0x0e0e10, roughness: 0.9, metalness: 0.0 })}
        position={[0, 0.002, 0]}
      />
      <mesh
        geometry={new THREE.BoxGeometry(0.85, 0.003, 0.35)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.25, metalness: 0.5 })}
        position={[0, 0.0005, 0]}
      />
      {/* RGB edge glow */}
      <mesh
        geometry={new THREE.BoxGeometry(0.87, 0.005, 0.015)}
        material={new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending })}
        position={[0, 0.0035, -0.185]}
      />
    </group>
  );
}

function CoffeeMug({ position }: { position: [number, number, number] }) {
  const steamRef = useRef<THREE.Points | null>(null);
  const { clock } = useThree();

  useFrame(() => {
    if (steamRef.current) {
      const time = clock.getElapsedTime();
      const positions = steamRef.current.geometry.attributes.position.array;
      const sizes = steamRef.current.geometry.attributes.size.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += 0.0018;
        if (positions[i + 1] > 0.32) {
          positions[i + 1] = 0;
          positions[i] = (Math.random() - 0.5) * 0.08;
          positions[i + 2] = (Math.random() - 0.5) * 0.08;
        }
        sizes[i / 3] = Math.sin(time * 2.5 + i) * 0.008 + 0.018;
      }
      steamRef.current.geometry.attributes.position.needsUpdate = true;
      steamRef.current.geometry.attributes.size.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      {/* Mug body */}
      <mesh
        geometry={new THREE.CylinderGeometry(0.07, 0.065, 0.12, 24)}
        material={new THREE.MeshStandardMaterial({ color: 0x151518, roughness: 0.5, metalness: 0.1 })}
        position={[0, 0.06, 0]}
        castShadow
      />
      {/* Handle */}
      <mesh
        geometry={new THREE.TorusGeometry(0.038, 0.009, 8, 20)}
        material={new THREE.MeshStandardMaterial({ color: 0x151518, roughness: 0.55, metalness: 0.1 })}
        position={[0.09, 0.06, 0]}
        rotation={[0, 0, Math.PI / 2] as [number, number, number]}
      />
      {/* Coffee liquid */}
      <mesh
        geometry={new THREE.CylinderGeometry(0.063, 0.06, 0.1, 24)}
        material={new THREE.MeshStandardMaterial({ color: 0x080400, roughness: 0.95, metalness: 0.0 })}
        position={[0, 0.05, 0]}
      />
      {/* Steam */}
      <points
        ref={steamRef}
        geometry={(() => {
          const geo = new THREE.BufferGeometry();
          const count = 25;
          const positions = new Float32Array(count * 3);
          const sizes = new Float32Array(count);
          for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 0.08;
            positions[i * 3 + 1] = Math.random() * 0.3;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
            sizes[i] = Math.random() * 0.018 + 0.012;
          }
          geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
          geo.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));
          return geo;
        })()}
        material={new THREE.PointsMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.18,
          size: 0.018,
          sizeAttenuation: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })}
        position={[0, 0.12, 0]}
      />
    </group>
  );
}

function Headphones({ position }: { position: [number, number, number] }) {
  const { clock } = useThree();
  const hRef = useRef<THREE.Group | null>(null);

  useFrame(() => {
    if (hRef.current) {
      const time = clock.getElapsedTime();
      hRef.current.rotation.y = Math.sin(time * 0.35) * 0.08;
    }
  });

  return (
    <group ref={hRef} position={position}>
      <mesh
        geometry={new THREE.TorusGeometry(0.11, 0.01, 8, 28, Math.PI)}
        material={new THREE.MeshStandardMaterial({ color: 0x0e0e12, roughness: 0.35, metalness: 0.25 })}
        rotation={[0, 0, Math.PI / 2] as [number, number, number]}
      />
      {[-1, 1].map(side => (
        <group key={side} position={[side * 0.11, 0, 0]}>
          <mesh
            geometry={new THREE.CylinderGeometry(0.05, 0.045, 0.035, 16)}
            material={new THREE.MeshStandardMaterial({ color: 0x0a0a12, roughness: 0.45, metalness: 0.2 })}
          />
          <mesh
            geometry={new THREE.SphereGeometry(0.045, 16, 16)}
            material={new THREE.MeshStandardMaterial({ color: 0x0a0a12, roughness: 0.45, metalness: 0.2 })}
            position={[0, 0, -0.04]}
          />
          <mesh
            geometry={new THREE.RingGeometry(0.025, 0.045, 28)}
            material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.25, metalness: 0.6, side: THREE.DoubleSide })}
            position={[0, 0, 0.018]}
          />
        </group>
      ))}
      <mesh
        geometry={new THREE.CylinderGeometry(0.005, 0.005, 0.55, 8)}
        material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.5, metalness: 0.2 })}
        position={[0, -0.14, 0]}
        rotation={[0, 0, Math.PI / 2] as [number, number, number]}
      />
    </group>
  );
}

function Notebook({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh
        geometry={new THREE.BoxGeometry(0.32, 0.006, 0.24)}
        material={new THREE.MeshStandardMaterial({ color: 0x12100a, roughness: 0.8, metalness: 0.05 })}
        position={[0, 0.003, 0]}
        castShadow
      />
      <mesh
        geometry={new THREE.BoxGeometry(0.32, 0.006, 0.24)}
        material={new THREE.MeshStandardMaterial({ color: 0x0a0804, roughness: 0.9, metalness: 0.0 })}
        position={[0, 0.009, 0]}
        rotation={[-0.12, 0, 0] as [number, number, number]}
      />
      <mesh
        geometry={new THREE.CylinderGeometry(0.0035, 0.0035, 0.32, 8)}
        material={new THREE.MeshStandardMaterial({ color: 0x2a251a, roughness: 0.4, metalness: 0.6 })}
        position={[-0.16, 0.008, 0]}
        rotation={[0, 0, Math.PI / 2] as [number, number, number]}
      />
    </group>
  );
}

function WallSetup() {
  return (
    <group position={[0, 1.4, -2.6]}>
      <mesh
        geometry={new THREE.PlaneGeometry(7.5, 4.8)}
        material={new THREE.MeshStandardMaterial({ 
          color: 0x030306, 
          roughness: 0.98, 
          metalness: 0.0,
          side: THREE.DoubleSide
        })}
        receiveShadow
      />
      <CableRun start={[-2.3, 1.4, 0]} end={[-2.3, 0.8, 0.4]} />
      <CableRun start={[2.3, 1.4, 0]} end={[2.3, 0.8, 0.4]} />
      <CableRun start={[-1.5, 2.0, 0]} end={[-1.5, 0.8, 0.6]} />
      <CableRun start={[0, 2.2, 0]} end={[0, 0.8, 0.6]} />
      <CableRun start={[1.5, 2.0, 0]} end={[1.5, 0.8, 0.6]} />
      
      <RGBStrip position={[-3.2, 3.2, 0.08]} length={6.4} />
      <RGBStrip position={[-3.2, -1.6, 0.08]} length={6.4} />
      
      <Poster position={[-2.6, 2.3, 0.015]} text="KALI LINUX" color={0x00ff88} />
      <Poster position={[2.6, 2.3, 0.015]} text="ARCH LINUX" color={0x00ccff} />
      <Poster position={[-2.6, -1.1, 0.015]} text="VIM > EMACS" color={0xffaa00} />
      <Poster position={[2.6, -1.1, 0.015]} text="SUDO RM -RF /" color={0xff4444} />
      
      <Outlet position={[-1.8, -1.9, 0.015]} />
      <Outlet position={[1.8, -1.9, 0.015]} />
    </group>
  );
}

function CableRun({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  const midY = (start[1] + end[1]) / 2;
  const points = [
    new THREE.Vector3(...start),
    new THREE.Vector3(start[0], midY + 0.12, start[2]),
    new THREE.Vector3(end[0], midY + 0.12, end[2]),
    new THREE.Vector3(...end),
  ];
  const curve = new THREE.CatmullRomCurve3(points);
  const geometry = new THREE.TubeGeometry(curve, 16, 0.009, 8, false);
  
  return (
    <mesh
      geometry={geometry}
      material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.8, metalness: 0.1 })}
      castShadow
    />
  );
}

function RGBStrip({ position, length }: { position: [number, number, number]; length: number }) {
  const { clock } = useThree();
  const stripRef = useRef<THREE.Mesh | null>(null);

  useFrame(() => {
    if (stripRef.current) {
      const time = clock.getElapsedTime();
      const colors = stripRef.current.geometry.attributes.color.array;
      for (let i = 0; i < colors.length; i += 3) {
        const hue = (time * 0.04 + i / colors.length) % 1;
        const color = new THREE.Color().setHSL(hue, 1, 0.5);
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
      }
      stripRef.current.geometry.attributes.color.needsUpdate = true;
    }
  });

  const geometry = new THREE.BoxGeometry(length, 0.022, 0.022);
  const colors = new Float32Array(geometry.attributes.position.count * 3);
  for (let i = 0; i < colors.length; i += 3) {
    const hue = i / colors.length;
    const color = new THREE.Color().setHSL(hue, 1, 0.5);
    colors[i] = color.r;
    colors[i + 1] = color.g;
    colors[i + 2] = color.b;
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  return (
    <mesh
      ref={stripRef}
      geometry={geometry}
      material={new THREE.MeshBasicMaterial({ 
        vertexColors: true, 
        transparent: true, 
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })}
      position={position}
    />
  );
}

function Poster({ position, text, color }: { position: [number, number, number]; text: string; color: number }) {
  return (
    <mesh
      geometry={new THREE.PlaneGeometry(1.1, 0.35)}
      material={new THREE.MeshBasicMaterial({ 
        color, 
        transparent: true, 
        opacity: 0.1,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })}
      position={position}
      rotation={[0, position[0] > 0 ? -0.06 : 0.06, 0] as [number, number, number]}
    />
  );
}

function Outlet({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh
        geometry={new THREE.BoxGeometry(0.11, 0.11, 0.018)}
        material={new THREE.MeshStandardMaterial({ color: 0x0a0a0f, roughness: 0.8, metalness: 0.1 })}
      />
      {[-1, 1].map(x => (
        <mesh
          key={x}
          geometry={new THREE.CylinderGeometry(0.016, 0.016, 0.028, 12)}
          material={new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.5, metalness: 0.3 })}
          position={[x * 0.035, 0, 0.022]}
        />
      ))}
    </group>
  );
}

function AmbientParticles() {
  const particlesRef = useRef<THREE.Points | null>(null);

  useFrame((state, delta) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array;
      const colors = particlesRef.current.geometry.attributes.color.array;
      const sizes = particlesRef.current.geometry.attributes.size.array;
      const count = positions.length / 3;
      
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] -= delta * 0.015;
        if (positions[i * 3 + 1] < -2.5) {
          positions[i * 3 + 1] = 4.5;
          positions[i * 3] = (Math.random() - 0.5) * 10;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        positions[i * 3] += (Math.random() - 0.5) * 0.0015;
        positions[i * 3 + 2] += (Math.random() - 0.5) * 0.0015;
        
        const hue = 0.35 + Math.sin(state.clock.getElapsedTime() * 0.12 + i * 0.01) * 0.07;
        const c = new THREE.Color().setHSL(hue, 0.65, 0.5);
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
        
        sizes[i] = Math.sin(state.clock.getElapsedTime() * 1.2 + i) * 0.006 + 0.018;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
      particlesRef.current.geometry.attributes.color.needsUpdate = true;
      particlesRef.current.geometry.attributes.size.needsUpdate = true;
    }
  });

  const geometry = useMemo(() => {
    const count = 350;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7 + 0.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      const hue = 0.35 + Math.random() * 0.12;
      const color = new THREE.Color().setHSL(hue, 0.65, 0.5);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 0.025 + 0.008;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));
    return geo;
  }, []);

  return (
    <points
      ref={particlesRef}
      geometry={geometry}
      material={new THREE.PointsMaterial({
        size: 0.022,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })}
    />
  );
}

function PostProcessing() {
  const prefersReduced = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
  if (prefersReduced) return null;

  return (
    <EffectComposer>
      <Bloom luminanceThreshold={0.82} intensity={0.3} radius={0.35} />
      <ChromaticAberration offset={[0.001, 0.001]} />
      <Noise opacity={0.008} />
      <Vignette offset={0.28} darkness={0.35} />
      <DepthOfField focusDistance={5.2} focalLength={0.035} bokehScale={1.2} height={480} />
    </EffectComposer>
  );
}

function HackerCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cameraTarget, setCameraTarget] = useState(new THREE.Vector3(0, 1.1, 2.8));
  const { camera } = useThree();

  useEffect(() => { 
    if (!containerRef.current) return; 
    const ro = new ResizeObserver(() => {});
    ro.observe(containerRef.current); 
    return () => ro.disconnect(); 
  }, []);

  useFrame(() => {
    // Smooth camera damping to target
    camera.position.lerp(new THREE.Vector3(
      Math.sin(cameraTarget.x * 0.3) * 0.8,
      cameraTarget.y,
      cameraTarget.z
    ), 0.05);
    camera.lookAt(0, 1.1, 2.5);
  });

  return (
    <div ref={containerRef} className="relative w-full h-full" onMouseMove={(e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setCameraTarget(prev => new THREE.Vector3(
        THREE.MathUtils.clamp(prev.x + x * 0.15, -0.8, 0.8),
        THREE.MathUtils.clamp(prev.y - y * 0.1, 0.8, 1.4),
        THREE.MathUtils.clamp(prev.z + Math.abs(x) * 0.05, 2.5, 3.5)
      ));
    }}>
      <Canvas className="absolute inset-0" camera={{ position: [0, 1.1, 3.2], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: false, logarithmicDepthBuffer: true }} style={{ touchAction: "none" }} shadows>
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#000000", 2.5, 14]} />
        
        {/* Lighting - balanced, realistic */}
        <ambientLight color={0x121218} intensity={0.4} />
        
        {/* Key light - warm */}
        <directionalLight 
          position={[5, 7, 3]} 
          color={0x00ff88} 
          intensity={0.22} 
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={22}
          shadow-camera-left={-7}
          shadow-camera-right={7}
          shadow-camera-top={7}
          shadow-camera-bottom={-7}
          shadow-bias={-0.0003}
        />
        
        {/* Fill light - cool */}
        <directionalLight 
          position={[-5, 5, -4]} 
          color={0x0066cc} 
          intensity={0.15} 
        />
        
        {/* Monitor glow lights */}
        <pointLight position={[0, 2.4, -1.2]} color={0xffaa00} intensity={0.35} distance={7} decay={2} />
        <pointLight position={[-2.8, 1.9, 0.3]} color={0x00ff88} intensity={0.2} distance={6} decay={2} />
        <pointLight position={[2.8, 1.9, 0.3]} color={0x0066cc} intensity={0.2} distance={6} decay={2} />
        
        {/* Desk area lights */}
        <rectAreaLight position={[-2.2, 2.1, 0.8]} color={0x00ff88} intensity={2.5} width={1.8} height={0.8} />
        <rectAreaLight position={[2.2, 2.1, 0.8]} color={0x0066cc} intensity={1.8} width={1.8} height={0.8} />
        <rectAreaLight position={[0, 2.5, 1.5]} color={0xffaa00} intensity={1.5} width={1.2} height={0.6} />
        
        {/* Subtle rim light behind avatar */}
        <pointLight position={[0, 1.5, 3.8]} color={0x00ff88} intensity={0.15} distance={4} decay={2} />
        
        <HackerWorkstation />
        <PostProcessing />
      </Canvas>
    </div>
  );
}

export function HeroBackground() {
  const prefersReducedMotion = typeof window !== "undefined" 
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches 
    : false;

  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0510] to-black" />
    );
  }

  return <Suspense fallback={<div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0510] to-black" />}><HackerCanvas /></Suspense>;
}