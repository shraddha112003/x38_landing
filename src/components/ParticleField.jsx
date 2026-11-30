"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/*
 * Background particle cloud. One cloud of light re-forms into a different shape for each
 * scene as you scroll: X38 → sphere → neural net → helix → devices → gallery → knot → reel → road → galaxy.
 * SHAPES and LAYOUT below are in the same order as SCENES in lib/content.js; if you add a
 * scene, add a shape and a layout entry too (extra scenes reuse the last shape otherwise).
 */

const TAU = Math.PI * 2;
const R = Math.random;
const gauss = () => {
  let u = 0, v = 0;
  while (!u) u = R();
  while (!v) v = R();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
};

// Per-scene placement of the cloud: [x offset, y offset, scale]
const LAYOUT_DESKTOP = [[3.4, 0, 0.9], [3.9, 0, 1], [4.1, 0, 1], [4.3, 0, 1], [4.1, 0, 0.82], [4.6, 2.3, 0.6], [4, 0, 1], [4.6, 0, 0.85], [0, 1, 1], [-4.4, 0, 1]];
const LAYOUT_MOBILE = [[0, 0, 0.62], [0, 0, 0.7], [0, 1.2, 0.7], [0, 1.4, 0.75], [0, 1.6, 0.55], [0, 2.4, 0.5], [0, 1.4, 0.7], [0, 1.6, 0.55], [0, 0, 0.8], [0, 2.2, 0.6]];
// The road scene is viewed head-on (no spin); keep this in sync with the SHAPES order.
const ROAD_INDEX = 8;

