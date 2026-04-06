'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Trail, Sphere, Torus, Line } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Atom ─────────────────────────────────────────────────── */
function Nucleus() {
  const ref = useRef();
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.5;
  });
  return (
    <group ref={ref}>
      {[...Array(6)].map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5,
          ]}
        >
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#ef4444' : '#94a3b8'}
            emissive={i % 2 === 0 ? '#ef4444' : '#475569'}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

function ElectronOrbit({ radius, speed, color, tilt }) {
  const electronRef = useRef();
  const angle = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    angle.current += delta * speed;
    electronRef.current.position.x = Math.cos(angle.current) * radius;
    electronRef.current.position.z = Math.sin(angle.current) * radius;
  });

  return (
    <group rotation={[tilt, 0, 0]}>
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.01, 8, 80]} />
        <meshStandardMaterial color={color} transparent opacity={0.3} />
      </mesh>
      {/* Electron */}
      <mesh ref={electronRef}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

function AtomScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#60a5fa" />
      <pointLight position={[-5, -5, -5]} intensity={0.8} color="#a78bfa" />
      <Nucleus />
      <ElectronOrbit radius={1.2} speed={2.5} color="#60a5fa" tilt={0} />
      <ElectronOrbit radius={1.8} speed={1.8} color="#a78bfa" tilt={Math.PI / 3} />
      <ElectronOrbit radius={2.4} speed={1.2} color="#34d399" tilt={Math.PI / 5} />
      <Stars radius={30} depth={10} count={500} factor={2} />
    </>
  );
}

/* ─── Solar System ─────────────────────────────────────────── */
const PLANETS = [
  { r: 1.4, size: 0.08, color: '#a3a3a3', speed: 4.7, name: 'Mercury' },
  { r: 2.0, size: 0.13, color: '#f59e0b', speed: 3.5, name: 'Venus' },
  { r: 2.8, size: 0.14, color: '#3b82f6', speed: 2.9, name: 'Earth' },
  { r: 3.6, size: 0.10, color: '#ef4444', speed: 2.4, name: 'Mars' },
  { r: 5.0, size: 0.3,  color: '#d97706', speed: 1.3, name: 'Jupiter' },
  { r: 6.5, size: 0.24, color: '#eab308', speed: 0.9, name: 'Saturn' },
];

function Planet({ r, size, color, speed }) {
  const ref = useRef();
  const angle = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    angle.current += delta * speed * 0.15;
    ref.current.position.x = Math.cos(angle.current) * r;
    ref.current.position.z = Math.sin(angle.current) * r;
    ref.current.rotation.y += delta * 0.5;
  });

  return (
    <>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r, 0.01, 8, 100]} />
        <meshStandardMaterial color={color} transparent opacity={0.15} />
      </mesh>
      <mesh ref={ref}>
        <sphereGeometry args={[size, 20, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </>
  );
}

function SolarScene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={3} color="#fbbf24" distance={20} />
      {/* Sun */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1} />
      </mesh>
      {PLANETS.map((p) => (
        <Planet key={p.name} {...p} />
      ))}
      <Stars radius={40} depth={15} count={800} factor={2} />
    </>
  );
}

/* ─── DNA Helix ─────────────────────────────────────────────── */
function DNAScene() {
  const groupRef = useRef();

  useFrame((_, delta) => {
    groupRef.current.rotation.y += delta * 0.4;
  });

  const { strand1, strand2, rungs } = useMemo(() => {
    const s1 = [];
    const s2 = [];
    const rungs = [];
    const count = 20;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 4;
      const y = i * 0.25 - 2.5;
      const x1 = Math.cos(t) * 0.8;
      const z1 = Math.sin(t) * 0.8;
      const x2 = Math.cos(t + Math.PI) * 0.8;
      const z2 = Math.sin(t + Math.PI) * 0.8;
      s1.push(new THREE.Vector3(x1, y, z1));
      s2.push(new THREE.Vector3(x2, y, z2));
      if (i % 2 === 0) {
        rungs.push({ from: new THREE.Vector3(x1, y, z1), to: new THREE.Vector3(x2, y, z2) });
      }
    }
    return { strand1: s1, strand2: s2, rungs };
  }, []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#a78bfa" />
      <pointLight position={[-3, -3, -3]} intensity={1} color="#34d399" />
      <group ref={groupRef}>
        {/* Strands as line of spheres */}
        {strand1.map((pos, i) => (
          <mesh key={`s1-${i}`} position={pos}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={0.4} />
          </mesh>
        ))}
        {strand2.map((pos, i) => (
          <mesh key={`s2-${i}`} position={pos}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={0.4} />
          </mesh>
        ))}
        {/* Rungs connecting the strands */}
        {rungs.map(({ from, to }, i) => {
          const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
          const dir = new THREE.Vector3().subVectors(to, from).normalize();
          const len = new THREE.Vector3().subVectors(to, from).length();
          // Rotate the Y-axis cylinder to align with the rung direction
          const up = new THREE.Vector3(0, 1, 0);
          const quaternion = new THREE.Quaternion().setFromUnitVectors(up, dir);
          const euler = new THREE.Euler().setFromQuaternion(quaternion);
          return (
            <mesh key={`rung-${i}`} position={mid} rotation={[euler.x, euler.y, euler.z]}>
              <cylinderGeometry args={[0.03, 0.03, len, 8]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#f59e0b' : '#ec4899'}
                emissive={i % 2 === 0 ? '#f59e0b' : '#ec4899'}
                emissiveIntensity={0.3}
              />
            </mesh>
          );
        })}
      </group>
      <Stars radius={30} count={400} factor={2} />
    </>
  );
}

