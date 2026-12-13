import * as THREE from 'three';

// Texture Cache to avoid redundant canvas allocations
const textureCache = new Map();

/**
 * Converts Hex string to RGB numbers
 */
function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16)
  };
}

/**
 * Creates authentic procedural high-resolution woodgrain and tactile bump textures
 * matching the approved ASA finishes (Golden Oak, Dark Oak, Walnut, Mahogany, Grey, Black).
 */
export function createFinishTextures(finish) {
  const cacheKey = `${finish.id}-${finish.hex}`;
  if (textureCache.has(cacheKey)) {
    return textureCache.get(cacheKey);
  }

  const size = 512;

  // 1. Color Texture Canvas
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  // 2. Tactile Bump Map Canvas (Grayscale depth)
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext('2d');

  const baseRgb = hexToRgb(finish.hex);
  const darkRgb = hexToRgb(finish.secondaryHex || finish.hex);

  // Compute bright highlight color
  const lightRgb = {
    r: Math.min(255, Math.round(baseRgb.r * 1.25 + 20)),
    g: Math.min(255, Math.round(baseRgb.g * 1.25 + 15)),
    b: Math.min(255, Math.round(baseRgb.b * 1.25 + 10))
  };

  const imgData = ctx.createImageData(size, size);
  const bumpData = bumpCtx.createImageData(size, size);
  const data = imgData.data;
  const bData = bumpData.data;

  if (finish.tab === 'asa' && finish.grainScale > 0.4) {
    // Generate organic timber grain waves
    const freq1 = 22.0;
    const freq2 = 65.0;

    for (let y = 0; y < size; y++) {
      const ny = y / size;
      // Natural organic wave distortion along length
      const warp = Math.sin(ny * 8.0) * 0.09 + Math.cos(ny * 3.5) * 0.05;

      for (let x = 0; x < size; x++) {
        const nx = x / size;

        // 1. Primary growth grain rings
        const ringCoord = (nx + warp) * freq1;
        let ringVal = Math.sin(ringCoord) * 0.5 + 0.5;
        ringVal = Math.pow(ringVal, 1.8);

        // 2. Secondary fine timber fibers
        const fineCoord = (nx + warp * 0.5) * freq2;
        let fineVal = Math.sin(fineCoord) * 0.5 + 0.5;
        fineVal = Math.pow(fineVal, 3.0);

        // Combined organic grain intensity
        const grain = Math.min(1.0, Math.max(0.0, ringVal * 0.68 + fineVal * 0.32));

        const idx = (y * size + x) * 4;

        // Blend color between dark earlywood and base latewood
        data[idx] = Math.round(baseRgb.r * (1.0 - grain) + darkRgb.r * grain + (lightRgb.r - baseRgb.r) * (1.0 - ringVal) * 0.28);
        data[idx + 1] = Math.round(baseRgb.g * (1.0 - grain) + darkRgb.g * grain + (lightRgb.g - baseRgb.g) * (1.0 - ringVal) * 0.28);
        data[idx + 2] = Math.round(baseRgb.b * (1.0 - grain) + darkRgb.b * grain + (lightRgb.b - baseRgb.b) * (1.0 - ringVal) * 0.28);
        data[idx + 3] = 255;

        // Grayscale Bump Map: grooves are darker, timber ridges are lighter
        const bumpVal = Math.round(grain * 190 + (1.0 - ringVal) * 65);
        bData[idx] = bumpVal;
        bData[idx + 1] = bumpVal;
        bData[idx + 2] = bumpVal;
        bData[idx + 3] = 255;
      }
    }
  } else {
    // Industrial micro-textured stippling for Grey and Shadow Black
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 22;
      data[i] = Math.min(255, Math.max(0, Math.round(baseRgb.r + noise)));
      data[i + 1] = Math.min(255, Math.max(0, Math.round(baseRgb.g + noise)));
      data[i + 2] = Math.min(255, Math.max(0, Math.round(baseRgb.b + noise)));
      data[i + 3] = 255;

      const bVal = Math.min(255, Math.max(0, Math.round(128 + noise * 3)));
      bData[i] = bVal;
      bData[i + 1] = bVal;
      bData[i + 2] = bVal;
      bData[i + 3] = 255;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  bumpCtx.putImageData(bumpData, 0, 0);

  const colorTexture = new THREE.CanvasTexture(colorCanvas);
  colorTexture.wrapS = THREE.RepeatWrapping;
  colorTexture.wrapT = THREE.RepeatWrapping;
  colorTexture.repeat.set(1.5, 3.5);

  const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
  bumpTexture.wrapS = THREE.RepeatWrapping;
  bumpTexture.wrapT = THREE.RepeatWrapping;
  bumpTexture.repeat.set(1.5, 3.5);

  const result = { colorTexture, bumpTexture };
  textureCache.set(cacheKey, result);
  return result;
}

/**
 * Creates outer structural frame with jambs, sill, head, and optional central mullion.
 */
function createOuterFrame(width, height, depth, frameThick, material, hasMullion = true) {
  const frameGroup = new THREE.Group();
  frameGroup.name = 'OuterFrame';

  const halfW = width / 2;
  const halfH = height / 2;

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
  // Bottom Sill (profile projection for authentic sill drainage)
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
 * Creates an individual sash panel (perimeter frame, EPDM rubber gasket, crystal clear DGU glass).
 */
function createSashPanel(w, h, depth, sashThick, frameMat, glassMat) {
  const sashGroup = new THREE.Group();

  const halfW = w / 2;
  const halfH = h / 2;

  const addPiece = (pw, ph, pd, px, py, pz) => {
    const geom = new THREE.BoxGeometry(pw, ph, pd);
    const mesh = new THREE.Mesh(geom, frameMat);
    mesh.position.set(px, py, pz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    sashGroup.add(mesh);
  };

  // 4 Sash frame borders
  addPiece(w, sashThick, depth, 0, halfH - sashThick / 2, 0); // top rail
  addPiece(w, sashThick, depth, 0, -halfH + sashThick / 2, 0); // bottom rail
  addPiece(sashThick, h - sashThick * 2, depth, -halfW + sashThick / 2, 0, 0); // left stile
  addPiece(sashThick, h - sashThick * 2, depth, halfW - sashThick / 2, 0, 0); // right stile

  // Crystal Clear DGU Glass (Double Glazed Unit with subtle sky tint and realistic transparency)
  const glassW = w - sashThick * 2;
  const glassH = h - sashThick * 2;
  const glassGeom = new THREE.BoxGeometry(glassW, glassH, 0.012);
  const glassMesh = new THREE.Mesh(glassGeom, glassMat);
  glassMesh.position.set(0, 0, 0);
  glassMesh.name = 'GlassPane';
  sashGroup.add(glassMesh);

  return sashGroup;
}

/**
 * Creates modern architectural hardware.
 */
function createHandle(isSliding = false, hardwareMat) {
  const handleGroup = new THREE.Group();

  if (isSliding) {
    const plateGeom = new THREE.BoxGeometry(0.024, 0.18, 0.012);
    const plate = new THREE.Mesh(plateGeom, hardwareMat);
    plate.castShadow = true;
    handleGroup.add(plate);

    const latchGeom = new THREE.BoxGeometry(0.012, 0.06, 0.016);
    const latch = new THREE.Mesh(latchGeom, hardwareMat);
    latch.position.set(0, 0, 0.006);
    handleGroup.add(latch);
  } else {
    const baseGeom = new THREE.BoxGeometry(0.028, 0.12, 0.012);
    const base = new THREE.Mesh(baseGeom, hardwareMat);
    base.castShadow = true;
    handleGroup.add(base);

    const stemGeom = new THREE.CylinderGeometry(0.008, 0.008, 0.028, 16);
    const stem = new THREE.Mesh(stemGeom, hardwareMat);
    stem.rotation.x = Math.PI / 2;
    stem.position.set(0, 0, 0.02);
    stem.castShadow = true;
    handleGroup.add(stem);

    const leverGeom = new THREE.BoxGeometry(0.018, 0.11, 0.012);
    const lever = new THREE.Mesh(leverGeom, hardwareMat);
    lever.position.set(0, -0.045, 0.034);
    lever.castShadow = true;
    handleGroup.add(lever);
  }

  return handleGroup;
}

/**
 * Creates realistic architectural glass material with subtle reflections and clean transparency.
 */
export function createGlassMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: '#D4EEF9',
    transparent: true,
    opacity: 0.32,
    roughness: 0.05,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    reflectivity: 0.85
  });
}

