import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { useTheme } from "@/context/ThemeContext";

interface Brain3DCanvasProps {
  onActivate: () => void;
  /** When true, fades the 3D brain into a subtle translucent backdrop for the skill graph */
  ghostMode?: boolean;
}

const VISIBLE_CATEGORIES = new Set(["cortex", "cerebellum", "brainstem"]);

function getCategory(obj: THREE.Object3D): string {
  if (obj.userData && typeof obj.userData.bx_cat === "string") {
    return obj.userData.bx_cat;
  }
  if (obj.parent?.userData && typeof obj.parent.userData.bx_cat === "string") {
    return obj.parent.userData.bx_cat;
  }
  return "other";
}

export function Brain3DCanvas({ onActivate, ghostMode = false }: Brain3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const ghostRef = useRef(ghostMode);
  ghostRef.current = ghostMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setLoadFailed(true);
      setLoading(false);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 100);
    camera.position.set(0, 0.03, 3.75);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = "h-full w-full block";

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Clinical + Fresnel-inspired 3-point & rim lighting
    const hemiLight = new THREE.HemisphereLight(0xfff5f5, 0x2d1a24, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8f4, 1.45);
    keyLight.position.set(4, 6.5, 6.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfde8ee, 0.55);
    fillLight.position.set(-5.5, 1, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffe4e8, 1.55);
    rimLight.position.set(-3, 3.5, -7.5);
    scene.add(rimLight);

    const warmBackLight = new THREE.DirectionalLight(0xfda4af, 0.55);
    warmBackLight.position.set(4.5, -2.5, -5.5);
    scene.add(warmBackLight);

    const brainRoot = new THREE.Group();
    scene.add(brainRoot);

    // Subtle floating neural spark motes around the cortex
    const moteCount = 95;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.22 + Math.random() * 0.32;
      motePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      motePositions[i * 3 + 1] = r * Math.cos(phi) * 0.85;
      motePositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.035,
      color: 0xf472b6,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    brainRoot.add(motes);

    const tissueMaterials: THREE.MeshStandardMaterial[] = [];
    const createdGeometries: THREE.BufferGeometry[] = [moteGeo];
    let disposed = false;

    const base = import.meta.env.BASE_URL;
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(`${base}draco/`);

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let loadedModel: THREE.Group | null = null;

    gltfLoader.load(
      `${base}models/brain.glb`,
      (gltf) => {
        if (disposed) return;

        const cortexMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#F0B8BC"),
          emissive: new THREE.Color("#4F1627"),
          emissiveIntensity: 0.16,
          roughness: 0.52,
          metalness: 0.03,
          transparent: true,
          opacity: 1,
        });

        const cerebellumMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#D897A1"),
          emissive: new THREE.Color("#3D1420"),
          emissiveIntensity: 0.14,
          roughness: 0.62,
          metalness: 0.02,
          transparent: true,
          opacity: 1,
        });

        const stemMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#DFB4BC"),
          emissive: new THREE.Color("#361520"),
          emissiveIntensity: 0.12,
          roughness: 0.6,
          metalness: 0.02,
          transparent: true,
          opacity: 1,
        });

        tissueMaterials.push(cortexMat, cerebellumMat, stemMat);

        gltf.scene.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          const cat = getCategory(obj);
          if (!VISIBLE_CATEGORIES.has(cat)) {
            obj.visible = false;
            return;
          }

          if (obj.geometry) {
            obj.geometry.computeVertexNormals();
            createdGeometries.push(obj.geometry);
          }

          if (cat === "cerebellum") {
            obj.material = cerebellumMat;
          } else if (cat === "brainstem") {
            obj.material = stemMat;
          } else {
            obj.material = cortexMat;
          }
        });

        const box = new THREE.Box3();
        gltf.scene.updateMatrixWorld(true);
        gltf.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.visible) {
            box.expandByObject(obj);
          }
        });

        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.45 / maxDim;

        const wrapper = new THREE.Group();
        gltf.scene.position.sub(center);
        wrapper.add(gltf.scene);
        wrapper.scale.setScalar(scale);

        loadedModel = wrapper;
        brainRoot.add(wrapper);
        setLoading(false);
      },
      undefined,
      () => {
        if (!disposed) {
          setLoadFailed(true);
          setLoading(false);
        }
      }
    );

    const resize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const pointerTarget = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      if (ghostRef.current) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
      pointerTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
    };
    container.addEventListener("pointermove", handlePointerMove);

    let rafId = 0;
    let currentOpacity = 1;
    let accumAngle = 1.15;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = now / 1000;
      const isDark = themeRef.current === "dark";
      const isGhost = ghostRef.current;

      // Smoothly transition into larger, subtle ghosted backdrop when constellation is open
      const targetOpacity = isGhost ? (isDark ? 0.16 : 0.18) : 1.0;
      currentOpacity += (targetOpacity - currentOpacity) * 0.1;

      const targetCamZ = isGhost ? 3.45 : 3.75;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;

      for (const mat of tissueMaterials) {
        mat.opacity = currentOpacity;
        mat.depthWrite = currentOpacity > 0.5;
      }

      hemiLight.intensity = isDark ? 0.95 : 1.05;
      keyLight.intensity = isDark ? 1.5 : 1.35;
      moteMat.color.set(isDark ? "#F9A8D4" : "#BE185D");
      moteMat.opacity = isGhost ? 0.16 : isDark ? 0.55 : 0.45;

      if (isGhost) {
        // Settle gently toward wide lateral side profile so the brain frames the entire graph
        const targetSide = Math.round(accumAngle / (Math.PI * 2)) * (Math.PI * 2) + 1.55;
        accumAngle += (targetSide - accumAngle) * 0.04;
      } else {
        accumAngle += dt * 0.28;
      }
      brainRoot.rotation.y = accumAngle + (isGhost ? 0 : pointerTarget.x * 0.85);
      brainRoot.rotation.x += ((isGhost ? 0.03 : 0.08 + pointerTarget.y * 0.45) - brainRoot.rotation.x) * 0.06;
      brainRoot.position.y = Math.sin(elapsed * 1.2) * (isGhost ? 0.012 : 0.04);

      if (loadedModel) {
        motes.rotation.y = -elapsed * 0.14;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      dracoLoader.dispose();
      moteMat.dispose();
      for (const mat of tissueMaterials) mat.dispose();
      for (const geo of createdGeometries) geo.dispose();
      renderer.dispose();
    };
  }, []);

  if (loadFailed) {
    return (
      <button
        type="button"
        onClick={onActivate}
        aria-label="Open interactive neural skill graph"
        className={`flex h-full w-full items-center justify-center p-8 cursor-pointer transition-opacity ${
          ghostMode ? "pointer-events-none opacity-15" : "opacity-100"
        }`}
      >
        <svg viewBox="0 0 200 180" className="h-56 w-56 text-rose-400">
          <path
            d="M95 30 C60 28 32 52 34 86 C26 105 40 132 68 134 C76 148 92 146 95 130 Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M105 30 C140 28 168 52 166 86 C174 105 160 132 132 134 C124 148 108 146 105 130 Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      </button>
    );
  }

  return (
    <div
      onClick={ghostMode ? undefined : onActivate}
      role={ghostMode ? undefined : "button"}
      tabIndex={ghostMode ? -1 : 0}
      onKeyDown={
        ghostMode
          ? undefined
          : (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onActivate();
              }
            }
      }
      aria-label={
        ghostMode
          ? undefined
          : "Interactive 3D anatomical brain model. Click to expand neural skill graph."
      }
      className={`relative h-full w-full focus:outline-none ${
        ghostMode ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      <div ref={containerRef} className="h-full w-full" />
      {loading && !ghostMode && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="font-mono rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-3 py-1.5 text-xs text-[var(--text-muted)] shadow-xs">
            Loading 3D Brain…
          </span>
        </div>
      )}
    </div>
  );
}
