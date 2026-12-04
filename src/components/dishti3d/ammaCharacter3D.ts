import * as THREE from 'three';
import {
  RIG_DIMENSIONS,
  type ArmRigState,
  type CharacterRigPose,
} from '../../utils/dishtiRigAnimation';

export interface ArmBoneGroup {
  shoulder: THREE.Bone;
  upperArm: THREE.Bone;
  elbow: THREE.Bone;
  wrist: THREE.Bone;
  hand: THREE.Bone;
  handMount: THREE.Group;
  fingerKnuckles: THREE.Group[];
  thumbKnuckle: THREE.Group;
}

export interface DishtiCharacterHandles {
  root: THREE.Group;
  hips: THREE.Bone;
  spine: THREE.Bone;
  chest: THREE.Bone;
  neck: THREE.Bone;
  head: THREE.Bone;
  leftArm: ArmBoneGroup;
  rightArm: ArmBoneGroup;
  applyPose: (pose: CharacterRigPose, propNode: THREE.Object3D) => void;
  setAmmaPhoto: (photoUrl: string | null, maxAnisotropy?: number) => void;
  dispose: () => void;
}

function createProceduralCanvas(w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

/**
 * Generates Kanjeevaram dark-teal silk saree texture with woven gold zari border & buttis.
 */
function createSareeSkirtTexture(maxAnisotropy: number): THREE.CanvasTexture | null {
  const canvas = createProceduralCanvas(512, 512);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Rich deep teal silk gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#094E45');
  grad.addColorStop(0.45, '#0D655A');
  grad.addColorStop(0.86, '#0A544B');
  grad.addColorStop(1, '#08413A');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical silk pleat sheen stripes
  for (let x = 0; x < 512; x += 16) {
    ctx.fillStyle = x % 32 === 0 ? 'rgba(42, 148, 134, 0.14)' : 'rgba(4, 34, 30, 0.18)';
    ctx.fillRect(x, 0, 8, 455);
  }

  // Woven gold floral butti motifs across the saree body
  const drawButti = (cx: number, cy: number, scale = 1) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#E0A83A';
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.quadraticCurveTo(6, -3, 0, 9);
    ctx.quadraticCurveTo(-6, -3, 0, -10);
    ctx.fill();
    ctx.fillStyle = '#F5CC6C';
    ctx.beginPath();
    ctx.arc(0, -1, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  for (let row = 0; row < 5; row++) {
    const y = 55 + row * 78;
    const offset = row % 2 === 0 ? 32 : 64;
    for (let x = offset; x < 512; x += 72) {
      drawButti(x, y, 0.95);
    }
  }

  // Wide woven gold zari hem border (bottom ~12% of saree skirt)
  const borderTop = 446;
  const zariGrad = ctx.createLinearGradient(0, borderTop, 0, 512);
  zariGrad.addColorStop(0, '#C58B22');
  zariGrad.addColorStop(0.25, '#ECC159');
  zariGrad.addColorStop(0.55, '#D79D2D');
  zariGrad.addColorStop(0.85, '#F3CA68');
  zariGrad.addColorStop(1, '#B37A18');
  ctx.fillStyle = zariGrad;
  ctx.fillRect(0, borderTop, 512, 512 - borderTop);

  // Temple triangle upper edge on zari border
  ctx.fillStyle = '#DFAA3B';
  for (let x = 0; x < 512; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, borderTop);
    ctx.lineTo(x + 8, borderTop - 9);
    ctx.lineTo(x + 16, borderTop);
    ctx.closePath();
    ctx.fill();
  }

  // Fine dark-teal & gold woven border pinstripes + diamond lattice
  ctx.fillStyle = '#08463E';
  ctx.fillRect(0, borderTop + 6, 512, 3);
  ctx.fillRect(0, borderTop + 44, 512, 3);

  ctx.fillStyle = '#B87E1B';
  for (let x = 8; x < 512; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, borderTop + 14);
    ctx.lineTo(x + 6, borderTop + 25);
    ctx.lineTo(x, borderTop + 36);
    ctx.lineTo(x - 6, borderTop + 25);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.max(1, maxAnisotropy);
  return tex;
}

/**
 * Generates wide gold zari woven border texture for the diagonal pallu and cascading side pallu.
 */
function createPalluZariTexture(maxAnisotropy: number): THREE.CanvasTexture | null {
  const canvas = createProceduralCanvas(256, 512);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Dark teal silk body + wide gold zari border edge
  ctx.fillStyle = '#0B5E54';
  ctx.fillRect(0, 0, 256, 512);

  // Woven gold buttis on teal side
  ctx.fillStyle = '#DFA73A';
  for (let y = 36; y < 480; y += 76) {
    ctx.beginPath();
    ctx.ellipse(72, y, 7, 11, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wide gold zari stripe on right half
  const zari = ctx.createLinearGradient(132, 0, 256, 0);
  zari.addColorStop(0, '#C58A20');
  zari.addColorStop(0.35, '#F0C45C');
  zari.addColorStop(0.7, '#D79D2D');
  zari.addColorStop(1, '#BD811A');
  ctx.fillStyle = zari;
  ctx.fillRect(132, 0, 124, 512);

  // Korvai temple edge along zari seam
  ctx.fillStyle = '#E5B243';
  for (let y = 0; y < 512; y += 16) {
    ctx.beginPath();
    ctx.moveTo(132, y);
    ctx.lineTo(122, y + 8);
    ctx.lineTo(132, y + 16);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = '#08463E';
  ctx.fillRect(142, 0, 4, 512);
  ctx.fillRect(236, 0, 4, 512);

  ctx.fillStyle = '#BA811C';
  for (let y = 12; y < 512; y += 22) {
    ctx.beginPath();
    ctx.moveTo(190, y - 7);
    ctx.lineTo(202, y);
    ctx.lineTo(190, y + 7);
    ctx.lineTo(178, y);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.max(1, maxAnisotropy);
  return tex;
}

/**
 * Generates pink silk brocade blouse texture with gold micro-buttis.
 */
function createBlouseTexture(maxAnisotropy: number): THREE.CanvasTexture | null {
  const canvas = createProceduralCanvas(256, 256);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#DF698E');
  grad.addColorStop(0.55, '#D45B82');
  grad.addColorStop(1, '#BC486E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = 'rgba(243, 200, 96, 0.55)';
  for (let row = 0; row < 8; row++) {
    const y = 16 + row * 32;
    const xOff = row % 2 === 0 ? 16 : 32;
    for (let x = xOff; x < 256; x += 32) {
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.max(1, maxAnisotropy);
  return tex;
}

/**
 * Creates a sculpted Kanjeevaram saree skirt with organic vertical pleat ripples baked into the lathe mesh.
 */
function createPleatedSkirtGeometry(): THREE.BufferGeometry {
  const profile = [
    new THREE.Vector2(0.128, -0.855), // Ankle hem (just above bare toes)
    new THREE.Vector2(0.132, -0.76),
    new THREE.Vector2(0.138, -0.58),
    new THREE.Vector2(0.148, -0.34),
    new THREE.Vector2(0.154, -0.14),
    new THREE.Vector2(0.138, 0.025), // Fitted waist
  ];
  const geo = new THREE.LatheGeometry(profile, 44);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(x, z);
    // Front Kosuvu pleat waves where z > 0 and |angle| < 0.55
    const frontWeight = Math.max(0, 1 - Math.abs(angle) / 0.62);
    const verticalWeight = THREE.MathUtils.clamp((-y - 0.02) / 0.8, 0, 1);
    const ripple =
      Math.sin(angle * 22) * 0.011 * frontWeight * verticalWeight +
      Math.sin(angle * 6) * 0.005 * verticalWeight;
    const r = Math.hypot(x, z);
    if (r > 1e-4) {
      const scale = (r + ripple) / r;
      pos.setX(i, x * scale);
      pos.setZ(i, z * scale);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export function createDishtiCharacterRig(
  initialPhotoUrl: string | null,
  maxAnisotropy = 4
): DishtiCharacterHandles {
  const root = new THREE.Group();
  root.name = 'AmmaDishtiCharacter';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  let activeFaceTexture: THREE.Texture | null = null;
  let disposed = false;

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture | null>(t: T): T => {
    if (t) textures.push(t);
    return t;
  };

  const sareeSkirtTex = trackTex(createSareeSkirtTexture(maxAnisotropy));
  const palluZariTex = trackTex(createPalluZariTexture(maxAnisotropy));
  const blouseTex = trackTex(createBlouseTexture(maxAnisotropy));

  // Devotional Kanjeevaram palette faithfully matching Screenshot_2026-12-04_113711_80c9f8a4.png
  const skinMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd99c72,
      roughness: 0.56,
      metalness: 0.02,
    })
  );
  const hairMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1d1614,
      roughness: 0.72,
      metalness: 0.04,
    })
  );
  const blouseMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: blouseTex ? 0xffffff : 0xda6288,
      ...(blouseTex ? { map: blouseTex } : {}),
      roughness: 0.52,
      metalness: 0.04,
      sheen: 0.5,
      sheenColor: new THREE.Color(0xffc7d9),
      sheenRoughness: 0.45,
    })
  );
  const sareeTealMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: sareeSkirtTex ? 0xffffff : 0x0b5e54,
      ...(sareeSkirtTex ? { map: sareeSkirtTex } : {}),
      roughness: 0.52,
      metalness: 0.07,
      sheen: 0.6,
      sheenColor: new THREE.Color(0x47ab9c),
      sheenRoughness: 0.45,
    })
  );
  const sareePalluMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: palluZariTex ? 0xffffff : 0x0b5e54,
      ...(palluZariTex ? { map: palluZariTex } : {}),
      roughness: 0.48,
      metalness: 0.14,
      sheen: 0.55,
      sheenColor: new THREE.Color(0x74bfb3),
      side: THREE.DoubleSide,
    })
  );
  const sareePlainTealMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0a534a,
      roughness: 0.56,
      metalness: 0.06,
      sheen: 0.5,
      sheenColor: new THREE.Color(0x3a9a8d),
    })
  );
  const goldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe2a836,
      roughness: 0.25,
      metalness: 0.84,
    })
  );
  const orangeBorderMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xf2921d, // Exact vibrant orange/gold circular ring matching reference
      toneMapped: false,
    })
  );
  const innerGoldRingMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xe7a52a,
      toneMapped: false,
    })
  );
  const rubyGemMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb01b28,
      roughness: 0.24,
      metalness: 0.18,
    })
  );
  const bangleTealMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0d5c52,
      roughness: 0.3,
      metalness: 0.22,
    })
  );
  const jasmineMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfbf7ea,
      roughness: 0.7,
      metalness: 0.02,
    })
  );

  // Seamless unlit face-oval texture material (no circular placeholder, no fake default face)
  const facePhotoMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
      transparent: true,
    })
  );

  // 1. Hierarchical Skeletal Bones
  const hips = new THREE.Bone();
  hips.name = 'Hips';
  hips.position.set(0, RIG_DIMENSIONS.hipsRestY, 0);
  root.add(hips);

  const spine = new THREE.Bone();
  spine.name = 'Spine';
  spine.position.set(0, RIG_DIMENSIONS.spineOffsetY, 0);
  hips.add(spine);

  const chest = new THREE.Bone();
  chest.name = 'Chest';
  chest.position.set(0, RIG_DIMENSIONS.chestOffsetY, 0);
  spine.add(chest);

  const neck = new THREE.Bone();
  neck.name = 'Neck';
  neck.position.set(0, RIG_DIMENSIONS.neckOffsetY, 0);
  chest.add(neck);

  const head = new THREE.Bone();
  head.name = 'Head';
  head.position.set(0, RIG_DIMENSIONS.headOffsetY, 0);
  neck.add(head);

  // 2. Bare Feet with Natural Sculpted Toes Resting Flush at y = 0 (Matching Reference)
  [-1, 1].forEach((sideSign) => {
    const footGroup = new THREE.Group();
    footGroup.position.set(sideSign * 0.056, 0, 0.025);

    const forefoot = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.028, 14, 12)),
      skinMat
    );
    forefoot.scale.set(1.02, 0.44, 1.85);
    forefoot.position.set(0, 0.013, 0.022);
    forefoot.castShadow = true;
    footGroup.add(forefoot);

    // 5 sculpted bare toes per foot peeking cleanly from under saree hem
    const toeSpecs = [
      { x: -sideSign * 0.016, r: 0.0072, z: 0.068 }, // big toe inner
      { x: -sideSign * 0.006, r: 0.006, z: 0.070 },
      { x: sideSign * 0.004, r: 0.0055, z: 0.067 },
      { x: sideSign * 0.013, r: 0.005, z: 0.063 },
      { x: sideSign * 0.021, r: 0.0044, z: 0.057 },
    ];
    toeSpecs.forEach((t) => {
      const toe = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(t.r, 8, 8)), skinMat);
      toe.scale.set(0.9, 0.72, 1.35);
      toe.position.set(t.x, t.r * 0.68, t.z);
      footGroup.add(toe);
    });

    const ankle = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.026, 0.024, 0.075, 12)),
      skinMat
    );
    ankle.position.set(0, 0.05, -0.012);
    footGroup.add(ankle);

    root.add(footGroup);
  });

  // 3. Sleek, Tall Dark-Teal Kanjeevaram Saree Skirt + Pleat Folds + Cascading Side Pallu
  const skirtMesh = new THREE.Mesh(trackGeo(createPleatedSkirtGeometry()), sareeTealMat);
  skirtMesh.scale.set(1.04, 1, 0.74);
  skirtMesh.castShadow = true;
  skirtMesh.receiveShadow = true;
  hips.add(skirtMesh);

  // Flowing cascading pleated pallu drape down character's left (+X) with wide gold zari border
  const palluTailShape = new THREE.PlaneGeometry(0.135, 0.79, 8, 20);
  const tailPos = palluTailShape.attributes.position;
  for (let i = 0; i < tailPos.count; i++) {
    const px = tailPos.getX(i);
    const py = tailPos.getY(i); // -0.395..+0.395
    const t = (0.395 - py) / 0.79; // 0 at waist, 1 at hem
    // Slight natural flare & vertical drapery wave
    tailPos.setX(i, px * (0.9 + t * 0.42) + Math.sin(t * Math.PI) * 0.018);
    tailPos.setZ(i, Math.sin(px * 38) * 0.012 + (1 - t) * 0.02);
  }
  palluTailShape.computeVertexNormals();
  const sidePalluDrape = new THREE.Mesh(trackGeo(palluTailShape), sareePalluMat);
  sidePalluDrape.position.set(0.155, -0.415, 0.015);
  sidePalluDrape.rotation.y = -0.32;
  sidePalluDrape.rotation.z = 0.05;
  sidePalluDrape.castShadow = true;
  hips.add(sidePalluDrape);

  // 4. Midriff Saree Wrap & Diagonal Hip Pleat Sash
  const waistTorso = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.118, 0.135, 0.15, 20)),
    sareePlainTealMat
  );
  waistTorso.scale.set(1.06, 1, 0.72);
  waistTorso.position.set(0, 0.015, 0);
  spine.add(waistTorso);

  const hipSashCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.152, -0.02, 0.04),
    new THREE.Vector3(-0.055, -0.145, 0.125),
    new THREE.Vector3(0.065, -0.055, 0.122),
    new THREE.Vector3(0.148, 0.01, 0.045),
  ]);
  const hipSash = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(hipSashCurve, 22, 0.016, 8, false)),
    goldMat
  );
  hipSash.scale.set(1, 1, 0.65);
  hips.add(hipSash);

  // 5. Pink Silk Blouse Torso + Diagonal Saree Pallu + Gold Jewellery + Subtle Hair Plait
  const torsoMesh = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.142, 0.118, 0.215, 22)),
    blouseMat
  );
  torsoMesh.scale.set(1.07, 1, 0.72);
  torsoMesh.position.set(0, 0.008, 0);
  torsoMesh.castShadow = true;
  chest.add(torsoMesh);

  const shoulderCollar = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.142, 20, 14)),
    blouseMat
  );
  shoulderCollar.scale.set(1.07, 0.46, 0.7);
  shoulderCollar.position.set(0, 0.082, 0);
  chest.add(shoulderCollar);

  // Subtle dark hair braid peeking cleanly under the bottom-left edge of the photo circle
  const hairCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.05, 0.14, 0.02),
    new THREE.Vector3(-0.092, 0.065, 0.062),
    new THREE.Vector3(-0.085, -0.03, 0.072),
  ]);
  const hairBraid = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(hairCurve, 14, 0.021, 8, false)),
    hairMat
  );
  chest.add(hairBraid);

  // Diagonal Saree Pallu sweeping smoothly from right waist (-X) across chest over left shoulder (+X)
  const chestPalluCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.132, -0.155, 0.088),
    new THREE.Vector3(-0.025, -0.035, 0.114),
    new THREE.Vector3(0.068, 0.065, 0.098),
    new THREE.Vector3(0.112, 0.115, 0.022),
    new THREE.Vector3(0.105, 0.075, -0.085),
    new THREE.Vector3(0.08, -0.16, -0.105),
  ]);
  const chestPallu = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(chestPalluCurve, 26, 0.044, 10, false)),
    sareePlainTealMat
  );
  chestPallu.scale.set(1.28, 1, 0.46);
  chestPallu.castShadow = true;
  chest.add(chestPallu);

  const chestPalluZariCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.138, -0.14, 0.098),
    new THREE.Vector3(-0.038, -0.02, 0.124),
    new THREE.Vector3(0.055, 0.08, 0.108),
    new THREE.Vector3(0.102, 0.126, 0.028),
    new THREE.Vector3(0.095, 0.082, -0.092),
    new THREE.Vector3(0.072, -0.16, -0.112),
  ]);
  const chestPalluZari = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(chestPalluZariCurve, 26, 0.012, 8, false)),
    goldMat
  );
  chestPalluZari.scale.set(1, 1, 0.72);
  chest.add(chestPalluZari);

  // Traditional Gold Haram + Ruby Pendant peeking right under the bottom of the circular photo!
  const haramCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.068, 0.112, 0.038),
    new THREE.Vector3(-0.042, 0.048, 0.108),
    new THREE.Vector3(0, 0.018, 0.118),
    new THREE.Vector3(0.042, 0.048, 0.108),
    new THREE.Vector3(0.068, 0.112, 0.038),
  ]);
  chest.add(
    new THREE.Mesh(trackGeo(new THREE.TubeGeometry(haramCurve, 20, 0.0055, 8, false)), goldMat)
  );

  const pendant = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.015, 12, 10)), goldMat);
  pendant.scale.set(1.0, 1.25, 0.48);
  pendant.position.set(0, 0.01, 0.122);
  chest.add(pendant);

  const pendantRuby = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.0085, 10, 8)), rubyGemMat);
  pendantRuby.scale.set(1, 1, 0.6);
  pendantRuby.position.set(0, 0.01, 0.128);
  chest.add(pendantRuby);

  // 6. Neck Connection tucked cleanly into sculpted 3D head
  const neckMesh = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.038, 0.048, 0.115, 16)),
    skinMat
  );
  neckMesh.position.set(0, 0.042, 0);
  neck.add(neckMesh);

  // 7. Sculpted Traditional Head & Hair Silhouette (NO circular placeholder frame, NO orange border, NO fake face)
  const headGroup = new THREE.Group();
  headGroup.name = 'SculptedAmmaHead';
  headGroup.position.set(0, 0.042, 0.008);
  head.add(headGroup);

  const headOval = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.088, 28, 22)),
    skinMat
  );
  headOval.scale.set(0.86, 1.08, 0.92);
  headOval.castShadow = true;
  headGroup.add(headOval);

  // Traditional middle-parted dark hair crown + low bun + jasmine flowers
  const hairCrown = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.092, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.62)),
    hairMat
  );
  hairCrown.scale.set(0.9, 1.08, 0.96);
  hairCrown.position.set(0, 0.012, -0.01);
  headGroup.add(hairCrown);

  const hairBun = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.052, 18, 14)),
    hairMat
  );
  hairBun.position.set(0, -0.015, -0.088);
  headGroup.add(hairBun);

  const gajraRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.05, 0.011, 8, 20)),
    jasmineMat
  );
  gajraRing.position.set(0, -0.015, -0.072);
  headGroup.add(gajraRing);

  // Delicate forehead Maang Tikka & Jhumka ear ornaments
  const tikkaPendant = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.0085, 10, 8)),
    goldMat
  );
  tikkaPendant.scale.set(1, 1.2, 0.45);
  tikkaPendant.position.set(0, 0.068, 0.076);
  headGroup.add(tikkaPendant);

  [-1, 1].forEach((sideSign) => {
    const jhumka = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.011, 0.02, 10)),
      goldMat
    );
    jhumka.position.set(sideSign * 0.076, -0.025, 0.006);
    headGroup.add(jhumka);
  });

  // Seamless oval face patch integrated on front face contour (active only when user supplies photo)
  const faceSurfaceMesh = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(0.066, 40)),
    facePhotoMat
  );
  faceSurfaceMesh.scale.set(0.88, 1.08, 1);
  faceSurfaceMesh.position.set(0, -0.004, 0.079);
  faceSurfaceMesh.visible = false;
  headGroup.add(faceSurfaceMesh);

  // 8. Independent Articulated Left & Right Arms (Smooth Organic Palms, Tapered Fingers & Gold/Teal Bangles)
  const buildArm = (side: 'left' | 'right'): ArmBoneGroup => {
    const sign = side === 'left' ? 1 : -1;

    const shoulder = new THREE.Bone();
    shoulder.name = `${side}Shoulder`;
    shoulder.position.set(
      sign * RIG_DIMENSIONS.shoulderOffsetX,
      RIG_DIMENSIONS.shoulderOffsetY,
      0
    );
    chest.add(shoulder);

    const shoulderCap = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.042, 14, 12)),
      blouseMat
    );
    shoulder.add(shoulderCap);

    const upperArm = new THREE.Bone();
    upperArm.name = `${side}UpperArm`;
    shoulder.add(upperArm);

    // Pink short-sleeved silk blouse + wide woven gold zari sleeve cuff
    const sleeveMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.042, 0.039, 0.115, 16)),
      blouseMat
    );
    sleeveMesh.position.set(0, -0.054, 0);
    sleeveMesh.castShadow = true;
    upperArm.add(sleeveMesh);

    const sleeveTrim = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.025, 16)),
      goldMat
    );
    sleeveTrim.position.set(0, -0.114, 0);
    upperArm.add(sleeveTrim);

    // Smooth upper arm down to elbow
    const upperSkinLen = RIG_DIMENSIONS.upperArmLength - 0.12;
    const upperSkinMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.033, 0.028, upperSkinLen, 14)),
      skinMat
    );
    upperSkinMesh.position.set(0, -0.12 - upperSkinLen / 2, 0);
    upperSkinMesh.castShadow = true;
    upperArm.add(upperSkinMesh);

    // Elbow Bone
    const elbow = new THREE.Bone();
    elbow.name = `${side}Elbow`;
    elbow.position.set(0, -RIG_DIMENSIONS.upperArmLength, 0);
    upperArm.add(elbow);

    elbow.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.028, 12, 10)), skinMat));

    // Smooth tapered forearm down to wrist
    const forearmMesh = new THREE.Mesh(
      trackGeo(
        new THREE.CylinderGeometry(0.027, 0.021, RIG_DIMENSIONS.forearmLength, 14)
      ),
      skinMat
    );
    forearmMesh.position.set(0, -RIG_DIMENSIONS.forearmLength / 2, 0);
    forearmMesh.castShadow = true;
    elbow.add(forearmMesh);

    // Alternating Gold & Dark-Teal Bangle Stack on Both Wrists (Exact Reference Palette)
    [-0.184, -0.194, -0.204, -0.214, -0.224, -0.234].forEach((by, idx) => {
      const bangle = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.0245, 0.0033, 8, 20)),
        idx === 0 || idx === 3 || idx === 5 ? goldMat : bangleTealMat
      );
      bangle.rotation.x = Math.PI / 2;
      bangle.position.set(0, by, 0);
      elbow.add(bangle);
    });

    // Wrist Bone
    const wrist = new THREE.Bone();
    wrist.name = `${side}Wrist`;
    wrist.position.set(0, -RIG_DIMENSIONS.forearmLength, 0);
    elbow.add(wrist);

    wrist.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.0195, 10, 10)), skinMat));

    // Hand Bone (Sculpted Organic Rounded Palm + 4 Tapered Fingers + Opposable Thumb)
    const hand = new THREE.Bone();
    hand.name = `${side}Hand`;
    wrist.add(hand);

    const palmMesh = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.024, 14, 12)),
      skinMat
    );
    palmMesh.scale.set(0.9, 1.18, 0.38);
    palmMesh.position.set(0, -0.026, 0);
    palmMesh.castShadow = true;
    hand.add(palmMesh);

    const fingerKnuckles: THREE.Group[] = [];
    const fingerSpecs = [
      { x: -sign * 0.014, len: 0.036, rad: 0.0046 },
      { x: -sign * 0.0045, len: 0.041, rad: 0.0048 },
      { x: sign * 0.005, len: 0.038, rad: 0.0045 },
      { x: sign * 0.014, len: 0.03, rad: 0.004 },
    ];

    fingerSpecs.forEach((spec) => {
      const knuckle = new THREE.Group();
      knuckle.position.set(spec.x, -0.048, 0);

      const joint = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(spec.rad, 8, 6)),
        skinMat
      );
      knuckle.add(joint);

      const seg1 = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(spec.rad, spec.rad * 0.78, spec.len, 10)),
        skinMat
      );
      seg1.position.set(0, -spec.len / 2, 0);
      knuckle.add(seg1);

      const tip = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(spec.rad * 0.78, 8, 6)),
        skinMat
      );
      tip.position.set(0, -spec.len, 0);
      knuckle.add(tip);

      hand.add(knuckle);
      fingerKnuckles.push(knuckle);
    });

    const thumbKnuckle = new THREE.Group();
    thumbKnuckle.position.set(-sign * 0.021, -0.02, 0.005);
    thumbKnuckle.rotation.z = -sign * 0.42;
    const thumbSeg = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.0052, 0.0042, 0.031, 8)),
      skinMat
    );
    thumbSeg.position.set(0, -0.0155, 0);
    thumbKnuckle.add(thumbSeg);
    const thumbTip = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.0042, 8, 6)), skinMat);
    thumbTip.position.set(0, -0.031, 0);
    thumbKnuckle.add(thumbTip);
    hand.add(thumbKnuckle);

    const handMount = new THREE.Group();
    handMount.name = `${side}HandMount`;
    handMount.position.set(
      0,
      RIG_DIMENSIONS.handGripOffsetY,
      RIG_DIMENSIONS.handGripOffsetZ
    );
    handMount.rotation.x = Math.PI / 2;
    hand.add(handMount);

    return {
      shoulder,
      upperArm,
      elbow,
      wrist,
      hand,
      handMount,
      fingerKnuckles,
      thumbKnuckle,
    };
  };

  const rightArm = buildArm('right');
  const leftArm = buildArm('left');

  // Load user-uploaded Amma photo seamlessly into the anatomical oval face area (never generate a fake face)
  const textureLoader = new THREE.TextureLoader();
  let lastLoadedUrl = '';
  const setAmmaPhoto = (photoUrl: string | null, aniso = maxAnisotropy) => {
    const resolved = photoUrl ?? '';
    if (resolved === lastLoadedUrl) return;
    lastLoadedUrl = resolved;

    if (!resolved) {
      faceSurfaceMesh.visible = false;
      facePhotoMat.map = null;
      facePhotoMat.needsUpdate = true;
      return;
    }

    if (typeof document === 'undefined') return;
    textureLoader.load(
      resolved,
      (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.max(1, aniso);
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        if (activeFaceTexture) {
          activeFaceTexture.dispose();
        }
        activeFaceTexture = tex;
        facePhotoMat.map = tex;
        facePhotoMat.needsUpdate = true;
        faceSurfaceMesh.visible = true;
      },
      undefined,
      () => {
        faceSurfaceMesh.visible = false;
      }
    );
  };
  setAmmaPhoto(initialPhotoUrl, maxAnisotropy);

  const applyArmPose = (armGroup: ArmBoneGroup, state: ArmRigState) => {
    armGroup.shoulder.quaternion.copy(state.shoulderQuat);
    armGroup.upperArm.quaternion.copy(state.upperArmQuat);
    armGroup.elbow.quaternion.copy(state.elbowQuat);
    armGroup.wrist.quaternion.copy(state.wristQuat);
    armGroup.hand.quaternion.copy(state.handQuat);

    const curlAngle = -state.fingerCurl * 0.92;
    armGroup.fingerKnuckles.forEach((knuckle, idx) => {
      knuckle.rotation.x = curlAngle * (0.88 + idx * 0.05);
    });
    armGroup.thumbKnuckle.rotation.x = -state.fingerCurl * 0.52;
  };

  const applyPose = (pose: CharacterRigPose, propNode: THREE.Object3D) => {
    hips.position.copy(pose.hipsPos);
    hips.quaternion.copy(pose.hipsQuat);
    spine.quaternion.copy(pose.spineQuat);
    chest.quaternion.copy(pose.chestQuat);
    neck.quaternion.copy(pose.neckQuat);
    head.quaternion.copy(pose.headQuat);

    applyArmPose(rightArm, pose.rightArm);
    applyArmPose(leftArm, pose.leftArm);

    const targetMount = pose.heldBy === 'left' ? leftArm.handMount : rightArm.handMount;
    if (propNode.parent !== targetMount) {
      targetMount.add(propNode);
      propNode.position.set(0, 0, 0);
      propNode.rotation.set(0, 0, 0);
    }
  };

  const dispose = () => {
    disposed = true;
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
    if (activeFaceTexture) {
      activeFaceTexture.dispose();
      activeFaceTexture = null;
    }
  };

  return {
    root,
    hips,
    spine,
    chest,
    neck,
    head,
    leftArm,
    rightArm,
    applyPose,
    setAmmaPhoto,
    dispose,
  };
}
