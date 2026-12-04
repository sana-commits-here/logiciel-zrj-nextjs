'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Home hero 3D scene: "chaos to clarity" as a sculpture of data.
 * About 1,300 bars fly in from a scattered cloud and lock into an ordered grid that breathes like a
 * live chart. The grid rises and turns lime around the pointer, a click sends a shockwave through
 * it, the camera follows the mouse, and scrolling tilts the grid away and scatters it again.
 * Loaded lazily on capable desktop devices; the hero's CSS gradient is the fallback underneath.
 */

const COLS = 46;
const ROWS = 26;
const GAP = 0.44;
const N = COLS * ROWS;

const INK = new THREE.Color('#3b3730');
const INK_LIGHT = new THREE.Color('#57534e');
const LIME = new THREE.Color('#a2c548');
const BG = new THREE.Color('#1a1815');

type Shared = {
  ndc: THREE.Vector2; // pointer in normalised device coordinates
  active: boolean; // pointer is over the hero
  ripples: { x: number; z: number; t: number }[];
  time: number; // scene clock, advanced once per frame by Clock
};

const smooth = (x: number) => x * x * (3 - 2 * x);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

function Bars({ get, rtl }: { get: () => Shared; rtl: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const { camera, size } = useThree();

  // Per-bar constants: home position on the grid, a random start in the "chaos" cloud, and a seed.
  const data = useMemo(() => {
    const home = new Float32Array(N * 2);
    const start = new Float32Array(N * 3);
    const spin = new Float32Array(N * 3);
    const seed = new Float32Array(N);
    let i = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++, i++) {
        home[i * 2] = (c - (COLS - 1) / 2) * GAP;
        home[i * 2 + 1] = (r - (ROWS - 1) / 2) * GAP;
        // The cloud hangs above and behind the grid, away from the camera and the headline.
        start[i * 3] = (Math.random() - 0.5) * 30;
        start[i * 3 + 1] = 3 + Math.random() * 9;
        start[i * 3 + 2] = -6 - Math.random() * 12;
        spin[i * 3] = (Math.random() - 0.5) * 8;
        spin[i * 3 + 1] = (Math.random() - 0.5) * 8;
        spin[i * 3 + 2] = (Math.random() - 0.5) * 8;
        seed[i] = Math.random();
      }
    }
    return { home, start, spin, seed };
  }, []);

  const tmp = useMemo(
    () => ({
      o: new THREE.Object3D(),
      c: new THREE.Color(),
      ray: new THREE.Raycaster(),
      plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
      hit: new THREE.Vector3(),
      focus: new THREE.Vector3(3, 0, 0),
      lookAt: new THREE.Vector3(),
      intro: 0,
      strength: 0,
    }),
    [],
  );

  useEffect(() => {
    // Colour buffer must exist before the first frame.
    const m = mesh.current;
    if (!m) return;
    for (let i = 0; i < N; i++) m.setColorAt(i, INK);
  }, []);

  useFrame((_, rawDelta) => {
    const m = mesh.current;
    const s = get();
    if (!m || !s) return;
    const delta = Math.min(rawDelta, 0.05);
    tmp.intro = Math.min(1, tmp.intro + delta / 2.6);
    const t = s.time;
    const side = rtl ? -1 : 1;

    // Scroll progress through the hero (0 at the top, 1 one screen down).
    const scroll = clamp01(window.scrollY / Math.max(1, window.innerHeight));

    // Camera: follows the pointer a little, rises and tilts away with scroll.
    const cx = s.ndc.x * 1.6 + side * 1.2;
    const cy = 6.2 + s.ndc.y * 0.9 + scroll * 5;
    const cz = 11 - scroll * 3;
    camera.position.x += (cx - camera.position.x) * 0.05;
    camera.position.y += (cy - camera.position.y) * 0.05;
    camera.position.z += (cz - camera.position.z) * 0.05;
    tmp.lookAt.set(side * 1.6, scroll * -2, 0);
    camera.lookAt(tmp.lookAt);

    // Where the pointer meets the floor of the grid.
    tmp.ray.setFromCamera(s.ndc, camera);
    if (s.active && tmp.ray.ray.intersectPlane(tmp.plane, tmp.hit)) {
      tmp.focus.lerp(tmp.hit, 0.12);
      tmp.strength += (1 - tmp.strength) * 0.08;
    } else {
      // Idle: the highlight drifts by itself so the scene never stands still.
      tmp.hit.set(Math.sin(t * 0.35) * 5 + side * 2, 0, Math.cos(t * 0.27) * 2.5);
      tmp.focus.lerp(tmp.hit, 0.02);
      tmp.strength += (0.55 - tmp.strength) * 0.03;
    }
    if (light.current) light.current.position.set(tmp.focus.x, 2.4, tmp.focus.z);

    s.ripples = s.ripples.filter((r) => t - r.t < 3);

    const { home, start, spin, seed } = data;
    for (let i = 0; i < N; i++) {
      const hx = home[i * 2];
      const hz = home[i * 2 + 1];
      // Bars nearer the centre arrive first.
      const d0 = Math.hypot(hx, hz) / 10;
      const k = smooth(clamp01(tmp.intro * 1.7 - d0 * 0.7));

      // The live "chart": two slow travelling waves.
      const wave = Math.sin(hx * 0.42 + t * 0.9) * Math.cos(hz * 0.5 - t * 0.6) * 0.5 + 0.5;
      let h = 0.12 + wave * wave * 1.1 + seed[i] * 0.12;

      // Pointer: bars rise around it.
      const dx = hx - tmp.focus.x;
      const dz = hz - tmp.focus.z;
      const bump = Math.exp(-(dx * dx + dz * dz) / 2.6) * tmp.strength;
      h += bump * 2.6;

      // Click shockwaves.
      let ring = 0;
      for (const r of s.ripples) {
        const age = t - r.t;
        const dist = Math.hypot(hx - r.x, hz - r.z);
        const front = dist - age * 7;
        ring += Math.exp(-front * front * 1.4) * Math.exp(-age * 1.3) * 1.1;
      }
      h += ring;

      // Scroll: bars lift off and scatter again.
      const lift = scroll * scroll * (2 + seed[i] * 7);

      const x = start[i * 3] + (hx - start[i * 3]) * k;
      const z = start[i * 3 + 2] + (hz - start[i * 3 + 2]) * k;
      const yHome = h / 2 + lift;
      const y = start[i * 3 + 1] + (yHome - start[i * 3 + 1]) * k;
      const unk = 1 - k + scroll * scroll * 0.6;
      tmp.o.position.set(x, y, z);
      tmp.o.rotation.set(spin[i * 3] * unk, spin[i * 3 + 1] * unk + t * 0.2 * (1 - k), spin[i * 3 + 2] * unk);
      tmp.o.scale.set(1, Math.max(0.05, h * k + (1 - k) * 0.3), 1);
      tmp.o.updateMatrix();
      m.setMatrixAt(i, tmp.o.matrix);

      const heat = clamp01(bump * 1.1 + ring * 0.8 + (wave - 0.75) * 0.8) * k;
      tmp.c.copy(INK).lerp(INK_LIGHT, wave * 0.6).lerp(LIME, heat);
      m.setColorAt(i, tmp.c);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  // Keep the camera aspect correct on resize (R3F does this, but the look-at target depends on it).
  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) camera.fov = size.width < 1200 ? 44 : 38;
    camera.updateProjectionMatrix();
  }, [camera, size.width]);

  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, N]} frustumCulled={false}>
        <boxGeometry args={[0.3, 1, 0.3]} />
        <meshStandardMaterial roughness={0.42} metalness={0.25} />
      </instancedMesh>
      <pointLight ref={light} color={LIME} intensity={22} distance={9} decay={1.6} />
    </>
  );
}