/**
 * Optional Mosquito Mesh 3D Component Slot
 * Renders a removable mosquito mesh screen assembly when enabled.
 */
export function attachMosquitoMeshComponent(root, meshOptions = null) {
  if (!meshOptions || !meshOptions.enabled) return null;

  const { width = 1.6, height = 1.7, zOffset = -0.075 } = meshOptions;
  const meshGroup = new THREE.Group();
  meshGroup.name = 'MosquitoMeshAssembly';

  const frameMat = new THREE.MeshStandardMaterial({
    color: '#1F242B',
    roughness: 0.45,
    metalness: 0.35
  });

  const screenMat = new THREE.MeshStandardMaterial({
    color: '#0F141A',
    transparent: true,
    opacity: 0.38,
    roughness: 0.85,
    metalness: 0.1,
    side: THREE.DoubleSide
  });

  const mW = width - 0.14;
  const mH = height - 0.14;
  const border = 0.025;
  const depth = 0.014;

  // Slim perimeter mesh frame
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(mW, border, depth), frameMat);
  topBar.position.set(0, mH / 2 - border / 2, 0);
  meshGroup.add(topBar);

  const bottomBar = new THREE.Mesh(new THREE.BoxGeometry(mW, border, depth), frameMat);
  bottomBar.position.set(0, -mH / 2 + border / 2, 0);
  meshGroup.add(bottomBar);

  const leftBar = new THREE.Mesh(new THREE.BoxGeometry(border, mH - border * 2, depth), frameMat);
  leftBar.position.set(-mW / 2 + border / 2, 0, 0);
  meshGroup.add(leftBar);

  const rightBar = new THREE.Mesh(new THREE.BoxGeometry(border, mH - border * 2, depth), frameMat);
  rightBar.position.set(mW / 2 - border / 2, 0, 0);
  meshGroup.add(rightBar);

  // Fine mesh screen plane
  const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(mW - border * 2, mH - border * 2), screenMat);
  meshGroup.add(screenPlane);

  meshGroup.position.set(0, 0, zOffset);
  root.add(meshGroup);
  return meshGroup;
}

