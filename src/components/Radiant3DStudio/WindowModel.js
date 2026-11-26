import * as THREE from 'three';

// Texture Cache to avoid redundant canvas allocations
const textureCache = new Map();

/**
 * Creates a procedural high-resolution woodgrain / micro-stippled texture
 * matching the exact ASA color and texture profile.
 */
export function createFinishTexture(finish) {
  const cacheKey = `${finish.id}-${finish.hex}`;
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey);
  }

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Parse primary and secondary hex
  const baseColor = finish.hex;
  const secondaryColor = finish.secondaryHex || finish.hex;

  // Base background fill
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);

  if (finish.tab === 'asa' && finish.grainScale > 0.4) {
    // Generate organic directional wood grain striations
    const numRings = 45;
    for (let i = 0; i < numRings; i++) {
      const y = Math.random() * 512;
      const height = Math.random() * 8 + 2;
      const alpha = Math.random() * 0.18 + 0.05;

      ctx.fillStyle = secondaryColor;
      ctx.globalAlpha = alpha;
      ctx.fillRect(0, y, 512, height);
    }

    // Add fine vertical fibers
    const numFibers = 600;
    for (let i = 0; i < numFibers; i++) {
      const x = Math.random() * 512;
      const width = Math.random() * 2 + 0.5;
      const alpha = Math.random() * 0.12 + 0.02;

      ctx.fillStyle = i % 2 === 0 ? secondaryColor : '#FFFFFF';
      ctx.globalAlpha = alpha;
      ctx.fillRect(x, 0, width, 512);
    }

    // Add subtle organic whorls
    for (let w = 0; w < 3; w++) {
      const cx = Math.random() * 512;
      const cy = Math.random() * 512;
      const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 60);
      grad.addColorStop(0, secondaryColor);
      grad.addColorStop(1, 'transparent');
      ctx.globalAlpha = 0.15;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 60, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Industrial micro-stippling for Grey and Shadow Black
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 14;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imgData, 0, 0);
  }

  ctx.globalAlpha = 1.0;

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates the outer fixed structural frame with jambs, sill, head, and optional mullion.
 */
function createOuterFrame(width, height, depth, frameThick, material, hasMullion = true) {
  const frameGroup = new THREE.Group();
  frameGroup.name = 'OuterFrame';

  const halfW = width / 2;
  const halfH = height / 2;

  // Outer profile geometry helper
  const makeBox = (w, h, d, x, y, z, name) => {
    const geom = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geom, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = name;
    frameGroup.add(mesh);
    return mesh;
  };

  // Top Head
  makeBox(width, frameThick, depth, 0, halfH - frameThick / 2, 0, 'Head');
  // Bottom Sill (slightly deeper exterior projection for realistic water runoff)
  makeBox(width + 0.06, frameThick * 1.1, depth + 0.04, 0, -halfH + frameThick / 2, 0.015, 'Sill');
  // Left Jamb
  makeBox(frameThick, height - frameThick * 2, depth, -halfW + frameThick / 2, 0, 0, 'LeftJamb');
  // Right Jamb
  makeBox(frameThick, height - frameThick * 2, depth, halfW - frameThick / 2, 0, 0, 'RightJamb');

  // Central Vertical Structural Mullion (Casement)
  if (hasMullion) {
    const mullionThick = frameThick * 0.9;
    makeBox(mullionThick, height - frameThick * 2, depth * 0.9, 0, 0, 0, 'Mullion');
  }

  return frameGroup;
}

/**
 * Creates an individual sash panel (perimeter frame, EPDM rubber gasket, DGU glass).
 */