export default function HeroCanvas() {
  const wrap = useRef<HTMLDivElement>(null);
  const shared = useRef<Shared>({ ndc: new THREE.Vector2(0.4, 0), active: false, ripples: [], time: 0 });
  const getShared = useCallback(() => shared.current, []);
  const [visible, setVisible] = useState(true);
  const [rtl] = useState(() => typeof document !== 'undefined' && document.documentElement.dir === 'rtl');

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const section = el.closest('section') ?? el;
    const toNdc = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      shared.current.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const move = (e: PointerEvent) => {
      toNdc(e);
      shared.current.active = true;
    };
    const leave = () => {
      shared.current.active = false;
    };
    const down = (e: PointerEvent) => {
      // Ignore clicks on links and buttons: those navigate.
      if ((e.target as Element).closest('a, button')) return;
      toNdc(e);
      shared.current.ripples.push({ x: NaN, z: NaN, t: -1 });
    };
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    section.addEventListener('pointermove', move as EventListener);
    section.addEventListener('pointerleave', leave);
    section.addEventListener('pointerdown', down as EventListener);
    return () => {
      io.disconnect();
      section.removeEventListener('pointermove', move as EventListener);
      section.removeEventListener('pointerleave', leave);
      section.removeEventListener('pointerdown', down as EventListener);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        camera={{ position: [1.2, 6.2, 11], fov: 38, near: 0.1, far: 60 }}
      >
        <color attach="background" args={[BG]} />
        <fog attach="fog" args={[BG, 10, 26]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[-6, 10, 4]} intensity={1.4} color="#f5f1e8" />
        <directionalLight position={[8, 3, -6]} intensity={0.8} color={LIME} />
        <Clock get={getShared} />
        <Bars get={getShared} rtl={rtl} />
      </Canvas>
    </div>
  );
}

/** Advances the scene clock and turns pending clicks (queued as NaN) into ripple origins on the grid. */
function Clock({ get }: { get: () => Shared }) {
  const { camera } = useThree();
  const tmp = useMemo(() => ({ ray: new THREE.Raycaster(), plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit: new THREE.Vector3() }), []);
  useFrame((_, delta) => {
    const s = get();
    if (!s) return;
    s.time += Math.min(delta, 0.05);
    for (const r of s.ripples) {
      if (!Number.isNaN(r.x)) continue;
      tmp.ray.setFromCamera(s.ndc, camera);
      if (tmp.ray.ray.intersectPlane(tmp.plane, tmp.hit)) {
        r.x = tmp.hit.x;
        r.z = tmp.hit.z;
      } else {
        r.x = 0;
        r.z = 0;
      }
      r.t = s.time;
    }
  }, -1);
  return null;
}