/**
 * Builds the Complete 3D Casement Window Assembly
 * Supports 'casement-2' (2-panel) and 'casement-3' (3-panel with fixed centre).
 */
export function buildCasementWindow(finish, openProgress = 0.25, options = {}) {
  const { variantId = 'casement-2', panelOpen = null, meshOptions = null } = options;
  const isThreePanel = variantId === 'casement-3';

  const root = new THREE.Group();
  root.name = 'CasementAssembly';

  const width = isThreePanel ? 2.1 : 1.6;
  const height = 1.7;
  const frameDepth = 0.11;
  const frameThick = 0.075;
  const sashThick = 0.065;
  const sashDepth = 0.07;

  // Materials
  const { colorTexture, bumpTexture } = createFinishTextures(finish);
  const frameMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF', // Set to white so texture renders at 100% natural richness
    map: colorTexture,
    bumpMap: bumpTexture,
    bumpScale: 0.018,
    roughness: finish.roughness,
    metalness: finish.metalness
  });

  const glassMat = createGlassMaterial();

  const hardwareMat = new THREE.MeshStandardMaterial({
    color: '#2A2D32',
    metalness: 0.85,
    roughness: 0.25
  });

  // 1. Fixed Outer Frame
  const outerFrame = createOuterFrame(width, height, frameDepth, frameThick, frameMat, !isThreePanel);
  root.add(outerFrame);

  const halfW = width / 2;
  const mullionThick = frameThick * 0.9;
  const bayH = height - frameThick * 2;
  const bayW = isThreePanel
    ? (width - frameThick * 2 - mullionThick * 2) / 3
    : (width - frameThick * 2 - mullionThick) / 2;

  if (isThreePanel) {
    // Two vertical mullions separating Left, Fixed Centre, and Right bays
    const mullionGeom = new THREE.BoxGeometry(mullionThick, bayH, frameDepth * 0.95);
    const mullionOffset = bayW / 2 + mullionThick / 2;

    const leftMullion = new THREE.Mesh(mullionGeom, frameMat);
    leftMullion.position.set(-mullionOffset, 0, 0);
    leftMullion.castShadow = true;
    leftMullion.receiveShadow = true;
    root.add(leftMullion);

    const rightMullion = new THREE.Mesh(mullionGeom, frameMat);
    rightMullion.position.set(mullionOffset, 0, 0);
    rightMullion.castShadow = true;
    rightMullion.receiveShadow = true;
    root.add(rightMullion);

    // Fixed Centre Panel (non-opening, no handle)
    const centrePanel = createSashPanel(bayW, bayH, sashDepth * 0.85, sashThick * 0.85, frameMat, glassMat);
    centrePanel.name = 'FixedCentrePanel';
    centrePanel.position.set(0, 0, 0);
    root.add(centrePanel);
  }

  // 2. Left Shutter Assembly (Hinged at outer left edge)
  const leftHingeX = -halfW + frameThick;
  const leftPivot = new THREE.Group();
  leftPivot.name = 'LeftSashPivot';
  leftPivot.position.set(leftHingeX, 0, frameDepth * 0.15);

  const leftSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
  leftSash.position.set(bayW / 2, 0, 0);
  leftPivot.add(leftSash);

  const leftHandle = createHandle(false, hardwareMat);
  leftHandle.position.set(bayW / 2 - sashThick * 0.5, 0, sashDepth / 2 + 0.008);
  leftSash.add(leftHandle);

  root.add(leftPivot);

  // 3. Right Shutter Assembly (Hinged at outer right edge)
  const rightHingeX = halfW - frameThick;
  const rightPivot = new THREE.Group();
  rightPivot.name = 'RightSashPivot';
  rightPivot.position.set(rightHingeX, 0, frameDepth * 0.15);

  const rightSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
  rightSash.position.set(-bayW / 2, 0, 0);
  rightPivot.add(rightSash);

  const rightHandle = createHandle(false, hardwareMat);
  rightHandle.position.set(-bayW / 2 + sashThick * 0.5, 0, sashDepth / 2 + 0.008);
  rightSash.add(rightHandle);

  root.add(rightPivot);

  // Open / Close controller function (supports unified number or independent { left, right })
  const maxAngle = (65 * Math.PI) / 180;
  const setOpen = (progressOrMap) => {
    const leftVal = typeof progressOrMap === 'object' && progressOrMap !== null
      ? (progressOrMap.left ?? 0)
      : progressOrMap;
    const rightVal = typeof progressOrMap === 'object' && progressOrMap !== null
      ? (progressOrMap.right ?? 0)
      : progressOrMap;

    const pL = Math.max(0, Math.min(1, leftVal));
    const pR = Math.max(0, Math.min(1, rightVal));

    leftPivot.rotation.y = -(pL * maxAngle);
    rightPivot.rotation.y = pR * maxAngle;

    leftHandle.rotation.z = Math.min(1, pL * 4) * (Math.PI / 2);
    rightHandle.rotation.z = -Math.min(1, pR * 4) * (Math.PI / 2);
  };

  setOpen(panelOpen || openProgress);
  attachMosquitoMeshComponent(root, meshOptions?.enabled ? { enabled: true, width, height, zOffset: -frameDepth / 2 - 0.012 } : null);

  return { root, setOpen, frameMat, type: 'casement', variantId };
}

