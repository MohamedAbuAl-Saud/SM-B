import React, { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotate3D(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate X
  const cy = Math.cos(rx);
  const sy = Math.sin(rx);
  const y1 = p.y * cy - p.z * sy;
  const z1 = p.y * sy + p.z * cy;

  // Rotate Y
  const cx = Math.cos(ry);
  const sx = Math.sin(ry);
  const x2 = p.x * cx + z1 * sx;
  const z2 = -p.x * sx + z1 * cx;

  // Rotate Z
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  const x3 = x2 * cz - y1 * sz;
  const y3 = x2 * sz + y1 * cz;

  return { x: x3, y: y3, z: z2 };
}

// 1. 3D Cybersecurity Shield Wireframe (extruded front + back faces)
const SHIELD_FRONT_OUTLINE: [number, number][] = [
  [0, -1.15],
  [0.88, -0.78],
  [0.82, 0.14],
  [0.45, 0.78],
  [0, 1.18],
  [-0.45, 0.78],
  [-0.82, 0.14],
  [-0.88, -0.78],
];
const SHIELD_INNER_CORE: [number, number][] = [
  [0, -0.62],
  [0.44, -0.36],
  [0.36, 0.2],
  [0, 0.65],
  [-0.36, 0.2],
  [-0.44, -0.36],
];
const SHIELD_VERTS: Vec3[] = [
  ...SHIELD_FRONT_OUTLINE.map(([x, y]) => ({ x, y, z: 0.22 })),
  ...SHIELD_FRONT_OUTLINE.map(([x, y]) => ({ x, y, z: -0.22 })),
  ...SHIELD_INNER_CORE.map(([x, y]) => ({ x, y, z: 0.34 })),
];
const SHIELD_EDGES: [number, number][] = [
  // Front perimeter
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): [number, number] => [i, (i + 1) % 8]),
  // Back perimeter
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): [number, number] => [i + 8, ((i + 1) % 8) + 8]),
  // Extrusion struts
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): [number, number] => [i, i + 8]),
  // Inner cyber core perimeter
  ...[0, 1, 2, 3, 4, 5].map((i): [number, number] => [16 + i, 16 + ((i + 1) % 6)]),
  // Core crosshairs
  [16, 19],
  [17, 21],
  [18, 20],
];

// 2. Unit Icosahedron + Inner Octahedron (Network Threat Mesh Node)
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_ICO_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 }, { x: 1, y: PHI, z: 0 }, { x: -1, y: -PHI, z: 0 }, { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI }, { x: 0, y: 1, z: PHI }, { x: 0, y: -1, z: -PHI }, { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 }, { x: PHI, y: 0, z: 1 }, { x: -PHI, y: 0, z: -1 }, { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});
const ICO_EDGES: [number, number][] = [
  [0, 1], [0, 5], [0, 7], [0, 10], [0, 11],
  [1, 5], [1, 7], [1, 8], [1, 9],
  [2, 3], [2, 4], [2, 6], [2, 10], [2, 11],
  [3, 4], [3, 6], [3, 8], [3, 9],
  [4, 5], [4, 9], [4, 11],
  [5, 9], [5, 11],
  [6, 7], [6, 8], [6, 10],
  [7, 8], [7, 10],
  [8, 9], [10, 11],
];
const ICO_FACES: [number, number, number][] = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

// 3. Nested Tesseract / Cryptographic Cube Matrix
const CUBE_BASE: Vec3[] = [
  { x: -1, y: -1, z: -1 }, { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 }, { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 }, { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 }, { x: -1, y: 1, z: 1 },
];
const TESSERACT_VERTS: Vec3[] = [
  ...CUBE_BASE,
  ...CUBE_BASE.map((v) => ({ x: v.x * 0.48, y: v.y * 0.48, z: v.z * 0.48 })),
];
const CUBE_EDGE_IDX: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];
const TESSERACT_EDGES: [number, number][] = [
  ...CUBE_EDGE_IDX,
  ...CUBE_EDGE_IDX.map(([a, b]): [number, number] => [a + 8, b + 8]),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): [number, number] => [i, i + 8]),
];