/* ─── Neural Network ─────────────────────────────────────────── */
function NeuralScene() {
  const groupRef = useRef();
  const layers = useMemo(() => [3, 5, 5, 3], []);

  const nodes = useMemo(() => {
    return layers.flatMap((count, li) =>
      Array.from({ length: count }, (_, ni) => ({
        x: (li - (layers.length - 1) / 2) * 1.5,
        y: (ni - (count - 1) / 2) * 0.8,
        z: 0,
        layer: li,
        idx: ni,
      })),
    );
  }, [layers]);

  const pulseRef = useRef({});

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.2) * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 5]} intensity={2} color="#a78bfa" />
      <pointLight position={[0, -5, -5]} intensity={1} color="#60a5fa" />
      <group ref={groupRef}>
        {nodes.map((n, i) => (
          <mesh key={i} position={[n.x, n.y, n.z]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color={n.layer === 0 ? '#60a5fa' : n.layer === layers.length - 1 ? '#34d399' : '#a78bfa'}
              emissive={n.layer === 0 ? '#60a5fa' : n.layer === layers.length - 1 ? '#34d399' : '#a78bfa'}
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}
        {/* Connections */}
        {layers.slice(0, -1).flatMap((fromCount, li) =>
          Array.from({ length: fromCount }, (_, fi) =>
            Array.from({ length: layers[li + 1] }, (_, ti) => {
              const from = nodes.find((n) => n.layer === li && n.idx === fi);
              const to = nodes.find((n) => n.layer === li + 1 && n.idx === ti);
              if (!from || !to) return null;
              const mid = {
                x: (from.x + to.x) / 2,
                y: (from.y + to.y) / 2,
                z: 0,
              };
              const dir = { x: to.x - from.x, y: to.y - from.y, z: 0 };
              const len = Math.sqrt(dir.x ** 2 + dir.y ** 2);
              // Cylinder default is along Y; rotate so it aligns with the XY connection direction
              const angle = Math.atan2(dir.y, dir.x);
              return (
                <mesh
                  key={`conn-${li}-${fi}-${ti}`}
                  position={[mid.x, mid.y, mid.z]}
                  rotation={[0, 0, angle - Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.01, 0.01, len, 4]} />
                  <meshStandardMaterial
                    color="#475569"
                    transparent
                    opacity={0.4}
                  />
                </mesh>
              );
            }),
          ),
        )}
      </group>
      <Stars radius={30} count={400} factor={2} />
    </>
  );
}

/* ─── Sound Wave ─────────────────────────────────────────────── */
function WaveScene() {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const offset = i * 0.3;
      child.scale.y = 1 + Math.sin(t * 3 + offset) * 0.8;
      child.position.y = Math.sin(t * 3 + offset) * 0.3;
    });
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 5, 5]} intensity={2} color="#f97316" />
      <group ref={groupRef}>
        {Array.from({ length: 24 }, (_, i) => {
          const x = (i - 12) * 0.4;
          const hue = i / 24;
          return (
            <mesh key={i} position={[x, 0, 0]}>
              <boxGeometry args={[0.15, 0.8, 0.15]} />
              <meshStandardMaterial
                color={new THREE.Color().setHSL(hue, 0.8, 0.6)}
                emissive={new THREE.Color().setHSL(hue, 0.8, 0.3)}
                emissiveIntensity={0.4}
              />
            </mesh>
          );
        })}
      </group>
      <Stars radius={30} count={400} factor={2} />
    </>
  );
}

/* ─── Crystal Lattice ─────────────────────────────────────────── */
function CrystalScene() {
  const groupRef = useRef();

  useFrame((_, delta) => {
    groupRef.current.rotation.y += delta * 0.3;
    groupRef.current.rotation.x += delta * 0.15;
  });

  const points = useMemo(() => {
    const pts = [];
    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++)
        for (let z = -1; z <= 1; z++)
          pts.push([x * 1.2, y * 1.2, z * 1.2]);
    return pts;
  }, []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={2} color="#60a5fa" />
      <pointLight position={[-4, -4, -4]} intensity={1.5} color="#f0abfc" />
      <group ref={groupRef}>
        {points.map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <octahedronGeometry args={[0.15]} />
            <meshStandardMaterial
              color={(x + y + z) % 2 === 0 ? '#60a5fa' : '#f0abfc'}
              emissive={(x + y + z) % 2 === 0 ? '#60a5fa' : '#f0abfc'}
              emissiveIntensity={0.3}
              transparent
              opacity={0.85}
            />
          </mesh>
        ))}
        {/* Connecting rods along axes */}
        {[-1, 0, 1].flatMap((y) =>
          [-1, 0, 1].flatMap((z) =>
            [-1, 0].map((x) => (
              <mesh key={`rx-${x}-${y}-${z}`} position={[(x + 0.5) * 1.2, y * 1.2, z * 1.2]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.02, 0.02, 1.2, 6]} />
                <meshStandardMaterial color="#475569" transparent opacity={0.5} />
              </mesh>
            )),
          ),
        )}
      </group>
      <Stars radius={30} count={400} factor={2} />
    </>
  );
}

/* ─── Main Scene3D Component ──────────────────────────────────── */
const SCENES = {
  atom: AtomScene,
  solar: SolarScene,
  dna: DNAScene,
  network: NeuralScene,
  wave: WaveScene,
  crystal: CrystalScene,
};

export default function Scene3D({ topic }) {
  const SceneComponent = SCENES[topic] || AtomScene;

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 60 }}
      style={{ background: 'transparent' }}
      gl={{ antialias: true, alpha: true }}
    >
      <SceneComponent />
      <OrbitControls
        enablePan={false}
        enableZoom
        enableRotate
        autoRotate={false}
        zoomSpeed={0.5}
        minDistance={3}
        maxDistance={15}
      />
    </Canvas>
  );
}
