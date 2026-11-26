import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildCasementWindow, buildSlidingWindow, createFinishTexture } from './WindowModel';
import { 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Sliders,
  Eye,
  Info
} from 'lucide-react';

export const WindowViewer = ({
  product,
  finish,
  openProgress,
  onOpenProgressChange,
  cameraPreset,
  isAutoRotate,
  onToggleAutoRotate,
  onResetView
}) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const modelInstanceRef = useRef(null);
  const animFrameIdRef = useRef(null);

  // Interaction & Camera states
  const isDraggingRef = useRef(false);
  const previousPointerPosRef = useRef({ x: 0, y: 0 });
  const sphericalRef = useRef({ radius: 3.4, theta: 0.55, phi: 1.35 });
  const targetSphericalRef = useRef({ radius: 3.4, theta: 0.55, phi: 1.35 });
  const targetLookAtRef = useRef(new THREE.Vector3(0, 0, 0));

  // Determine WebGL availability synchronously on initial render
  const [webGLSupported] = useState(() => {
    try {
      const canvas = document.createElement('canvas');
      return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch {
      return false;
    }
  });

  // 1. Initialize Scene, Camera, Renderer, and Lighting
  useEffect(() => {
    if (!webGLSupported || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050B14');
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Architectural Studio Lighting Setup
    // Soft Ambient
    const ambientLight = new THREE.AmbientLight('#B8C7DC', 1.2);
    scene.add(ambientLight);

    // Key Light (Warm daylight studio spot)
    const keyLight = new THREE.DirectionalLight('#FFF5EB', 2.8);
    keyLight.position.set(4, 5, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Fill Light (Cool sky soft fill from left)
    const fillLight = new THREE.DirectionalLight('#C7DCF8', 1.4);
    fillLight.position.set(-4, 3, 3);
    scene.add(fillLight);

    // Rim / Backlight for profile edge definition
    const rimLight = new THREE.DirectionalLight('#E31B23', 0.6); // Subtle Radiant Red accent rim
    rimLight.position.set(0, 4, -4);
    scene.add(rimLight);

    // Ground Shadow Catcher Plane
    const groundGeom = new THREE.PlaneGeometry(12, 12);
    const groundMat = new THREE.ShadowMaterial({ opacity: 0.35 });
    const ground = new THREE.Mesh(groundGeom, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.92;
    ground.receiveShadow = true;
    scene.add(ground);

    // Subtle Architectural Studio Grid Floor
    const gridHelper = new THREE.GridHelper(8, 16, '#1E293B', '#0F172A');
    gridHelper.position.y = -0.925;
    scene.add(gridHelper);

    // Animation Loop with smooth damping
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      // Auto-rotation when enabled
      if (isAutoRotate && !isDraggingRef.current) {
        targetSphericalRef.current.theta += 0.004;
      }

      // Smooth camera damping towards target spherical
      const s = sphericalRef.current;
      const ts = targetSphericalRef.current;
      s.radius += (ts.radius - s.radius) * 0.08;
      s.theta += (ts.theta - s.theta) * 0.08;
      s.phi += (ts.phi - s.phi) * 0.08;

      // Restrict phi to avoid gimbal flip
      s.phi = Math.max(0.15, Math.min(Math.PI - 0.15, s.phi));

      // Spherical to Cartesian
      const x = s.radius * Math.sin(s.phi) * Math.sin(s.theta);
      const y = s.radius * Math.cos(s.phi);
      const z = s.radius * Math.sin(s.phi) * Math.cos(s.theta);

      camera.position.set(x, y, z);
      camera.lookAt(targetLookAtRef.current);

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [webGLSupported, isAutoRotate]);

  // 2. Build or Re-build the 3D Model when product or finish changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Remove existing window model
    if (modelInstanceRef.current && modelInstanceRef.current.root) {
      scene.remove(modelInstanceRef.current.root);
    }

    // Build new window model
    let instance;
    if (product.id === 'casement') {
      instance = buildCasementWindow(finish, openProgress);
    } else {
      instance = buildSlidingWindow(finish, openProgress);
    }

    modelInstanceRef.current = instance;
    scene.add(instance.root);
  }, [product, finish, openProgress]);

  // 3. Update Material texture and properties dynamically without rebuilding entire mesh
  useEffect(() => {
    if (modelInstanceRef.current && modelInstanceRef.current.frameMat) {
      const mat = modelInstanceRef.current.frameMat;
      const tex = createFinishTexture(finish);
      mat.color.set(finish.hex);
      mat.map = tex;
      mat.bumpMap = tex;
      mat.roughness = finish.roughness;
      mat.metalness = finish.metalness;
      mat.needsUpdate = true;
    }
  }, [finish]);

  // 4. Update Opening Mechanism progress
  useEffect(() => {
    if (modelInstanceRef.current && modelInstanceRef.current.setOpen) {
      modelInstanceRef.current.setOpen(openProgress);
    }
  }, [openProgress]);

  // 5. Handle Camera Preset change
  useEffect(() => {
    if (!cameraPreset) return;
    const ts = targetSphericalRef.current;

    switch (cameraPreset.id) {
      case 'front':
        ts.theta = 0;
        ts.phi = Math.PI / 2;
        ts.radius = 3.1;
        break;
      case 'isometric':
        ts.theta = 0.55;
        ts.phi = 1.35;
        ts.radius = 3.4;
        break;
      case 'side':
        ts.theta = 1.35;
        ts.phi = 1.45;
        ts.radius = 3.3;
        break;
      case 'detail':
        ts.theta = 0.35;
        ts.phi = 1.5;
        ts.radius = 2.1;
        break;
      default:
        break;
    }
  }, [cameraPreset]);

  // Pointer Interaction Handlers for smooth touch & mouse orbit
  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    previousPointerPosRef.current = { x: e.clientX, y: e.clientY };
    if (mountRef.current) mountRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;

    const deltaX = e.clientX - previousPointerPosRef.current.x;
    const deltaY = e.clientY - previousPointerPosRef.current.y;

    previousPointerPosRef.current = { x: e.clientX, y: e.clientY };

    const sensitivity = 0.005;
    targetSphericalRef.current.theta -= deltaX * sensitivity;
    targetSphericalRef.current.phi -= deltaY * sensitivity;
  };

  const handlePointerUp = (e) => {
    isDraggingRef.current = false;
    if (mountRef.current && mountRef.current.hasPointerCapture(e.pointerId)) {
      mountRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const zoomFactor = e.deltaY * 0.002;
    const ts = targetSphericalRef.current;
    ts.radius = Math.max(1.8, Math.min(5.5, ts.radius + zoomFactor));
  };

  const zoomIn = () => {
    targetSphericalRef.current.radius = Math.max(1.8, targetSphericalRef.current.radius - 0.4);
  };

  const zoomOut = () => {
    targetSphericalRef.current.radius = Math.min(5.5, targetSphericalRef.current.radius + 0.4);
  };

  const resetCamera = () => {
    targetSphericalRef.current = { radius: 3.4, theta: 0.55, phi: 1.35 };
    if (onResetView) onResetView();
  };

  if (!webGLSupported) {
    return (
      <div className="w-full h-[450px] sm:h-[550px] rounded-2xl bg-[#050B14] border border-white/10 flex flex-col items-center justify-center p-8 text-center">
        <Info className="w-12 h-12 text-[#E31B23] mb-4" />
        <h4 className="text-white font-bold text-lg mb-2">WebGL Acceleration Required</h4>
        <p className="text-slate-400 text-sm max-w-md mb-6">
          Your browser currently has WebGL acceleration disabled. You can preview our high-definition casement window below.
        </p>
        <img
          src="/assets/colour-window.jpg"
          alt="Radiant Window Systems Casement Preview"
          className="max-h-60 rounded-xl object-contain shadow-2xl border border-white/10"
        />
      </div>
    );
  }

  return (
    <div 
      className="relative w-full h-[460px] sm:h-[560px] lg:h-[620px] rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#08101E] to-[#040810] shadow-2xl select-none group"
    >
      {/* 3D WebGL Canvas Host */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
      />

      {/* Floating System Header Tag */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-[#E31B23] text-white font-mono text-[10px] font-bold tracking-wider uppercase shadow">
            3D REAL-TIME STUDIO
          </span>
          <span className="px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-slate-300 font-mono text-[10px]">
            {product.profileCode}
          </span>
        </div>
        <h3 className="text-white font-extrabold text-base sm:text-lg tracking-tight drop-shadow-md">
          {product.name}
        </h3>
        <span className="text-[11px] font-mono text-emerald-400">
          Finish: {finish.name} ({finish.category})
        </span>
      </div>

      {/* Camera & Interactive Controls Floating Island */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-[#050B14]/85 backdrop-blur-xl p-1.5 rounded-xl border border-white/15 shadow-xl">
        <button
          onClick={zoomIn}
          title="Zoom In"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={zoomOut}
          title="Zoom Out"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <div className="w-px h-5 bg-white/15"></div>
        <button
          onClick={onToggleAutoRotate}
          title={isAutoRotate ? 'Pause 360° Turntable' : 'Play 360° Turntable'}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            isAutoRotate 
              ? 'bg-[#E31B23] text-white shadow' 
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
        >
          <RotateCw className={`w-4 h-4 ${isAutoRotate ? 'animate-spin-slow' : ''}`} />
        </button>
        <button
          onClick={resetCamera}
          title="Reset Camera Angle"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Interactive Opening Mechanism Slider Bar */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#050B14]/90 backdrop-blur-xl p-3 sm:p-4 rounded-xl border border-white/15 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#E31B23]/20 border border-[#E31B23]/30 flex items-center justify-center text-[#E31B23] shrink-0">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Interactive Hardware Action
            </div>
            <div className="text-white text-xs font-bold">
              {product.mechanismType === 'hinged' ? 'Hinged Shutter Angle' : 'Horizontal Glide Slide'}:{' '}
              <span className="text-red-400 font-mono">
                {product.mechanismType === 'hinged'
                  ? `${Math.round(openProgress * product.maxOpen)}°`
                  : `${Math.round(openProgress * 100)}%`}
              </span>
            </div>
          </div>
        </div>

        {/* Range Slider */}
        <div className="flex-1 max-w-xs flex items-center gap-3">
          <span className="text-[10px] font-mono text-slate-400">Closed</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={openProgress}
            onChange={(e) => onOpenProgressChange(parseFloat(e.target.value))}
            className="w-full accent-[#E31B23] cursor-pointer h-1.5 bg-white/20 rounded-lg appearance-none"
          />
          <span className="text-[10px] font-mono text-slate-400">Open</span>
        </div>

        {/* Quick Open/Close Action Toggle */}
        <button
          onClick={() => onOpenProgressChange(openProgress > 0.05 ? 0 : 0.65)}
          className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold transition-colors shrink-0"
        >
          {openProgress > 0.05 ? 'Close Window' : 'Open Window'}
        </button>
      </div>

      {/* Helpful Hint on Hover */}
      <div className="absolute bottom-20 left-4 pointer-events-none hidden md:flex items-center gap-1.5 text-[10px] font-mono text-slate-400 bg-black/40 px-2 py-1 rounded backdrop-blur">
        <Eye className="w-3 h-3 text-red-400" />
        <span>Drag to rotate 360° • Scroll to zoom</span>
      </div>
    </div>
  );
};
