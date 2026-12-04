import * as THREE from 'three';
import type { RitualId } from '../../data/rituals';

export interface RitualPropRig {
  root: THREE.Group;
  setOffering: (id: RitualId) => void;
  updateFx: (elapsedSec: number) => void;
  dispose: () => void;
}

export function createRitualPropRig(): RitualPropRig {
  const root = new THREE.Group();
  root.name = 'RitualPropRoot';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Shared traditional brass & ritual materials
  const brassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd9a12b,
      roughness: 0.28,
      metalness: 0.82,
    })
  );
  const turmericMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6a617,
      roughness: 0.72,
      metalness: 0.04,
    })
  );
  const kumkumMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb61c1c,
      roughness: 0.65,
      metalness: 0.05,
    })
  );

  const groups: Record<RitualId, THREE.Group> = {
    'coconut-camphor': new THREE.Group(),
    'rock-salt': new THREE.Group(),
    'chillies-salt': new THREE.Group(),
    'aarathi-water': new THREE.Group(),
    lemon: new THREE.Group(),
  };

  // Helper: small brass plate/bowl lathe geometry
  const createBrassPlate = (radius: number, depth: number) => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.62, 0),
      new THREE.Vector2(radius * 0.88, depth * 0.45),
      new THREE.Vector2(radius, depth),
      new THREE.Vector2(radius * 0.94, depth),
      new THREE.Vector2(radius * 0.78, depth * 0.35),
      new THREE.Vector2(radius * 0.56, 0.004),
      new THREE.Vector2(0, 0.004),
    ];
    return trackGeo(new THREE.LatheGeometry(pts, 18));
  };

  // 1. Coconut & Camphor
  {
    const g = groups['coconut-camphor'];
    const plate = new THREE.Mesh(createBrassPlate(0.056, 0.015), brassMat);
    plate.castShadow = true;
    g.add(plate);

    const cocoGeo = trackGeo(new THREE.SphereGeometry(0.036, 16, 14));
    const cocoMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x5c361d,
        roughness: 0.86,
        metalness: 0.03,
      })
    );
    const coconut = new THREE.Mesh(cocoGeo, cocoMat);
    coconut.scale.set(0.92, 1.15, 0.92);
    coconut.position.set(0, 0.042, 0);
    coconut.castShadow = true;
    g.add(coconut);

    const tuftGeo = trackGeo(new THREE.ConeGeometry(0.014, 0.022, 8));
    const tuftMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x7c5330, roughness: 0.92 })
    );
    const tuft = new THREE.Mesh(tuftGeo, tuftMat);
    tuft.position.set(0, 0.084, 0);
    g.add(tuft);

    // Kumkum dot on coconut
    const dotGeo = trackGeo(new THREE.SphereGeometry(0.007, 10, 8));
    const dot = new THREE.Mesh(dotGeo, kumkumMat);
    dot.position.set(0, 0.048, 0.031);
    g.add(dot);

    // Two unlit white camphor cubes (no flame during rotation)
    const camphorGeo = trackGeo(new THREE.BoxGeometry(0.015, 0.011, 0.015));
    const camphorMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfdfcf7,
        roughness: 0.42,
        metalness: 0.02,
      })
    );
    const c1 = new THREE.Mesh(camphorGeo, camphorMat);
    c1.position.set(0.028, 0.014, 0.022);
    c1.rotation.y = 0.4;
    const c2 = new THREE.Mesh(camphorGeo, camphorMat);
    c2.position.set(-0.025, 0.014, 0.025);
    c2.rotation.y = -0.3;
    g.add(c1, c2);
  }

  // 2. Rock Salt
  {
    const g = groups['rock-salt'];
    const bowl = new THREE.Mesh(createBrassPlate(0.056, 0.026), brassMat);
    bowl.castShadow = true;
    g.add(bowl);

    const moundGeo = trackGeo(new THREE.ConeGeometry(0.042, 0.036, 12));
    const saltMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf4eee4,
        roughness: 0.36,
        metalness: 0.08,
      })
    );
    const mound = new THREE.Mesh(moundGeo, saltMat);
    mound.position.set(0, 0.024, 0);
    g.add(mound);

    const crystalGeo = trackGeo(new THREE.DodecahedronGeometry(0.012, 0));
    const crystalOffsets: [number, number, number][] = [
      [0.016, 0.026, 0.014],
      [-0.018, 0.024, 0.012],
      [0.002, 0.038, -0.008],
      [-0.01, 0.022, -0.018],
      [0.015, 0.022, -0.012],
    ];
    crystalOffsets.forEach(([x, y, z], idx) => {
      const crystal = new THREE.Mesh(crystalGeo, saltMat);
      crystal.position.set(x, y, z);
      crystal.rotation.set(idx * 0.7, idx * 1.1, 0.3);
      g.add(crystal);
    });

    const turmericPinch = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.009, 8, 8)),
      turmericMat
    );
    turmericPinch.position.set(0, 0.043, 0.006);
    g.add(turmericPinch);
  }

  // 3. Dry Chillies & Salt
  {
    const g = groups['chillies-salt'];
    const bowl = new THREE.Mesh(createBrassPlate(0.058, 0.024), brassMat);
    bowl.castShadow = true;
    g.add(bowl);

    const saltBed = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.044, 0.034, 0.016, 14)),
      trackMat(
        new THREE.MeshStandardMaterial({ color: 0xf7f1e8, roughness: 0.48 })
      )
    );
    saltBed.position.set(0, 0.014, 0);
    g.add(saltBed);

    const chilliMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb81d18,
        roughness: 0.45,
        metalness: 0.04,
      })
    );
    const stemMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.75 })
    );

    const chilliCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.028, 0.022, 0.004),
      new THREE.Vector3(-0.006, 0.032, 0.01),
      new THREE.Vector3(0.018, 0.03, 0.006),
      new THREE.Vector3(0.036, 0.022, -0.004),
    ]);
    const chilliGeo = trackGeo(new THREE.TubeGeometry(chilliCurve, 10, 0.0065, 6, false));
    const stemGeo = trackGeo(new THREE.CylinderGeometry(0.002, 0.003, 0.014, 6));

    [-0.25, 0.25, 0.85].forEach((rotY, idx) => {
      const pod = new THREE.Group();
      const body = new THREE.Mesh(chilliGeo, chilliMat);
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.set(-0.032, 0.024, 0.004);
      stem.rotation.z = 1.15;
      pod.add(body, stem);
      pod.rotation.y = rotY;
      pod.position.y = idx * 0.004;
      g.add(pod);
    });
  }

  // 4. Aarathi Water (Crimson kumkum-turmeric water on brass plate)
  {
    const g = groups['aarathi-water'];
    const widePlate = new THREE.Mesh(createBrassPlate(0.068, 0.02), brassMat);
    widePlate.castShadow = true;
    g.add(widePlate);

    const waterMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb5181e,
        roughness: 0.14,
        metalness: 0.12,
        emissive: 0x380507,
        emissiveIntensity: 0.25,
      })
    );
    const waterDisc = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.056, 0.052, 0.006, 20)),
      waterMat
    );
    waterDisc.position.set(0, 0.015, 0);
    g.add(waterDisc);

    // Floating marigold petals
    const petalGeo = trackGeo(new THREE.SphereGeometry(0.007, 8, 6));
    const petalMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf39a24, roughness: 0.55 })
    );
    [
      [0.018, 0.019, 0.014],
      [-0.02, 0.019, -0.01],
      [0.004, 0.019, -0.024],
    ].forEach(([x, y, z]) => {
      const p = new THREE.Mesh(petalGeo, petalMat);
      p.scale.set(1.2, 0.45, 0.9);
      p.position.set(x, y, z);
      g.add(p);
    });
  }

  // 5. Lemon with Turmeric & Kumkum
  {
    const g = groups.lemon;
    const plate = new THREE.Mesh(createBrassPlate(0.052, 0.014), brassMat);
    plate.castShadow = true;
    g.add(plate);

    const lemonMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf2c91b,
        roughness: 0.42,
        metalness: 0.04,
      })
    );
    const lemonBody = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.032, 16, 14)),
      lemonMat
    );
    lemonBody.scale.set(1.0, 1.18, 1.0);
    lemonBody.position.set(0, 0.04, 0);
    lemonBody.castShadow = true;
    g.add(lemonBody);

    const bindi = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.0075, 10, 8)),
      kumkumMat
    );
    bindi.position.set(0, 0.044, 0.029);
    g.add(bindi);

    const turmericHalo = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.014, 0.0035, 8, 16)),
      turmericMat
    );
    turmericHalo.position.set(0, 0.068, 0);
    turmericHalo.rotation.x = Math.PI / 2;
    g.add(turmericHalo);
  }

  // Warm offering aura glow ring subtly floating beneath active prop
  const auraMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xf39a24,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const auraRing = new THREE.Mesh(
    trackGeo(new THREE.RingGeometry(0.048, 0.068, 24)),
    auraMat
  );
  auraRing.rotation.x = -Math.PI / 2;
  auraRing.position.y = -0.003;
  root.add(auraRing);

  (Object.keys(groups) as RitualId[]).forEach((key) => {
    groups[key].visible = key === 'coconut-camphor';
    root.add(groups[key]);
  });

  const setOffering = (id: RitualId) => {
    (Object.keys(groups) as RitualId[]).forEach((key) => {
      groups[key].visible = key === id;
    });
  };

  const updateFx = (elapsedSec: number) => {
    auraRing.scale.setScalar(0.95 + Math.sin(elapsedSec * 3.2) * 0.07);
    auraMat.opacity = 0.18 + Math.sin(elapsedSec * 3.2) * 0.08;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { root, setOffering, updateFx, dispose };
}