function buildShapes(N, fontFamily) {
  const make = (fn) => {
    const a = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const p = fn(i);
      a[i * 3] = p[0];
      a[i * 3 + 1] = p[1];
      a[i * 3 + 2] = p[2];
    }
    return a;
  };

  // "X38" — rasterise the logo text and sample points, favouring the outline.
  const text = (() => {
    const W = 900, H = 320;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const x = c.getContext("2d", { willReadFrequently: true });
    x.fillStyle = "#fff";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.font = `900 250px ${fontFamily}, Arial Black, sans-serif`;
    x.fillText("X38", W / 2, H / 2 + 10);
    const d = x.getImageData(0, 0, W, H).data;
    const on = (X, y) => X >= 0 && y >= 0 && X < W && y < H && d[(y * W + X) * 4 + 3] > 128;
    const pts = [], edge = [];
    for (let y = 0; y < H; y += 2)
      for (let X = 0; X < W; X += 2)
        if (on(X, y)) {
          pts.push([X, y]);
          if (!on(X + 4, y) || !on(X - 4, y) || !on(X, y + 4) || !on(X, y - 4)) edge.push([X, y]);
        }
    if (!pts.length) return make(() => [gauss() * 2, gauss() * 2, gauss() * 2]);
    return make(() => {
      const L = R() < 0.65 && edge.length ? edge : pts;
      const p = L[(R() * L.length) | 0];
      return [(p[0] - W / 2) / 72, -(p[1] - H / 2) / 72, gauss() * 0.25];
    });
  })();

  const sphere = make((i) => {
    const k = i + 0.5, phi = Math.acos(1 - (2 * k) / N), th = Math.PI * (1 + Math.sqrt(5)) * k;
    const r = 3.3 + (R() < 0.15 ? -R() * 2.4 : gauss() * 0.05);
    return [r * Math.cos(th) * Math.sin(phi), r * Math.sin(th) * Math.sin(phi), r * Math.cos(phi)];
  });

  const centers = Array.from({ length: 9 }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 9), th = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
    return [3 * Math.cos(th) * Math.sin(phi), 3 * Math.sin(th) * Math.sin(phi), 3 * Math.cos(phi)];
  });
  const edges = [];
  centers.forEach((a, i) =>
    centers.forEach((b, j) => {
      if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 3.9) edges.push([a, b]);
    }),
  );
  const neural = make(() => {
    if (R() < 0.55) {
      const c = centers[(R() * 9) | 0];
      return [c[0] + gauss() * 0.32, c[1] + gauss() * 0.32, c[2] + gauss() * 0.32];
    }
    const [a, b] = edges[(R() * edges.length) | 0], u = R();
    return [
      a[0] + (b[0] - a[0]) * u + gauss() * 0.04,
      a[1] + (b[1] - a[1]) * u + gauss() * 0.04,
      a[2] + (b[2] - a[2]) * u + gauss() * 0.04,
    ];
  });

  const helix = make(() => {
    const t = R(), y = (t - 0.5) * 9;
    if (R() < 0.22) {
      const k = Math.round(t * 36) / 36, yy = (k - 0.5) * 9, an = k * TAU * 2.6, u = R();
      const ax = Math.cos(an) * 1.6, az = Math.sin(an) * 1.6;
      return [ax - 2 * ax * u, yy, az - 2 * az * u];
    }
    const an = t * TAU * 2.6 + (R() < 0.5 ? 0 : Math.PI);
    return [Math.cos(an) * 1.6 + gauss() * 0.07, y, Math.sin(an) * 1.6 + gauss() * 0.07];
  });

  const rectEdge = (cx, cy, w, h) => {
    let s = R() * 2 * (w + h);
    if (s < w) return [cx - w / 2 + s, cy + h / 2];
    s -= w;
    if (s < h) return [cx + w / 2, cy + h / 2 - s];
    s -= h;
    if (s < w) return [cx + w / 2 - s, cy - h / 2];
    s -= w;
    return [cx - w / 2, cy - h / 2 + s];
  };
  const devices = make(() => {
    const q = R();
    let p;
    if (q < 0.34) p = rectEdge(-1, 0.6, 5.4, 3.4); // laptop screen
    else if (q < 0.42) p = [-4.4 + R() * 6.8, -1.35 + gauss() * 0.03]; // laptop base
    else if (q < 0.6) p = rectEdge(3.1, -0.2, 1.6, 3.2); // phone
    else if (q < 0.72) p = rectEdge(-4.6, -0.9, 1.3, 2.5); // small phone
    else {
      const r = (R() * 5) | 0, u = R(); // UI lines
      p = r < 4 ? [-3.3 + u * (r % 2 ? 3 : 4.4), 1.8 - r * 0.65] : [2.5 + u * 1.2, 0.8 - ((R() * 4) | 0) * 0.55];
    }
    return [p[0] + gauss() * 0.03, p[1] + gauss() * 0.03, gauss() * 0.12];
  });

  const knot = make(() => {
    const t = R() * TAU, r = Math.cos(3 * t) + 2.1;
    return [
      r * Math.cos(2 * t) * 1.15 + gauss() * 0.17,
      r * Math.sin(2 * t) * 1.15 + gauss() * 0.17,
      -Math.sin(3 * t) * 1.15 + gauss() * 0.17,
    ];
  });

  // Growth: a phone playing a video, streaming posts out to a ring of social platforms.
  const platforms = Array.from({ length: 6 }, (_, k) => {
    const a = (k / 6) * TAU + 0.3;
    return [Math.cos(a) * 4.6, Math.sin(a) * 3.3, Math.sin(a * 2) * 0.8];
  });
  const triEdge = (pts) => {
    const k = (R() * 3) | 0, a = pts[k], b = pts[(k + 1) % 3], u = R();
    return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  };
  const reel = make(() => {
    const q = R();
    let p;
    if (q < 0.34) p = [...rectEdge(0, 0, 2.8, 5.4), 0]; // phone body
    else if (q < 0.4) p = [(R() - 0.5) * 0.9, 2.35, 0]; // speaker notch
    else if (q < 0.56) p = [...triEdge([[-0.55, 0.75], [-0.55, -0.75], [0.8, 0]]), 0]; // play button
    else if (q < 0.76) {
      const c = platforms[(R() * 6) | 0]; // platform nodes
      p = [c[0] + gauss() * 0.2, c[1] + gauss() * 0.2, c[2] + gauss() * 0.2];
    } else {
      const c = platforms[(R() * 6) | 0], u = 0.42 + R() * 0.5; // posts flying out
      return [c[0] * u + gauss() * 0.035, c[1] * u + gauss() * 0.035, c[2] * u + gauss() * 0.035];
    }
    return [p[0] + gauss() * 0.03, p[1] + gauss() * 0.03, p[2] + gauss() * 0.08];
  });

  const road = make(() => {
    if (R() < 0.5) {
      const t = R();
      return [Math.sin(t * 7) * 2.2 + gauss() * 0.18, -1.6 + Math.sin(t * 20) * 0.05, 4.5 - t * 16];
    }
    const x = (R() - 0.5) * 20, z = 4 - R() * 16;
    return [x, -2.2 + Math.sin(x * 0.6 + z * 0.5) * 0.3, z];
  });

  const galaxy = make(() => {
    const r = Math.pow(R(), 0.6) * 5.2, arm = (((R() * 3) | 0) * TAU) / 3;
    const an = r * 1.1 + arm + gauss() * 0.28 * (1.2 - r / 6);
    const x = Math.cos(an) * r, z = Math.sin(an) * r, y = gauss() * 0.12 * (1.3 - r / 5.2);
    const tl = -1.05;
    return [x, y * Math.cos(tl) - z * Math.sin(tl), y * Math.sin(tl) + z * Math.cos(tl)];
  });

  // Showcase: three app screens fanned out in 3D (browser, phone, dashboard), play button on the front one.
  const panels = [
    { w: 4.4, h: 2.9, x: 0, y: 0.2, z: 0.6, ry: 0, share: 0.5 },
    { w: 1.5, h: 3, x: -3.3, y: -0.4, z: -0.8, ry: 0.5, share: 0.22 },
    { w: 3.4, h: 2.3, x: 3.1, y: -0.6, z: -1, ry: -0.45, share: 0.28 },
  ];
  const gallery = make(() => {
    const q = R();
    const P = q < panels[0].share ? panels[0] : q < panels[0].share + panels[1].share ? panels[1] : panels[2];
    const r = R();
    let lx, ly;
    if (P === panels[0] && r < 0.22) [lx, ly] = triEdge([[-0.4, 0.4], [-0.4, -0.6], [0.55, -0.1]]); // play button
    else if (r < 0.34) [lx, ly] = [(R() - 0.5) * P.w, P.h / 2 - 0.35]; // window title bar
    else [lx, ly] = rectEdge(0, 0, P.w, P.h); // outline
    const c = Math.cos(P.ry), s = Math.sin(P.ry);
    return [P.x + lx * c + gauss() * 0.03, P.y + ly + gauss() * 0.03, P.z - lx * s + gauss() * 0.05];
  });

  return [text, sphere, neural, helix, devices, gallery, knot, reel, road, galaxy];
}