function createSashPanel(w, h, depth, sashThick, frameMat, glassMat, gasketMat) {
  const sashGroup = new THREE.Group();

  const halfW = w / 2;
  const halfH = h / 2;

  // Sash border pieces
  const addPiece = (pw, ph, pd, px, py, pz) => {
    const geom = new THREE.BoxGeometry(pw, ph, pd);
    const mesh = new THREE.Mesh(geom, frameMat);
    mesh.position.set(px, py, pz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    sashGroup.add(mesh);
  };

  // 4 Sash borders
  addPiece(w, sashThick, depth, 0, halfH - sashThick / 2, 0); // top rail
  addPiece(w, sashThick, depth, 0, -halfH + sashThick / 2, 0); // bottom rail
  addPiece(sashThick, h - sashThick * 2, depth, -halfW + sashThick / 2, 0, 0); // left stile
  addPiece(sashThick, h - sashThick * 2, depth, halfW - sashThick / 2, 0, 0); // right stile

  // EPDM Gasket Rim
  const glassW = w - sashThick * 2;
  const glassH = h - sashThick * 2;
  const gasketGeom = new THREE.BoxGeometry(glassW + 0.01, glassH + 0.01, depth * 0.3);
  const gasketMesh = new THREE.Mesh(gasketGeom, gasketMat);
  gasketMesh.position.set(0, 0, 0);
  sashGroup.add(gasketMesh);

  // DGU Glass (Double Glazed Unit)
  const glassGeom = new THREE.BoxGeometry(glassW, glassH, depth * 0.2);
  const glassMesh = new THREE.Mesh(glassGeom, glassMat);
  glassMesh.position.set(0, 0, 0);
  glassMesh.name = 'GlassPane';
  sashGroup.add(glassMesh);

  return sashGroup;
}

/**
 * Creates modern architectural hardware (lever handle or flush lock).
 */
function createHandle(isSliding = false, hardwareMat) {
  const handleGroup = new THREE.Group();

  if (isSliding) {
    // Flush recessed architectural pull lock
    const plateGeom = new THREE.BoxGeometry(0.024, 0.18, 0.012);
    const plate = new THREE.Mesh(plateGeom, hardwareMat);
    plate.castShadow = true;
    handleGroup.add(plate);

    const latchGeom = new THREE.BoxGeometry(0.012, 0.06, 0.016);
    const latch = new THREE.Mesh(latchGeom, hardwareMat);
    latch.position.set(0, 0, 0.006);
    handleGroup.add(latch);
  } else {
    // Premium ergonomic casement lever handle with escutcheon
    const baseGeom = new THREE.BoxGeometry(0.028, 0.12, 0.012);
    const base = new THREE.Mesh(baseGeom, hardwareMat);
    base.castShadow = true;
    handleGroup.add(base);

    // Stem
    const stemGeom = new THREE.CylinderGeometry(0.008, 0.008, 0.028, 16);
    const stem = new THREE.Mesh(stemGeom, hardwareMat);
    stem.rotation.x = Math.PI / 2;
    stem.position.set(0, 0, 0.02);
    stem.castShadow = true;
    handleGroup.add(stem);

    // Lever arm
    const leverGeom = new THREE.BoxGeometry(0.018, 0.11, 0.012);
    const lever = new THREE.Mesh(leverGeom, hardwareMat);
    lever.position.set(0, -0.045, 0.034);
    lever.castShadow = true;
    handleGroup.add(lever);
  }

  return handleGroup;
}

/**
 * Builds the Complete 3D Casement Window Assembly
 */
export function buildCasementWindow(finish, openProgress = 0.25) {
  const root = new THREE.Group();
  root.name = 'CasementAssembly';

  const width = 1.6;
  const height = 1.7;
  const frameDepth = 0.11;
  const frameThick = 0.075;
  const sashThick = 0.065;
  const sashDepth = 0.07;

  // Materials
  const texture = createFinishTexture(finish);
  const frameMat = new THREE.MeshStandardMaterial({
    color: finish.hex,
    map: texture,
    roughness: finish.roughness,
    metalness: finish.metalness,
    bumpMap: texture,
    bumpScale: 0.003
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#E0F2FE',
    transmission: 0.88,
    opacity: 0.45,
    transparent: true,
    roughness: 0.05,
    metalness: 0.1,
    ior: 1.52,
    reflectivity: 0.6
  });

  const gasketMat = new THREE.MeshStandardMaterial({
    color: '#151719',
    roughness: 0.9,
    metalness: 0.05
  });

  const hardwareMat = new THREE.MeshStandardMaterial({
    color: '#2A2D32',
    metalness: 0.85,
    roughness: 0.25
  });

  // 1. Fixed Outer Frame with central vertical mullion
  const outerFrame = createOuterFrame(width, height, frameDepth, frameThick, frameMat, true);
  root.add(outerFrame);

  // Calculate internal dimensions for each sash
  const halfW = width / 2;
  const mullionThick = frameThick * 0.9;
  const bayW = (width - frameThick * 2 - mullionThick) / 2;
  const bayH = height - frameThick * 2;

  // 2. Left Shutter Assembly (Hinged at outer left edge)
  const leftHingeX = -halfW + frameThick;
  const leftPivot = new THREE.Group();
  leftPivot.name = 'LeftSashPivot';
  leftPivot.position.set(leftHingeX, 0, frameDepth * 0.15);

  const leftSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat, gasketMat);
  // Position sash center relative to pivot hinge
  leftSash.position.set(bayW / 2, 0, 0);
  leftPivot.add(leftSash);

  // Left Handle on meeting edge
  const leftHandle = createHandle(false, hardwareMat);
  leftHandle.position.set(bayW - sashThick * 0.6, 0, sashDepth / 2 + 0.01);
  leftSash.add(leftHandle);

  root.add(leftPivot);

  // 3. Right Shutter Assembly (Hinged at outer right edge)
  const rightHingeX = halfW - frameThick;
  const rightPivot = new THREE.Group();
  rightPivot.name = 'RightSashPivot';
  rightPivot.position.set(rightHingeX, 0, frameDepth * 0.15);

  const rightSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat, gasketMat);
  // Position sash center relative to pivot hinge
  rightSash.position.set(-bayW / 2, 0, 0);
  rightPivot.add(rightSash);

  // Right Handle on meeting edge
  const rightHandle = createHandle(false, hardwareMat);
  rightHandle.position.set(-bayW + sashThick * 0.6, 0, sashDepth / 2 + 0.01);
  rightSash.add(rightHandle);

  root.add(rightPivot);

  // Open / Close controller function
  const maxAngle = (65 * Math.PI) / 180;
  const setOpen = (progress) => {
    const angle = Math.max(0, Math.min(1, progress)) * maxAngle;
    leftPivot.rotation.y = -angle;
    rightPivot.rotation.y = angle;
  };

  setOpen(openProgress);

  return { root, setOpen, frameMat, type: 'casement' };
}

