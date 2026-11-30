"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// 3D simplex noise — Ashima Arts / Stefan Gustavson (MIT licence).
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.); const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.; vec4 s1=floor(b1)*2.+1.; vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const orbVertex = /* glsl */ `
uniform float uTime, uAmp;
varying vec3 vN; varying vec3 vView; varying float vNoise;
${NOISE}
void main(){
  float n = snoise(normal * 1.3 + uTime * .22);
  float n2 = snoise(normal * 3.4 - uTime * .35) * .3;
  float d = (n + n2) * uAmp;
  vNoise = d;
  vec3 pos = position + normal * d;
  vec4 mv = modelViewMatrix * vec4(pos, 1.);
  vView = normalize(-mv.xyz);
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}`;

const orbFragment = /* glsl */ `
uniform float uTime;
varying vec3 vN; varying vec3 vView; varying float vNoise;
void main(){
  float f = pow(1. - max(dot(vN, vView), 0.), 2.);
  vec3 violet = vec3(.55,.36,.98), cyan = vec3(.13,.83,.93), pink = vec3(.96,.45,.71), deep = vec3(.04,.03,.12);
  float t = smoothstep(-.35, .35, vNoise);
  vec3 col = mix(violet, cyan, t);
  col = mix(col, pink, (sin(uTime * .6 + vNoise * 7.) * .5 + .5) * .4);
  vec3 base = mix(deep, col, .16 + f * .55);
  gl_FragColor = vec4(base + col * f * .6, 1.);
}`;

const dustVertex = /* glsl */ `
attribute float aSize; uniform float uTime, uPR;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uPR * (6. / -mv.z);
}`;
const dustFragment = /* glsl */ `
void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(.8,.85,1., pow(1. - d * 2., 2.) * .9); }`;

/** Glowing, slowly morphing AI "brain" orb with orbiting dust. Reacts to mouse and scroll. */
export default function HeroOrb({ className = "" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return;
    }
    const PR = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(PR);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const orbMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uAmp: { value: 0.32 } },
      vertexShader: orbVertex,
      fragmentShader: orbFragment,
    });
    const orbGeo = new THREE.IcosahedronGeometry(1.45, 64);
    const orb = new THREE.Mesh(orbGeo, orbMat);

    // wireframe shell
    const shellGeo = new THREE.IcosahedronGeometry(1.95, 2);
    const shellMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.12 });
    const shell = new THREE.Mesh(shellGeo, shellMat);

    // orbiting dust ring
    const N = 900;
    const pos = new Float32Array(N * 3);
    const size = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.2 + Math.random() * 1.4;
      pos.set([Math.cos(a) * r, (Math.random() - 0.5) * 0.35 * r * 0.4, Math.sin(a) * r], i * 3);
      size[i] = 0.6 + Math.random() * 2.2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    dustGeo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    const dustMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPR: { value: PR } },
      vertexShader: dustVertex,
      fragmentShader: dustFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    dust.rotation.x = 0.35;

    const group = new THREE.Group();
    group.add(orb, shell, dust);
    scene.add(group);

    const resize = () => {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    // When shown as a small preview card on the landing page, pause while the popup player is open.
    let thumbFrame = null;
    try {
      thumbFrame = window.frameElement?.closest(".is-thumb") ? window.frameElement : null;
    } catch {
      thumbFrame = null;
    }
    const hiddenBehindPopup = () => thumbFrame?.ownerDocument.documentElement.classList.contains("modal-open");

    let raf = 0;
    const start = performance.now();
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible || hiddenBehindPopup()) return;
      const t = reduce ? 0 : (now - start) / 1000;
      const p = Math.min(1, window.scrollY / Math.max(1, window.innerHeight)); // 0 → 1 while scrolling past the hero
      orbMat.uniforms.uTime.value = t;
      orbMat.uniforms.uAmp.value = 0.32 + p * 0.45;
      group.rotation.y += (mouse.x * 0.6 + t * 0.15 - group.rotation.y) * 0.05;
      group.rotation.x += (mouse.y * 0.4 + p * 0.8 - group.rotation.x) * 0.05;
      group.scale.setScalar(1 + p * 0.5);
      shell.rotation.z = t * 0.05;
      dust.rotation.y = t * 0.08;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      [orbGeo, shellGeo, dustGeo].forEach((g) => g.dispose());
      [orbMat, shellMat, dustMat].forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
}
