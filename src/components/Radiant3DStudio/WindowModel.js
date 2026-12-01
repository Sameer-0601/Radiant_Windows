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

  // 1. Fixed Outer Frame with central vertical mullion
  const outerFrame = createOuterFrame(width, height, frameDepth, frameThick, frameMat, true);
  root.add(outerFrame);

  const halfW = width / 2;
  const mullionThick = frameThick * 0.9;
  const bayW = (width - frameThick * 2 - mullionThick) / 2;
  const bayH = height - frameThick * 2;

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

  // Open / Close controller function
  const maxAngle = (65 * Math.PI) / 180;
  const setOpen = (progress) => {
    const p = Math.max(0, Math.min(1, progress));
    const angle = p * maxAngle;
    leftPivot.rotation.y = -angle;
    rightPivot.rotation.y = angle;
    // Rotate handles 90 deg when unlatched/open
    const handleTurn = Math.min(1, p * 4) * (Math.PI / 2);
    leftHandle.rotation.z = handleTurn;
    rightHandle.rotation.z = -handleTurn;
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

  // Front Left Sliding Sash
  const frontSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
  frontSash.name = 'FrontSlidingSash';
  const initialFrontX = -width / 4 + overlap / 4;
  frontSash.position.set(initialFrontX, 0, 0.028);

  const frontLock = createHandle(true, hardwareMat);
  frontLock.position.set(bayW / 2 - sashThick * 0.6, 0, sashDepth / 2 + 0.006);
  frontSash.add(frontLock);

  root.add(frontSash);

  // Rear Right Sliding Sash
  const rearSash = createSashPanel(bayW, bayH, sashDepth, sashThick, frameMat, glassMat);
  rearSash.name = 'RearSlidingSash';
  const initialRearX = width / 4 - overlap / 4;
  rearSash.position.set(initialRearX, 0, -0.028);

  const rearLock = createHandle(true, hardwareMat);
  rearLock.position.set(-bayW / 2 + sashThick * 0.6, 0, sashDepth / 2 + 0.006);
  rearSash.add(rearLock);

  root.add(rearSash);

  // Open / Close controller function
  const maxSlide = bayW - overlap;
  const setOpen = (progress) => {
    const slideOffset = Math.max(0, Math.min(1, progress)) * maxSlide;
    frontSash.position.x = initialFrontX + slideOffset;
  };

  setOpen(openProgress);

  return { root, setOpen, frameMat, type: 'sliding' };
}
