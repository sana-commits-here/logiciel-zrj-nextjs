'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { IMAGES, MAP_COORDS } from '@/content/site';

/**
 * Interactive 3D globe for the contact page. The continents are the dots of the site's own world
 * map (public/images/general/world-dots.svg), placed on a sphere; markers sit at the real latitude
 * and longitude of each location, and arcs fly out from the Montréal head office.
 * Drag to spin it; hovering a marker or a location card turns the globe to that city.
 */

const LIME = new THREE.Color('#a2c548');

// The dot map is an equirectangular grid: 3.449 px per degree, longitude 0 at x = 465.5,
// the equator at y = 248.4 (fitted to the seven known locations; every one lands within 0.1%).
const PX_PER_DEG = 3.449;
const LON0_X = 465.5;
const LAT0_Y = 248.4;

const toVec = (lat: number, lon: number, r = 1) => {
  const la = THREE.MathUtils.degToRad(lat);
  const lo = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(Math.cos(la) * Math.sin(lo) * r, Math.sin(la) * r, Math.cos(la) * Math.cos(lo) * r);
};

function useLandDots() {
  const [positions, setPositions] = useState<Float32Array | null>(null);
  useEffect(() => {
    let alive = true;
    fetch(IMAGES.worldDots.src)
      .then((r) => r.text())
      .then((svg) => {
        const out: number[] = [];
        for (const m of svg.matchAll(/M([\d.]+) ([\d.]+)h0/g)) {
          const lon = (Number(m[1]) - LON0_X) / PX_PER_DEG;
          const lat = (LAT0_Y - Number(m[2])) / PX_PER_DEG;
          const v = toVec(lat, lon, 1.002);
          out.push(v.x, v.y, v.z);
        }
        if (alive) setPositions(new Float32Array(out));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return positions;
}

/** Great-circle arc lifted off the surface, as a line that draws itself in. */
function makeArc(a: THREE.Vector3, b: THREE.Vector3) {
  const angle = a.angleTo(b);
  const lift = 0.08 + angle * 0.22;
  const pts: THREE.Vector3[] = [];
  const SEG = 64;
  for (let i = 0; i <= SEG; i++) {
    const t = i / SEG;
    const p = new THREE.Vector3().copy(a).lerp(b, t).normalize();
    // slerp-ish: lerp+normalize is close enough for these distances, then lift
    pts.push(p.multiplyScalar(1 + Math.sin(Math.PI * t) * lift));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  geo.setDrawRange(0, 0);
  const mat = new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.55 });
  return { line: new THREE.Line(geo, mat), count: pts.length };
}

const ATMOS_VERT = /* glsl */ `
varying vec3 vN;
void main() {
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const ATMOS_FRAG = /* glsl */ `
varying vec3 vN;
uniform vec3 uColor;
void main() {
  float i = pow(0.72 - dot(vN, vec3(0.0, 0.0, 1.0)), 3.0);
  gl_FragColor = vec4(uColor, 1.0) * i;
}`;

type Props = {
  ids: string[];
  hq: string;
  active: string | null;
  onActive: (id: string | null) => void;
};

function Scene({ ids, hq, active, onActive, getDrag }: Props & { getDrag: () => { dx: number; dy: number; dragging: boolean } }) {
  const group = useRef<THREE.Group>(null);
  const dots = useLandDots();
  const motion = useRef({ t: 0, draw: 0, rotX: 0.5, rotY: 0.6 });
  const markerRefs = useRef<Record<string, THREE.Mesh | null>>({});
  const ring = useRef<THREE.Mesh>(null);

  const arcs = useMemo(() => {
    const h = MAP_COORDS[hq];
    const a = toVec(h.lat, h.lon);
    return ids.filter((id) => id !== hq && MAP_COORDS[id]).map((id) => ({ id, ...makeArc(a, toVec(MAP_COORDS[id].lat, MAP_COORDS[id].lon)) }));
  }, [ids, hq]);

  useEffect(
    () => () =>
      arcs.forEach((a) => {
        a.line.geometry.dispose();
        (a.line.material as THREE.Material).dispose();
      }),
    [arcs],
  );

  const atmosUniforms = useMemo(() => ({ uColor: { value: LIME.clone().multiplyScalar(0.55) } }), []);

  useFrame((_, rawDelta) => {
    const g = group.current;
    if (!g) return;
    const delta = Math.min(rawDelta, 0.05);
    const state = motion.current;
    state.t += delta;
    state.draw = Math.min(1, state.draw + delta * 0.6);
    const drag = getDrag();

    // Target orientation: the active city faces the viewer; otherwise a slow sway over the Atlantic.
    let tx: number;
    let ty: number;
    const c = active ? MAP_COORDS[active] : null;
    if (c) {
      tx = THREE.MathUtils.degToRad(c.lat * 0.8);
      ty = -THREE.MathUtils.degToRad(c.lon);
    } else {
      tx = THREE.MathUtils.degToRad(18);
      ty = -THREE.MathUtils.degToRad(-30 + Math.sin(state.t * 0.12) * 45);
    }
    if (drag.dragging) {
      state.rotY += drag.dx;
      state.rotX = THREE.MathUtils.clamp(state.rotX + drag.dy, -1.1, 1.1);
    } else {
      // Ease the shortest way round toward the target.
      let d = ty - state.rotY;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      state.rotY += d * (c ? 0.08 : 0.02);
      state.rotX += (tx - state.rotX) * (c ? 0.08 : 0.02);
    }
    g.rotation.set(state.rotX, state.rotY, 0);

    arcs.forEach((a) => a.line.geometry.setDrawRange(0, Math.floor(a.count * state.draw)));
    arcs.forEach((a) => ((a.line.material as THREE.LineBasicMaterial).opacity = a.id === active ? 1 : 0.5));

    for (const id of ids) {
      const m = markerRefs.current[id];
      if (!m) continue;
      const target = id === active ? 2.2 : 1;
      m.scale.setScalar(m.scale.x + (target - m.scale.x) * 0.15);
    }
    if (ring.current) {
      const p = (state.t * 0.7) % 1;
      ring.current.scale.setScalar(1 + p * 2.2);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - p);
    }
  });

  const hqVec = toVec(MAP_COORDS[hq].lat, MAP_COORDS[hq].lon, 1.004);
  const hqQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), hqVec.clone().normalize());

  return (
    <group ref={group}>
      {/* Ocean */}
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color="#2f2b26" roughness={0.9} metalness={0.05} />
      </mesh>
      {/* Land: the site's world-map dots */}
      {dots && (
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dots, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#cbdf9a" size={0.022} sizeAttenuation transparent opacity={0.9} depthWrite={false} />
        </points>
      )}
      {arcs.map((a) => (
        <primitive key={a.id} object={a.line} />
      ))}
      {ids.map((id) => {
        const c = MAP_COORDS[id];
        if (!c) return null;
        const v = toVec(c.lat, c.lon, 1.01);
        return (
          <mesh
            key={id}
            ref={(m) => {
              markerRefs.current[id] = m;
            }}
            position={v}
            onPointerOver={(e: ThreeEvent<PointerEvent>) => {
              e.stopPropagation();
              onActive(id);
            }}
            onPointerOut={() => onActive(null)}
          >
            <sphereGeometry args={[id === hq ? 0.026 : 0.018, 16, 16]} />
            <meshBasicMaterial color={id === hq ? '#f5f1e8' : LIME} />
          </mesh>
        );
      })}
      {/* Pulse around the head office */}
      <mesh ref={ring} position={hqVec} quaternion={hqQuat}>
        <ringGeometry args={[0.03, 0.038, 40]} />
        <meshBasicMaterial color={LIME} transparent side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {/* Atmosphere glow */}
      <mesh scale={1.18}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial vertexShader={ATMOS_VERT} fragmentShader={ATMOS_FRAG} uniforms={atmosUniforms} blending={THREE.AdditiveBlending} side={THREE.BackSide} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function Globe(props: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const drag = useRef({ dx: 0, dy: 0, dragging: false, x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Drag deltas are consumed once per frame by the scene.
  const getDrag = () => {
    const d = drag.current;
    const out = { dx: d.dx, dy: d.dy, dragging: d.dragging };
    d.dx = 0;
    d.dy = 0;
    return out;
  };

  return (
    <div
      ref={wrap}
      className="relative aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={(e) => {
        drag.current.dragging = true;
        drag.current.x = e.clientX;
        drag.current.y = e.clientY;
        (e.target as Element).setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d.dragging) return;
        d.dx += (e.clientX - d.x) * 0.008;
        d.dy += (e.clientY - d.y) * 0.008;
        d.x = e.clientX;
        d.y = e.clientY;
      }}
      onPointerUp={() => (drag.current.dragging = false)}
      onPointerCancel={() => (drag.current.dragging = false)}
    >
      <Canvas frameloop={visible ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 3.1], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[-3, 2, 4]} intensity={1.6} color="#f5f1e8" />
        <directionalLight position={[3, -1, -2]} intensity={0.6} color={LIME} />
        <Scene {...props} getDrag={getDrag} />
      </Canvas>
    </div>
  );
}