/**
 * Builds the Complete 3D Sliding Window Assembly
 * Supports 'sliding-2' (2-track, 2 panels) and 'sliding-3' (3-track, 3 panels).
 */
export function buildSlidingWindow(finish, openProgress = 0.40, options = {}) {
  const { variantId = 'sliding-2', panelOpen = null, meshOptions = null } = options;
  const isThreeTrack = variantId === 'sliding-3';

  const root = new THREE.Group();
  root.name = 'SlidingAssembly';

  const width = isThreeTrack ? 2.2 : 1.8;
  const height = 1.6;
  const frameDepth = isThreeTrack ? 0.17 : 0.14;
  const frameThick = 0.07;
  const sashThick = 0.06;
  const sashDepth = 0.044;

  // Materials
  const { colorTexture, bumpTexture } = createFinishTextures(finish);
  const frameMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    map: colorTexture,
    bumpMap: bumpTexture,
    bumpScale: 0.018,
    roughness: finish.roughness,
    metalness: finish.metalness
  });

  const glassMat = createGlassMaterial();

  const hardwareMat = new THREE.MeshStandardMaterial({
    color: '#2A2D32',
    metalness: 0.85,
    roughness: 0.25
  });

  const trackMat = new THREE.MeshStandardMaterial({
    color: '#9CA3AF',
    metalness: 0.8,
    roughness: 0.3
  });

  // 1. Fixed Multi-Track Outer Frame
  const outerFrame = createOuterFrame(width, height, frameDepth, frameThick, frameMat, false);
  root.add(outerFrame);

  const trackW = width - frameThick * 2;
  const railGeom = new THREE.BoxGeometry(trackW, 0.008, 0.006);
  const railY = -height / 2 + frameThick + 0.004;

  const trackZPositions = isThreeTrack ? [0.044, 0, -0.044] : [0.028, -0.028];
  trackZPositions.forEach((zPos) => {
    const rail = new THREE.Mesh(railGeom, trackMat);
    rail.position.set(0, railY, zPos);
    root.add(rail);
  });

  // 2. Sliding Panels Dimensions
  const overlap = 0.05;
  const bayH = height - frameThick * 2 - 0.012;

  if (isThreeTrack) {
    const bayW = (trackW + overlap * 2) / 3;
    const maxSlide = trackW - bayW;

    const initialX1 = -trackW / 2 + bayW / 2;
    const initialX2 = 0;
    const initialX3 = trackW / 2 - bayW / 2;

    const frontSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
    frontSash.name = 'Track1SlidingSash';
    frontSash.position.set(initialX1, 0, trackZPositions[0]);
    const lock1 = createHandle(true, hardwareMat);
    lock1.position.set(bayW / 2 - sashThick * 0.6, 0, sashDepth / 2 + 0.006);
    frontSash.add(lock1);
    root.add(frontSash);

    const middleSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
    middleSash.name = 'Track2SlidingSash';
    middleSash.position.set(initialX2, 0, trackZPositions[1]);
    const lock2 = createHandle(true, hardwareMat);
    lock2.position.set(-bayW / 2 + sashThick * 0.6, 0, sashDepth / 2 + 0.006);
    middleSash.add(lock2);
    root.add(middleSash);

    const rearSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
    rearSash.name = 'Track3SlidingSash';
    rearSash.position.set(initialX3, 0, trackZPositions[2]);
    const lock3 = createHandle(true, hardwareMat);
    lock3.position.set(-bayW / 2 + sashThick * 0.6, 0, sashDepth / 2 + 0.006);
    rearSash.add(lock3);
    root.add(rearSash);

    const setOpen = (progressOrMap) => {
      const p1 = typeof progressOrMap === 'object' && progressOrMap !== null ? (progressOrMap.panel1 ?? 0) : progressOrMap;
      const p2 = typeof progressOrMap === 'object' && progressOrMap !== null ? (progressOrMap.panel2 ?? 0) : 0;
      const p3 = typeof progressOrMap === 'object' && progressOrMap !== null ? (progressOrMap.panel3 ?? 0) : 0;

      frontSash.position.x = initialX1 + Math.max(0, Math.min(1, p1)) * maxSlide;
      // Centre panel can slide right by half maxSlide
      middleSash.position.x = initialX2 + Math.max(0, Math.min(1, p2)) * (maxSlide / 2);
      // Rear panel slides left
      rearSash.position.x = initialX3 - Math.max(0, Math.min(1, p3)) * maxSlide;
    };

    setOpen(panelOpen || openProgress);
    attachMosquitoMeshComponent(root, meshOptions?.enabled ? { enabled: true, width, height, zOffset: -frameDepth / 2 - 0.012 } : null);

    return { root, setOpen, frameMat, type: 'sliding', variantId };
  }

  // 2-Track Sliding
  const bayW = trackW / 2 + overlap / 2;
  const maxSlide = bayW - overlap;
  const initialFrontX = -width / 4 + overlap / 4;
  const initialRearX = width / 4 - overlap / 4;

  const frontSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
  frontSash.name = 'FrontSlidingSash';
  frontSash.position.set(initialFrontX, 0, trackZPositions[0]);

  const frontLock = createHandle(true, hardwareMat);
  frontLock.position.set(bayW / 2 - sashThick * 0.6, 0, sashDepth / 2 + 0.006);
  frontSash.add(frontLock);
  root.add(frontSash);

  const rearSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
  rearSash.name = 'RearSlidingSash';
  rearSash.position.set(initialRearX, 0, trackZPositions[1]);

  const rearLock = createHandle(true, hardwareMat);
  rearLock.position.set(-bayW / 2 + sashThick * 0.6, 0, sashDepth / 2 + 0.006);
  rearSash.add(rearLock);
  root.add(rearSash);

  const setOpen = (progressOrMap) => {
    const p1 = typeof progressOrMap === 'object' && progressOrMap !== null ? (progressOrMap.panel1 ?? 0) : progressOrMap;
    const p2 = typeof progressOrMap === 'object' && progressOrMap !== null ? (progressOrMap.panel2 ?? 0) : 0;
    frontSash.position.x = initialFrontX + Math.max(0, Math.min(1, p1)) * maxSlide;
    rearSash.position.x = initialRearX - Math.max(0, Math.min(1, p2)) * maxSlide;
  };

  setOpen(panelOpen || openProgress);
  attachMosquitoMeshComponent(root, meshOptions?.enabled ? { enabled: true, width, height, zOffset: -frameDepth / 2 - 0.012 } : null);

  return { root, setOpen, frameMat, type: 'sliding', variantId };
}