// 4. 3D Hexagonal Cyber Lock / Radar Ring
const HEX_RING_VERTS: Vec3[] = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  return { x: Math.cos(angle), y: Math.sin(angle) * 0.16, z: Math.sin(angle) };
});

export const Cyber3DBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isMobile = false;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scrollState = {
      targetProgress: 0,
      progress: 0,
      rawY: 0,
      smoothY: 0,
      velocity: 0,
    };

    // Sparse ambient 3D cyber lattice nodes
    const particles: Vec3[] = Array.from({ length: 30 }, (_, i) => ({
      x: ((i * 73) % 200) / 100 - 1,
      y: ((i * 137) % 200) / 100 - 1,
      z: ((i * 41) % 100) / 100 + 0.12,
    }));

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      pointer.targetX = (e.clientX / width - 0.5) * 2;
      pointer.targetY = (e.clientY / height - 0.5) * 2;
    };

    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollState.velocity = Math.max(-35, Math.min(35, y - scrollState.rawY));
      scrollState.rawY = y;
      scrollState.targetProgress = y / maxScroll;
    };

    handleResize();
    handleScroll();

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let rafId = 0;
    let startTime = performance.now();
    let paused = false;

    const project = (p: Vec3, cx: number, cy: number, fov: number, zDist: number) => {
      const z = p.z + zDist;
      if (z <= 0.1) return null;
      const scale = fov / z;
      return {
        x: cx + p.x * scale,
        y: cy + p.y * scale,
        z,
      };
    };

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      // Smooth scroll interpolation so 3D shapes glide effortlessly with scroll
      scrollState.progress += (scrollState.targetProgress - scrollState.progress) * 0.08;
      scrollState.smoothY += (scrollState.rawY - scrollState.smoothY) * 0.1;
      scrollState.velocity *= 0.9;

      const scrollAngle = scrollState.smoothY * 0.0022;
      const scrollNorm = scrollState.progress;

      // Pure jet-black canvas base
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const fov = Math.min(width, height) * 0.85;

      // 1. Scroll-Interactive 3D Cyber Matrix Grid (travels with scroll!)
      const gridCols = isMobile ? 10 : 16;
      const gridRows = isMobile ? 7 : 10;
      const gridWidth = isMobile ? 16 : 26;
      const gridTravel = ((elapsed * 0.55) + scrollState.smoothY * 0.0045) % 1;
      const horizonY = height * (0.52 - scrollNorm * 0.08) - pointer.y * 18;
      const vanishX = width * 0.5 + pointer.x * 26 + Math.sin(scrollAngle * 0.6) * 24;

      ctx.lineWidth = 1;
      for (let c = -gridCols / 2; c <= gridCols / 2; c++) {
        const worldX = (c / (gridCols / 2)) * (gridWidth / 2);
        const nearP = project({ x: worldX, y: 3.3, z: 1.5 }, vanishX, horizonY, fov, 0);
        const farP = project({ x: worldX, y: 3.3, z: 14 }, vanishX, horizonY, fov, 0);
        if (nearP && farP) {
          const centerProx = 1 - Math.min(1, Math.abs(c) / (gridCols / 2));
          ctx.strokeStyle = `rgba(255, 38, 56, ${(0.06 + centerProx * 0.1).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(farP.x, farP.y);
          ctx.lineTo(nearP.x, nearP.y);
          ctx.stroke();
        }
      }

      for (let r = 0; r < gridRows; r++) {
        const z = 1.6 + (r + (1 - (gridTravel < 0 ? gridTravel + 1 : gridTravel))) * 1.25;
        const leftP = project({ x: -gridWidth / 2, y: 3.3, z }, vanishX, horizonY, fov, 0);
        const rightP = project({ x: gridWidth / 2, y: 3.3, z }, vanishX, horizonY, fov, 0);
        if (leftP && rightP) {
          const depthAlpha = Math.max(0.02, (1 - (z - 1.6) / 13) * 0.17);
          ctx.strokeStyle = `rgba(255, 38, 56, ${depthAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(leftP.x, leftP.y);
          ctx.lineTo(rightP.x, rightP.y);
          ctx.stroke();
        }
      }

      // 2. 3D Cybersecurity Defense Shield (Top-Left / Mid-Left parallax with Scroll)
      const shieldX = (isMobile ? width * 0.22 : width * 0.17) + Math.sin(scrollAngle * 0.7) * 28 - pointer.x * 16;
      const shieldY = height * (0.28 + Math.sin(scrollNorm * Math.PI * 1.5) * 0.18) + pointer.y * 16;
      const shieldScale = isMobile ? 0.72 : 1.05;
      const projShield = SHIELD_VERTS.map((v) => {
        const rotated = rotate3D(
          { x: v.x * shieldScale, y: v.y * shieldScale, z: v.z * shieldScale },
          Math.sin(elapsed * 0.45) * 0.22 + pointer.y * 0.2,
          elapsed * 0.35 + scrollAngle * 1.4 + pointer.x * 0.3,
          Math.sin(scrollAngle * 0.5) * 0.12
        );
        return project(rotated, shieldX, shieldY, fov, 5.4);
      });

      for (let i = 0; i < SHIELD_EDGES.length; i++) {
        const [a, b] = SHIELD_EDGES[i];
        const pa = projShield[a];
        const pb = projShield[b];
        if (!pa || !pb) continue;
        const isCore = a >= 16;
        const isStrut = a < 8 && b >= 8 && b < 16;
        ctx.strokeStyle = isCore
          ? 'rgba(96, 165, 250, 0.34)'
          : isStrut
          ? 'rgba(59, 130, 246, 0.18)'
          : 'rgba(255, 38, 56, 0.34)';
        ctx.lineWidth = isCore ? 1 : 1.25;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // 3. 3D Threat Mesh Icosahedron + Dual Cyber Hex Rings (Right Quadrant)
      const icoX = (isMobile ? width * 0.76 : width * 0.8) + pointer.x * 26 - Math.cos(scrollAngle * 0.5) * 20;
      const icoY = height * (0.46 - scrollNorm * 0.12) + Math.sin(elapsed * 0.55) * 14 - pointer.y * 20;
      const icoScale = (isMobile ? 1.0 : 1.48) * (1 + Math.sin(scrollNorm * Math.PI) * 0.12);
      const rx1 = elapsed * 0.22 + scrollAngle * 1.1 + pointer.y * 0.25;
      const ry1 = elapsed * 0.32 + scrollAngle * 1.5 + pointer.x * 0.35;
      const rz1 = elapsed * 0.1 + scrollAngle * 0.4;

      const projIco = RAW_ICO_VERTS.map((v) => {
        const rotated = rotate3D({ x: v.x * icoScale, y: v.y * icoScale, z: v.z * icoScale }, rx1, ry1, rz1);
        return project(rotated, icoX, icoY, fov, 5.2);
      });

      // Shaded low-poly triangular facets
      for (let i = 0; i < ICO_FACES.length; i++) {
        const [a, b, c] = ICO_FACES[i];
        const pa = projIco[a];
        const pb = projIco[b];
        const pc = projIco[c];
        if (!pa || !pb || !pc) continue;
        const cross = (pb.x - pa.x) * (pc.y - pa.y) - (pb.y - pa.y) * (pc.x - pa.x);
        if (cross > 0) {
          ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 38, 56, 0.045)' : 'rgba(255, 255, 255, 0.015)';
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.lineTo(pc.x, pc.y);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.lineWidth = 1.15;
      for (let i = 0; i < ICO_EDGES.length; i++) {
        const [a, b] = ICO_EDGES[i];
        const pa = projIco[a];
        const pb = projIco[b];
        if (!pa || !pb) continue;
        const avgZ = (pa.z + pb.z) * 0.5;
        const alpha = Math.max(0.12, Math.min(0.45, (6.5 - avgZ) * 0.17));
        ctx.strokeStyle = `rgba(255, 38, 56, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Dual Counter-Rotating Cyber Radar Hex Rings around the Icosahedron
      const ringRadius = icoScale * 1.42;
      const projRing1 = HEX_RING_VERTS.map((v) => {
        const rotated = rotate3D(
          { x: v.x * ringRadius, y: v.y * ringRadius, z: v.z * ringRadius },
          0.62 + scrollAngle * 0.5,
          elapsed * 0.4 + scrollAngle * 1.2,
          0.35
        );
        return project(rotated, icoX, icoY, fov, 5.2);
      });
      const projRing2 = HEX_RING_VERTS.map((v) => {
        const rotated = rotate3D(
          { x: v.x * (ringRadius * 0.84), y: v.y * (ringRadius * 0.84), z: v.z * (ringRadius * 0.84) },
          -0.55 - scrollAngle * 0.4,
          -elapsed * 0.35 - scrollAngle,
          -0.45
        );
        return project(rotated, icoX, icoY, fov, 5.2);
      });

      [projRing1, projRing2].forEach((ring, idx) => {
        ctx.strokeStyle = idx === 0 ? 'rgba(255, 38, 56, 0.25)' : 'rgba(59, 130, 246, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < ring.length; i++) {
          const p = ring[i];
          if (!p) continue;
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.stroke();
      });

      // Vertex glow points on Icosahedron
      for (let i = 0; i < projIco.length; i++) {
        const p = projIco[i];
        if (!p) continue;
        ctx.fillStyle = p.z < 5.2 ? 'rgba(255, 255, 255, 0.7)' : 'rgba(255, 38, 56, 0.5)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z < 5.2 ? 2.1 : 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. 3D Cryptographic Tesseract Matrix (Lower-Left scrolling opposite)
      const tessX = (isMobile ? width * 0.24 : width * 0.2) - pointer.x * 16;
      const tessY = height * (0.76 - Math.cos(scrollNorm * Math.PI) * 0.08) + pointer.y * 14;
      const tessScale = isMobile ? 0.65 : 0.92;
      const projTess = TESSERACT_VERTS.map((v) => {
        const rotated = rotate3D(
          { x: v.x * tessScale, y: v.y * tessScale, z: v.z * tessScale },
          elapsed * 0.2 - scrollAngle * 1.1,
          elapsed * 0.26 + scrollAngle * 1.3 + pointer.x * 0.22,
          elapsed * 0.12
        );
        return project(rotated, tessX, tessY, fov, 5.6);
      });

      for (let i = 0; i < TESSERACT_EDGES.length; i++) {
        const [a, b] = TESSERACT_EDGES[i];
        const pa = projTess[a];
        const pb = projTess[b];
        if (!pa || !pb) continue;
        const isInner = a >= 8 && b >= 8;
        const isConnector = (a < 8 && b >= 8) || (a >= 8 && b < 8);
        ctx.strokeStyle = isInner
          ? 'rgba(255, 38, 56, 0.32)'
          : isConnector
          ? 'rgba(96, 165, 250, 0.2)'
          : 'rgba(255, 38, 56, 0.18)';
        ctx.lineWidth = isInner ? 1.1 : 0.9;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // 5. Scroll-Reactive 3D Depth Nodes
      const velBoost = scrollState.velocity * 0.0008;
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (!prefersReducedMotion) {
          pt.z -= 0.002 + velBoost;
          if (pt.z < 0.15) pt.z = 1.1;
          if (pt.z > 1.15) pt.z = 0.16;
        }
        const px = width * 0.5 + (pt.x * width * 0.6) / pt.z + pointer.x * 15;
        const py = height * 0.5 + (pt.y * height * 0.55) / pt.z + pointer.y * 15;
        if (px < 0 || px > width || py < 0 || py > height) continue;
        const alpha = Math.max(0.08, (1.1 - pt.z) * 0.45);
        ctx.fillStyle =
          i % 4 === 0
            ? `rgba(255, 38, 56, ${alpha.toFixed(2)})`
            : i % 4 === 1
            ? `rgba(96, 165, 250, ${(alpha * 0.85).toFixed(2)})`
            : `rgba(255, 255, 255, ${(alpha * 0.65).toFixed(2)})`;
        ctx.fillRect(px, py, 1.8, 1.8);
      }

      if (!prefersReducedMotion && !paused) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        paused = true;
        window.cancelAnimationFrame(rafId);
      } else {
        paused = false;
        startTime = performance.now();
        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ transform: 'translateZ(0)' }}
    />
  );
};