const vertexShader = /* glsl */ `
  attribute float aRand;
  attribute vec3 aColor;
  uniform float uTime, uSize, uPR, uScatter;
  varying vec3 vC;
  varying float vA;
  void main() {
    vec3 p = position;
    vec3 d = normalize(vec3(sin(aRand * 91.), cos(aRand * 47.3), sin(aRand * 13.7 + 1.)));
    p += d * uScatter * (.4 + aRand * 1.4);
    p += .05 * vec3(sin(uTime * .8 + aRand * 30.), cos(uTime * .7 + aRand * 20.), sin(uTime * .6 + aRand * 10.));
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPR * (.55 + aRand * .9) * (12. / -mv.z);
    vC = aColor;
    vA = clamp(smoothstep(32., 7., -mv.z), .0, 1.);
  }`;

const fragmentShader = /* glsl */ `
  uniform float uOp;
  varying vec3 vC;
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - .5);
    if (d > .5) discard;
    float a = pow(1. - d * 2., 1.6);
    gl_FragColor = vec4(vC, a * vA * uOp);
  }`;

export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const small = window.matchMedia("(max-width:760px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = small ? 5200 : 9000;
    const LAYOUT = small ? LAYOUT_MOBILE : LAYOUT_DESKTOP;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL: the page works fine without the background.
    }
    const PR = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(PR);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 14);

    const geo = new THREE.BufferGeometry();
    const cur = new Float32Array(N * 3);
    const rnd = new Float32Array(N);
    const col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      rnd[i] = R();
      col.set(R() < 0.2 ? [1, 0.36, 0.22] : [0.93, 0.91, 0.87], i * 3); // ~20% coral
    }
    geo.setAttribute("position", new THREE.BufferAttribute(cur, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
    geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: small ? 2.6 : 2.3 },
        uPR: { value: PR },
        uScatter: { value: 0 },
        uOp: { value: small ? 0.55 : 0.9 },
      },
      vertexShader,
      fragmentShader,
    });
    const points = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const mouse = { x: 0, y: 0 };
    const onPointer = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    resize();

    let raf = 0;
    let disposed = false;

    (async () => {
      // Wait (briefly) for the web font so "X38" is drawn in Archivo.
      const family = getComputedStyle(document.body).fontFamily.split(",")[0].trim() || "sans-serif";
      try {
        await Promise.race([document.fonts.load(`900 200px ${family}`), new Promise((r) => setTimeout(r, 1200))]);
      } catch {}
      if (disposed) return;

      const SHAPES = buildShapes(N, family);
      cur.set(SHAPES[0]);
      const secs = [...document.querySelectorAll(".scene")];
      const shape = (i) => SHAPES[Math.min(i, SHAPES.length - 1)];
      const layout = (i) => LAYOUT[Math.min(i, LAYOUT.length - 1)];

      // Fractional scene index from scroll position, e.g. 2.4 = 40% of the way from scene 2 to 3.
      // A scene's shape is complete when its top reaches the top of the screen. The last
      // scenes may be too short to ever get there, so their points are capped at the
      // bottom of the page: the final shape is always complete when you reach the end.
      const sceneFloat = () => {
        const y = window.scrollY;
        const end = document.documentElement.scrollHeight - window.innerHeight;
        const at = (k) => Math.min(secs[k].offsetTop, end);
        let i = 0;
        for (let k = 0; k < secs.length; k++) if (at(k) <= y) i = k;
        if (i >= secs.length - 1) return Math.max(0, secs.length - 1);
        const a = at(i), b = at(i + 1);
        if (b <= a) return i + 1;
        return i + Math.min(1, Math.max(0, (y - a) / (b - a)));
      };

      const smooth = (n) => n * n * (3 - 2 * n);
      const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
      const last = Math.max(1, secs.length - 1);
      let rotY = 0;
      let prev = performance.now();

      const frame = (now) => {
        // Hidden behind the showcase popup: skip drawing so the sample plays smoothly.
        if (document.documentElement.classList.contains("modal-open")) {
          prev = now;
          raf = requestAnimationFrame(frame);
          return;
        }
        const dt = Math.min(0.05, (now - prev) / 1000);
        prev = now;
        const f = sceneFloat();
        const i = Math.min(Math.floor(f), last - 1);
        const u = f - i;
        const A = shape(i), B = shape(i + 1);
        const ease = small ? 0.16 : 0.1;

        // Each particle starts its morph at a slightly different moment, so shapes dissolve organically.
        for (let k = 0; k < N; k++) {
          const e = smooth(clamp01((u - rnd[k] * 0.4) / 0.6));
          const j = k * 3;
          cur[j] += (A[j] + (B[j] - A[j]) * e - cur[j]) * ease;
          cur[j + 1] += (A[j + 1] + (B[j + 1] - A[j + 1]) * e - cur[j + 1]) * ease;
          cur[j + 2] += (A[j + 2] + (B[j + 2] - A[j + 2]) * e - cur[j + 2]) * ease;
        }
        geo.attributes.position.needsUpdate = true;

        const eg = smooth(u), o1 = layout(i), o2 = layout(i + 1);
        group.position.x += (o1[0] + (o2[0] - o1[0]) * eg - group.position.x) * 0.08;
        group.position.y += (o1[1] + (o2[1] - o1[1]) * eg - group.position.y) * 0.08;
        const sc = o1[2] + (o2[2] - o1[2]) * eg;
        group.scale.setScalar(group.scale.x + (sc - group.scale.x) * 0.08);

        const onText = i === 0 && u < 0.3;
        const onRoad = Math.round(f) === ROAD_INDEX;
        if (!reduce) rotY += dt * (onText || onRoad ? 0 : 0.12);
        const targetY = (onText || onRoad ? 0 : rotY) + mouse.x * 0.5;
        points.rotation.y += (targetY - points.rotation.y) * 0.06;
        points.rotation.x += ((onRoad ? 0.08 : mouse.y * 0.35) - points.rotation.x) * 0.06;

        mat.uniforms.uScatter.value = reduce ? 0 : Math.sin(Math.PI * u) * 0.9;
        mat.uniforms.uTime.value = now / 1000;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas id="gl" ref={canvasRef} aria-hidden="true" />;
}
