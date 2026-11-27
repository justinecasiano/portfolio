import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { ThemeMode } from "@/hooks/useTheme";
import { AERO_PALETTES, type AeroPaletteId } from "@/data/palettes";

export interface ScrollStoryState {
  progress: number;
  heroPresence: number;
  stackHide: number;
  contactPresence: number;
}

export interface AeroCodeTileSceneProps {
  theme: ThemeMode;
  paletteId: AeroPaletteId;
  storyRef: React.MutableRefObject<ScrollStoryState>;
}

interface CodeSnippet {
  file: string;
  lang: string;
  lines: {
    tokens: {
      text: string;
      kind: "kw" | "fn" | "str" | "plain" | "comment" | "out";
    }[];
  }[];
}

const HERO_SNIPPETS: CodeSnippet[] = [
  {
    file: "hello.ts",
    lang: "TypeScript",
    lines: [
      { tokens: [{ text: "// TypeScript", kind: "comment" }] },
      {
        tokens: [
          { text: "const ", kind: "kw" },
          { text: "greet", kind: "fn" },
          { text: " = () =>", kind: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  console.", kind: "plain" },
          { text: "log", kind: "fn" },
          { text: "(", kind: "plain" },
          { text: '"Hello World, I\'m Tine"', kind: "str" },
          { text: ");", kind: "plain" },
        ],
      },
      { tokens: [{ text: "→ Hello World, I'm Tine", kind: "out" }] },
    ],
  },
  {
    file: "hello.py",
    lang: "Python",
    lines: [
      { tokens: [{ text: "# Python · AI & Automation", kind: "comment" }] },
      {
        tokens: [
          { text: "def ", kind: "kw" },
          { text: "hello", kind: "fn" },
          { text: "() -> None:", kind: "plain" },
        ],
      },
      {
        tokens: [
          { text: "    ", kind: "plain" },
          { text: "print", kind: "fn" },
          { text: "(", kind: "plain" },
          { text: '"Hello World, I\'m Tine"', kind: "str" },
          { text: ")", kind: "plain" },
        ],
      },
      { tokens: [{ text: "→ Hello World, I'm Tine", kind: "out" }] },
    ],
  },
  {
    file: "hello.sql",
    lang: "PostgreSQL",
    lines: [
      { tokens: [{ text: "-- PostgreSQL", kind: "comment" }] },
      {
        tokens: [
          { text: "SELECT ", kind: "kw" },
          { text: "'Hello World, I''m Tine'", kind: "str" },
        ],
      },
      {
        tokens: [
          { text: "AS ", kind: "kw" },
          { text: "intro", kind: "fn" },
          { text: ";", kind: "plain" },
        ],
      },
      { tokens: [{ text: "→ Hello World, I'm Tine", kind: "out" }] },
    ],
  },
  {
    file: "hello.tsx",
    lang: "React",
    lines: [
      { tokens: [{ text: "// React · Full-Stack UI", kind: "comment" }] },
      {
        tokens: [
          { text: "export default ", kind: "kw" },
          { text: "() => (", kind: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  <p>", kind: "fn" },
          { text: "Hello World, I'm Tine", kind: "str" },
          { text: "</p>", kind: "fn" },
        ],
      },
      { tokens: [{ text: "→ Hello World, I'm Tine", kind: "out" }] },
    ],
  },
];

const CONTACT_SNIPPETS: CodeSnippet[] = [
  {
    file: "connect.ts",
    lang: "Contact",
    lines: [
      { tokens: [{ text: "// Ready to collaborate", kind: "comment" }] },
      {
        tokens: [
          { text: "await ", kind: "kw" },
          { text: "connect", kind: "fn" },
          { text: "({", kind: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  to: ", kind: "plain" },
          { text: '"Tine"', kind: "str" },
          { text: ", reply: ", kind: "plain" },
          { text: '"< 24h"', kind: "str" },
          { text: " });", kind: "plain" },
        ],
      },
      { tokens: [{ text: "→ 200 OK · Let's ship it", kind: "out" }] },
    ],
  },
  {
    file: "ping.py",
    lang: "Python",
    lines: [
      { tokens: [{ text: "# Open to roles & builds", kind: "comment" }] },
      {
        tokens: [
          { text: "send_note", kind: "fn" },
          { text: "(to=", kind: "plain" },
          { text: '"Tine"', kind: "str" },
          { text: ",", kind: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  roles=", kind: "plain" },
          { text: '["Full-Stack", "AI"]', kind: "str" },
          { text: ")", kind: "plain" },
        ],
      },
      { tokens: [{ text: "→ Connected · Manila, PH", kind: "out" }] },
    ],
  },
];

// Ultra-crisp 2K (2048x1320) HiDPI drawing scaled cleanly at 2x logical coordinates
function drawCodeTexture(
  canvas: HTMLCanvasElement,
  snippet: CodeSnippet,
  isDark: boolean,
  paletteId: AeroPaletteId,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const pCode = AERO_PALETTES[paletteId].three.code;
  const w = 1024;
  const h = 660;
  ctx.save();
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const bg = ctx.createLinearGradient(0, 0, w, h);
  if (isDark) {
    bg.addColorStop(0, pCode.darkBg0);
    bg.addColorStop(1, pCode.darkBg1);
  } else {
    bg.addColorStop(0, "rgba(255, 255, 255, 0.85)");
    bg.addColorStop(1, pCode.lightBg1);
  }

  const r = 46;
  ctx.beginPath();
  ctx.roundRect(16, 16, w - 32, h - 32, r);
  ctx.fillStyle = bg;
  ctx.fill();

  // Top gloss dome highlight
  const gloss = ctx.createLinearGradient(0, 16, 0, h * 0.42);
  gloss.addColorStop(
    0,
    isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(255, 255, 255, 0.82)",
  );
  gloss.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.beginPath();
  ctx.roundRect(16, 16, w - 32, h * 0.42, [r, r, 12, 12]);
  ctx.fillStyle = gloss;
  ctx.fill();

  // Crisp inner hairline border
  ctx.beginPath();
  ctx.roundRect(16, 16, w - 32, h - 32, r);
  ctx.strokeStyle = isDark ? pCode.darkBorder : pCode.lightBorder;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Header divider line
  ctx.beginPath();
  ctx.moveTo(52, 132);
  ctx.lineTo(w - 52, 132);
  ctx.strokeStyle = isDark ? pCode.darkDivider : pCode.lightDivider;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Window status dots
  const dots = [
    { x: 74, c: pCode.dots[0] },
    { x: 108, c: pCode.dots[1] },
    { x: 142, c: pCode.dots[2] },
  ];
  dots.forEach((d) => {
    ctx.beginPath();
    ctx.arc(d.x, 80, 10, 0, Math.PI * 2);
    ctx.fillStyle = d.c;
    ctx.fill();
  });

  // Filename & language pill
  ctx.font = '600 28px "JetBrains Mono", Consolas, monospace';
  ctx.fillStyle = isDark ? pCode.darkSyntax.plain : pCode.lightSyntax.plain;
  ctx.fillText(snippet.file, 178, 90);

  ctx.font = '600 24px "JetBrains Mono", Consolas, monospace';
  const badgeW = ctx.measureText(snippet.lang).width + 38;
  ctx.beginPath();
  ctx.roundRect(w - 58 - badgeW, 54, badgeW, 48, 24);
  ctx.fillStyle = isDark ? pCode.darkBadgeBg : pCode.lightBadgeBg;
  ctx.fill();
  ctx.fillStyle = isDark ? pCode.darkBadgeText : pCode.lightBadgeText;
  ctx.fillText(snippet.lang, w - 58 - badgeW + 19, 87);

  const syntax = isDark ? pCode.darkSyntax : pCode.lightSyntax;

  let y = 226;
  const lineGap = 96;

  snippet.lines.forEach((line, idx) => {
    ctx.font = '500 26px "JetBrains Mono", Consolas, monospace';
    ctx.fillStyle = isDark
      ? "rgba(220, 232, 246, 0.36)"
      : "rgba(35, 58, 80, 0.38)";
    ctx.fillText(String(idx + 1), 60, y);

    let x = 110;
    ctx.font =
      idx === snippet.lines.length - 1
        ? '600 31px "JetBrains Mono", Consolas, monospace'
        : '500 32px "JetBrains Mono", Consolas, monospace';

    if (idx === snippet.lines.length - 1) {
      ctx.beginPath();
      ctx.roundRect(100, y - 40, w - 156, 62, 16);
      ctx.fillStyle = isDark ? pCode.darkOutBg : pCode.lightOutBg;
      ctx.fill();
      x = 122;
    }

    line.tokens.forEach((tok) => {
      ctx.fillStyle = syntax[tok.kind];
      ctx.fillText(tok.text, x, y);
      x += ctx.measureText(tok.text).width;
    });

    y += lineGap;
  });

  ctx.restore();
}

function SmoothAeroStudioDome() {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        uTop: { value: new THREE.Color("#68d8ff") },
        uMid: { value: new THREE.Color("#dff8ff") },
        uBottom: { value: new THREE.Color("#8ef4c8") },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBottom;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = d.y * 0.5 + 0.5;
          vec3 col = mix(uBottom, uMid, smoothstep(0.08, 0.52, h));
          col = mix(col, uTop, smoothstep(0.48, 0.94, h));

          vec3 softbox1 = normalize(vec3(0.48, 0.62, 0.62));
          float g1 = pow(max(dot(d, softbox1), 0.0), 6.0);

          vec3 softbox2 = normalize(vec3(-0.65, -0.18, 0.72));
          float g2 = pow(max(dot(d, softbox2), 0.0), 5.0);

          col += vec3(1.0) * g1 * 1.85;
          col += vec3(0.12, 0.95, 0.85) * g2 * 0.9;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  return (
    <mesh material={material}>
      <sphereGeometry args={[20, 28, 28]} />
    </mesh>
  );
}

const SHARD_BAR_LAYOUT = [
  { y: 0.4, w: 1.15, x: -0.5 },
  { y: 0.14, w: 1.72, x: -0.22 },
  { y: -0.12, w: 1.38, x: -0.38 },
  { y: -0.38, w: 0.94, x: -0.6 },
];

function FrutigerAeroShardTile({
  theme,
  paletteId,
  storyRef,
}: AeroCodeTileSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const codePlaneRef = useRef<THREE.Mesh>(null);
  const shardGroovesGroupRef = useRef<THREE.Group>(null);
  const dropletMainRef = useRef<THREE.Mesh>(null);
  const dropletSmallRef = useRef<THREE.Mesh>(null);

  const slabMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const codeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const shardJewelMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const shardBarMatsRef = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const dropletMainMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const dropletSmallMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const pointLightARef = useRef<THREE.PointLight>(null);
  const pointLightBRef = useRef<THREE.PointLight>(null);

  const isDarkRef = useRef(theme === "dark");
  isDarkRef.current = theme === "dark";

  // Pre-allocate Three.js target colors per palette so useFrame does ZERO allocations
  const targetColors = useMemo(() => {
    const p = AERO_PALETTES[paletteId].three;
    return {
      lightSlab: new THREE.Color(p.lightSlab),
      darkSlab: new THREE.Color(p.darkSlab),
      lightRim: new THREE.Color(p.lightRim),
      darkRim: new THREE.Color(p.darkRim),
      lightDrop1: new THREE.Color(p.lightDrop1),
      darkDrop1: new THREE.Color(p.darkDrop1),
      lightDrop2: new THREE.Color(p.lightDrop2),
      darkDrop2: new THREE.Color(p.darkDrop2),
      jewel: new THREE.Color(p.jewel),
      lightA: new THREE.Color(p.lightA),
      lightB: new THREE.Color(p.lightB),
      barsLight: p.barsLight.map((c) => new THREE.Color(c)),
      barsDark: p.barsDark.map((c) => new THREE.Color(c)),
    };
  }, [paletteId]);

  const targetColorsRef = useRef(targetColors);
  targetColorsRef.current = targetColors;

  const pointerRef = useRef({ x: 0, y: 0 });
  const { viewport, size, gl } = useThree();

  const [inContactZone, setInContactZone] = useState(false);
  const inContactRef = useRef(false);
  const [snippetStep, setSnippetStep] = useState(0);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // 2K HiDPI offscreen texture (2048x1320) with maximum GPU anisotropic filtering for razor-sharp tilted text!
  const { canvasEl, codeTexture } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 2048;
    c.height = 1320;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = gl.capabilities.getMaxAnisotropy();
    return { canvasEl: c, codeTexture: tex };
  }, [gl]);

  useEffect(() => {
    return () => codeTexture.dispose();
  }, [codeTexture]);

  // Wait for JetBrains Mono webfont so the canvas texture renders crisp JetBrains Mono instead of fallback monospace
  useEffect(() => {
    let active = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsLoaded(true);
      });
    } else {
      setFontsLoaded(true);
    }
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSnippetStep((prev) => prev + 1);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const list = inContactZone ? CONTACT_SNIPPETS : HERO_SNIPPETS;
    const active = list[snippetStep % list.length];
    drawCodeTexture(canvasEl, active, theme === "dark", paletteId);
    codeTexture.needsUpdate = true;
  }, [
    canvasEl,
    codeTexture,
    theme,
    paletteId,
    inContactZone,
    snippetStep,
    fontsLoaded,
  ]);

  useEffect(() => {
    const fine = window.matchMedia?.("(pointer: fine)").matches;
    if (!fine) return;
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const isDark = isDarkRef.current;
    const { progress, heroPresence, stackHide, contactPresence } =
      storyRef.current;

    const shouldShowContact =
      contactPresence > heroPresence && contactPresence > 0.2;
    if (shouldShowContact !== inContactRef.current) {
      inContactRef.current = shouldShowContact;
      setInContactZone(shouldShowContact);
    }

    const rawPresence = Math.max(heroPresence, contactPresence);
    const fullP = rawPresence * rawPresence * (3 - 2 * rawPresence);
    // Inverse factor: 1 when shrunk into the mid-page Shard, 0 when full-sized in Hero/Contact
    const shardP = 1 - fullP;
    // Slide smoothly off-right while crossing Stack & Tooling, then slide back in on Automation Architecture!
    const hideP = stackHide * stackHide * (3 - 2 * stackHide) * (1 - fullP);
    const visibleMult = 1 - hideP;

    const isNarrow = viewport.width < 6.4;
    // Fine-tuned independent positions for Hero (higher & right) and Contact (slightly left & lower)
    const containerPx = Math.min(Math.max(size.width - 48, 320), 1152);
    const worldPerPx = viewport.width / Math.max(size.width, 1);
    const heroX = isNarrow ? 0.65 : containerPx * 0.385 * worldPerPx;
    const contactX = isNarrow ? 0.65 : Math.min(1.92, viewport.width * 0.215);
    const xOpen = heroPresence >= contactPresence ? heroX : contactX;
    const edgeGutterX = viewport.width * 0.452;
    const offscreenRightX = viewport.width * 0.68;
    const midEdgeY = THREE.MathUtils.lerp(1.25, -1.15, progress);

    const px = pointerRef.current.x * 0.18;
    const py = pointerRef.current.y * 0.13;

    const openY = heroPresence >= contactPresence ? 0.32 : -0.3;
    const baseTargetX = THREE.MathUtils.lerp(edgeGutterX, xOpen, fullP);
    const targetX = THREE.MathUtils.lerp(baseTargetX, offscreenRightX, hideP);
    const targetY = THREE.MathUtils.lerp(midEdgeY, openY, fullP);
    const targetZ = THREE.MathUtils.lerp(-0.35, 0, fullP);

    const targetRy = THREE.MathUtils.lerp(
      -0.82 + Math.sin(t * 0.7) * 0.12,
      -0.24 + px + Math.sin(t * 0.4) * 0.035,
      fullP,
    );
    const targetRx = THREE.MathUtils.lerp(0.24, 0.09 - py, fullP);
    const targetScale = THREE.MathUtils.lerp(
      isNarrow ? 0.001 : 0.24,
      isNarrow ? 0.54 : 1.0,
      fullP,
    );

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        targetX,
        0.095,
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        0.085,
      );
      rootRef.current.position.z = THREE.MathUtils.lerp(
        rootRef.current.position.z,
        targetZ,
        0.085,
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRx,
        0.085,
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRy,
        0.085,
      );
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.09),
      );
      rootRef.current.visible = targetScale > 0.015 && visibleMult > 0.015;
    }

    const tc = targetColorsRef.current;

    if (pointLightARef.current) {
      pointLightARef.current.color.lerp(tc.lightA, 0.12);
    }
    if (pointLightBRef.current) {
      pointLightBRef.current.color.lerp(tc.lightB, 0.12);
    }

    const slabOpacity =
      (isDark ? 0.44 : 0.7) *
      (isNarrow ? fullP : THREE.MathUtils.lerp(0.95, 1, fullP)) *
      visibleMult;
    if (slabMatRef.current) {
      slabMatRef.current.color.lerp(isDark ? tc.darkSlab : tc.lightSlab, 0.12);
      slabMatRef.current.sheenColor.lerp(isDark ? tc.darkRim : tc.lightRim, 0.12);
      slabMatRef.current.opacity = THREE.MathUtils.lerp(
        slabMatRef.current.opacity,
        slabOpacity,
        0.14,
      );
    }

    // Real code text visible when full-sized -> crossfades cleanly to abstract 3D bars when shrunk to Shard!
    if (codeMatRef.current && codePlaneRef.current) {
      const codeOp = THREE.MathUtils.smoothstep(fullP, 0.32, 0.78) * visibleMult;
      codeMatRef.current.opacity = THREE.MathUtils.lerp(
        codeMatRef.current.opacity,
        codeOp,
        0.14,
      );
      codePlaneRef.current.visible = codeMatRef.current.opacity > 0.02;
    }

    if (shardGroovesGroupRef.current) {
      const barsOp = THREE.MathUtils.smoothstep(shardP, 0.25, 0.72) * visibleMult;
      shardGroovesGroupRef.current.visible = barsOp > 0.02 && !isNarrow;

      if (shardJewelMatRef.current) {
        shardJewelMatRef.current.color.lerp(tc.jewel, 0.12);
        shardJewelMatRef.current.emissive.lerp(tc.jewel, 0.12);
        shardJewelMatRef.current.opacity = THREE.MathUtils.lerp(
          shardJewelMatRef.current.opacity,
          barsOp,
          0.14,
        );
      }

      for (let i = 0; i < shardBarMatsRef.current.length; i++) {
        const mat = shardBarMatsRef.current[i];
        if (mat) {
          const targetColor = isDark ? tc.barsDark[i] : tc.barsLight[i];
          mat.color.lerp(targetColor, 0.12);
          mat.emissive.lerp(targetColor, 0.12);
          mat.opacity = THREE.MathUtils.lerp(mat.opacity, barsOp * 0.92, 0.14);
        }
      }
    }

    // Keep BOTH glossy Aero water droplets visible around full tile AND shrunk Shard (hidden smoothly across Stack!)
    const dropletBaseOp =
      (isNarrow
        ? (isDark ? 0.8 : 0.9) * fullP
        : isDark
          ? 0.84
          : 0.92) * visibleMult;
    if (dropletMainRef.current && dropletMainMatRef.current) {
      const d1 = isDark ? tc.darkDrop1 : tc.lightDrop1;
      dropletMainMatRef.current.color.lerp(d1, 0.12);
      dropletMainMatRef.current.emissive.lerp(d1, 0.12);
      dropletMainMatRef.current.opacity = THREE.MathUtils.lerp(
        dropletMainMatRef.current.opacity,
        dropletBaseOp,
        0.12,
      );
      dropletMainRef.current.visible = dropletMainMatRef.current.opacity > 0.02;
    }

    if (dropletSmallRef.current && dropletSmallMatRef.current) {
      const d2 = isDark ? tc.darkDrop2 : tc.lightDrop2;
      dropletSmallMatRef.current.color.lerp(d2, 0.12);
      dropletSmallMatRef.current.emissive.lerp(d2, 0.12);
      dropletSmallMatRef.current.opacity = THREE.MathUtils.lerp(
        dropletSmallMatRef.current.opacity,
        dropletBaseOp,
        0.12,
      );
      dropletSmallRef.current.visible =
        dropletSmallMatRef.current.opacity > 0.02;
    }
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 6, 6]} intensity={2.0} color="#ffffff" />
      <pointLight ref={pointLightARef} position={[-4, 2, 4]} intensity={1.5} color="#00c8ff" />
      <pointLight ref={pointLightBRef} position={[3, -3, 2]} intensity={1.3} color="#00e6be" />

      <Environment resolution={256} frames={1}>
        <SmoothAeroStudioDome />
      </Environment>

      <group ref={rootRef}>
        <Float speed={1.3} rotationIntensity={0.05} floatIntensity={0.16}>
          {/* Sculpted translucent Frutiger Aero acrylic tile */}
          <RoundedBox args={[2.76, 1.78, 0.13]} radius={0.2} smoothness={6}>
            <meshPhysicalMaterial
              ref={slabMatRef}
              color="#28beff"
              transparent
              opacity={0.7}
              roughness={0.11}
              metalness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.07}
              iridescence={0.92}
              iridescenceIOR={1.34}
              iridescenceThicknessRange={[140, 480]}
              sheen={0.85}
              sheenRoughness={0.3}
              sheenColor="#008cff"
              envMapIntensity={1.35}
            />
          </RoundedBox>

          {/* 2K Crisp Real Code Texture (shown when full-sized in Hero & Contact) */}
          <mesh ref={codePlaneRef} position={[0, 0, 0.069]}>
            <planeGeometry args={[2.56, 1.62]} />
            <meshBasicMaterial
              ref={codeMatRef}
              map={codeTexture}
              transparent
              opacity={1}
              toneMapped={false}
            />
          </mesh>

          {/* Abstract Minimalist Code Bars + Aero Jewel (crossfades in when shrunk into the Shard!) */}
          <group ref={shardGroovesGroupRef} visible={false}>
            <mesh position={[1.04, 0.6, 0.082]}>
              <sphereGeometry args={[0.095, 22, 22]} />
              <meshStandardMaterial
                ref={shardJewelMatRef}
                color="#42e636"
                emissive="#46e638"
                emissiveIntensity={1.25}
                transparent
                opacity={0}
              />
            </mesh>
            {SHARD_BAR_LAYOUT.map((bar, idx) => (
              <mesh key={idx} position={[bar.x, bar.y, 0.078]}>
                <boxGeometry args={[bar.w, 0.085, 0.022]} />
                <meshStandardMaterial
                  ref={(el) => {
                    shardBarMatsRef.current[idx] = el;
                  }}
                  color="#0068e0"
                  emissive="#0068e0"
                  emissiveIntensity={0.6}
                  transparent
                  opacity={0}
                />
              </mesh>
            ))}
          </group>

          {/* 2 Glossy Frutiger Aero Water Droplets (stay visible around BOTH full tile AND shrunk Shard!) */}
          <mesh ref={dropletMainRef} position={[1.56, 0.74, 0.22]}>
            <sphereGeometry args={[0.17, 28, 28]} />
            <meshPhysicalMaterial
              ref={dropletMainMatRef}
              color="#00b4ff"
              emissive="#00c8ff"
              emissiveIntensity={0.2}
              transparent
              opacity={0.9}
              roughness={0.07}
              clearcoat={1}
              clearcoatRoughness={0.04}
              iridescence={0.95}
              envMapIntensity={1.5}
            />
          </mesh>

          <mesh ref={dropletSmallRef} position={[-1.52, -0.7, 0.2]}>
            <sphereGeometry args={[0.13, 24, 24]} />
            <meshPhysicalMaterial
              ref={dropletSmallMatRef}
              color="#00d4aa"
              emissive="#00e6be"
              emissiveIntensity={0.18}
              transparent
              opacity={0.9}
              roughness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.05}
              iridescence={0.95}
              envMapIntensity={1.5}
            />
          </mesh>
        </Float>
      </group>
    </>
  );
}

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function AeroCodeTileScene({
  theme,
  paletteId,
  storyRef,
}: AeroCodeTileSceneProps) {
  return (
    <SceneErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-3 h-screen w-screen"
      >
        <Canvas
          className="pointer-events-none h-full w-full"
          dpr={[1, 2]}
          camera={{ position: [0, 0, 6.2], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <FrutigerAeroShardTile
            theme={theme}
            paletteId={paletteId}
            storyRef={storyRef}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