/**
 * Builds the Complete 3D Sliding Window Assembly
 */
export function buildSlidingWindow(finish, openProgress = 0.40) {
  const root = new THREE.Group();
  root.name = 'SlidingAssembly';

  const width = 1.8;
  const height = 1.6;
  const frameDepth = 0.14;
  const frameThick = 0.07;
  const sashThick = 0.06;
  const sashDepth = 0.055;

  // Materials
  const texture = createFinishTexture(finish);
  const frameMat = new THREE.MeshStandardMaterial({
    color: finish.hex,
    map: texture,
    roughness: finish.roughness,
    metalness: finish.metalness,
    bumpMap: texture,
    bumpScale: 0.003
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#E0F2FE',
    transmission: 0.88,
    opacity: 0.45,
    transparent: true,
    roughness: 0.05,
    metalness: 0.1,
    ior: 1.52,
    reflectivity: 0.6
  });

  const gasketMat = new THREE.MeshStandardMaterial({
    color: '#151719',
    roughness: 0.9,
    metalness: 0.05
  });

  const hardwareMat = new THREE.MeshStandardMaterial({
    color: '#2A2D32',
    metalness: 0.85,
    roughness: 0.25
  });

  // Track Rail Metallic Material
  const trackMat = new THREE.MeshStandardMaterial({
    color: '#9CA3AF',
    metalness: 0.8,
    roughness: 0.3
  });

  // 1. Fixed Multi-Track Outer Frame (No mullion needed for sliding)
  const outerFrame = createOuterFrame(width, height, frameDepth, frameThick, frameMat, false);
  root.add(outerFrame);

  // Add extruded bottom and top track rails
  const trackW = width - frameThick * 2;
  const railGeom = new THREE.BoxGeometry(trackW, 0.008, 0.006);

  // Front and Rear Bottom Rail
  const bRail1 = new THREE.Mesh(railGeom, trackMat);
  bRail1.position.set(0, -height / 2 + frameThick + 0.004, 0.028);
  root.add(bRail1);

  const bRail2 = new THREE.Mesh(railGeom, trackMat);
  bRail2.position.set(0, -height / 2 + frameThick + 0.004, -0.028);
  root.add(bRail2);

  // 2. Sliding Panels Dimensions
  const overlap = 0.06;
  const bayW = (width - frameThick * 2) / 2 + overlap / 2;
  const bayH = height - frameThick * 2 - 0.012;

  // Front Left Sliding Sash (on front track: z = +0.028)
  const frontSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat, gasketMat);
  frontSash.name = 'FrontSlidingSash';
  const initialFrontX = -width / 4 + overlap / 4;
  frontSash.position.set(initialFrontX, 0, 0.028);

  const frontLock = createHandle(true, hardwareMat);
  frontLock.position.set(bayW / 2 - sashThick * 0.6, 0, sashDepth / 2 + 0.006);
  frontSash.add(frontLock);

  root.add(frontSash);

  // Rear Right Sliding Sash (on rear track: z = -0.028)
  const rearSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat, gasketMat);
  rearSash.name = 'RearSlidingSash';
  const initialRearX = width / 4 - overlap / 4;
  rearSash.position.set(initialRearX, 0, -0.028);

  const rearLock = createHandle(true, hardwareMat);
  rearLock.position.set(-bayW / 2 + sashThick * 0.6, 0, sashDepth / 2 + 0.006);
  rearSash.add(rearLock);

  root.add(rearSash);

  // Open / Close controller function (Slide front sash horizontally to the right)
  const maxSlide = bayW - overlap;
  const setOpen = (progress) => {
    const slideOffset = Math.max(0, Math.min(1, progress)) * maxSlide;
    frontSash.position.x = initialFrontX + slideOffset;
  };

  setOpen(openProgress);

  return { root, setOpen, frameMat, type: 'sliding' };
}
