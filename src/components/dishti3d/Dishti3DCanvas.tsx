import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { DishtiStagePhase, RitualId } from '../../data/rituals';
import {
  createCharacterRigPose,
  dampRigPose,
  evaluateDishtiRigPose,
} from '../../utils/dishtiRigAnimation';
import { createDishtiCharacterRig } from './ammaCharacter3D';
import { createRitualPropRig } from './ritualProps3D';

export interface Dishti3DCanvasProps {
  phase: DishtiStagePhase;
  phaseDurationSec: number;
  beatCount: 1 | 3;
  offeringId: RitualId;
  ammaPhotoUrl: string | null;
  paused: boolean;
  autoPlay: boolean;
  loopCurrentPhase: boolean;
  restartNonce: number;
  onSubBeatChange?: (beat: 1 | 2 | 3) => void;
  onPhaseComplete?: () => void;
  onFallback2D?: () => void;
}

const _camTarget = new THREE.Vector3(0, 0.88, 0);

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    g.addColorStop(0, 'rgba(39, 51, 47, 0.36)');
    g.addColorStop(0.55, 'rgba(39, 51, 47, 0.14)');
    g.addColorStop(1, 'rgba(39, 51, 47, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Dishti3DCanvas({
  phase,
  phaseDurationSec,
  beatCount,
  offeringId,
  ammaPhotoUrl,
  paused,
  autoPlay,
  loopCurrentPhase,
  restartNonce,
  onSubBeatChange,
  onPhaseComplete,
  onFallback2D,
}: Dishti3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Live reactive props kept in refs so the WebGL scene never tears down on UI updates
  const propsRef = useRef({
    phase,
    phaseDurationSec,
    beatCount,
    offeringId,
    ammaPhotoUrl,
    paused,
    autoPlay,
    loopCurrentPhase,
    onSubBeatChange,
    onPhaseComplete,
    onFallback2D,
  });
  propsRef.current = {
    phase,
    phaseDurationSec,
    beatCount,
    offeringId,
    ammaPhotoUrl,
    paused,
    autoPlay,
    loopCurrentPhase,
    onSubBeatChange,
    onPhaseComplete,
    onFallback2D,
  };

  // Phase clock reset trigger
  const phaseStateRef = useRef({
    lastPhase: phase,
    lastRestartNonce: restartNonce,
    phaseElapsed: 0,
    lastReportedBeat: 1 as 1 | 2 | 3,
    completedNotified: false,
  });

  if (
    phaseStateRef.current.lastPhase !== phase ||
    phaseStateRef.current.lastRestartNonce !== restartNonce
  ) {
    phaseStateRef.current.lastPhase = phase;
    phaseStateRef.current.lastRestartNonce = restartNonce;
    phaseStateRef.current.phaseElapsed = 0;
    phaseStateRef.current.lastReportedBeat = 1;
    phaseStateRef.current.completedNotified = false;
  }

  const rigHandlesRef = useRef<ReturnType<typeof createDishtiCharacterRig> | null>(null);
  const propHandlesRef = useRef<ReturnType<typeof createRitualPropRig> | null>(null);
  const maxAnisotropyRef = useRef<number>(4);

  useEffect(() => {
    rigHandlesRef.current?.setAmmaPhoto(ammaPhotoUrl, maxAnisotropyRef.current);
  }, [ammaPhotoUrl]);

  useEffect(() => {
    propHandlesRef.current?.setOffering(offeringId);
  }, [offeringId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      propsRef.current.onFallback2D?.();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfff9ed);
    scene.fog = new THREE.FogExp2(0xfff9ed, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 260);
    const fovDeg = 37;
    const camera = new THREE.PerspectiveCamera(fovDeg, width / height, 0.1, 30);

    // Three-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfff6e5, 0xcab999, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.55);
    keyLight.position.set(1.8, 3.4, 2.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 10;
      const d = 1.6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4efea, 0.75);
    rimLight.position.set(-1.6, 2.2, -2.2);
    scene.add(rimLight);

    // Subtle warm sandstone floor strip at y = 0 + soft feet contact shadow (matching reference)
    const shadowTex = createContactShadowTexture();
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const shadowPlaneGeo = new THREE.PlaneGeometry(0.62, 0.42);
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, 0.002, 0.02);
    scene.add(shadowPlane);

    const floorGroundGeo = new THREE.PlaneGeometry(6.0, 2.2);
    const floorGroundMat = new THREE.MeshStandardMaterial({
      color: 0xe4d7bf,
      roughness: 0.92,
      metalness: 0.0,
    });
    const floorGround = new THREE.Mesh(floorGroundGeo, floorGroundMat);
    floorGround.rotation.x = -Math.PI / 2;
    floorGround.position.set(0, -0.001, -0.2);
    floorGround.receiveShadow = true;
    scene.add(floorGround);

    // Subtle 3D path guide rings (shown subtly only while actively animating)
    const headHaloGeo = new THREE.TorusGeometry(0.25, 0.004, 8, 44);
    const headHaloMat = new THREE.MeshBasicMaterial({
      color: 0xf2921d,
      transparent: true,
      opacity: 0.24,
    });
    const headHalo = new THREE.Mesh(headHaloGeo, headHaloMat);
    headHalo.position.set(0, 1.505, 0.08);
    headHalo.visible = false;
    scene.add(headHalo);

    const sideArcMat = new THREE.MeshBasicMaterial({
      color: 0x0b5e54,
      transparent: true,
      opacity: 0.24,
    });
    const rightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.24, 1.58, 0.18),
      new THREE.Vector3(-0.29, 1.15, 0.19),
      new THREE.Vector3(-0.23, 0.74, 0.14),
    ]);
    const rightArcGeo = new THREE.TubeGeometry(rightCurve, 20, 0.0038, 6, false);
    const rightArcMesh = new THREE.Mesh(rightArcGeo, sideArcMat);
    rightArcMesh.visible = false;
    scene.add(rightArcMesh);

    const leftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.24, 1.58, 0.18),
      new THREE.Vector3(0.29, 1.15, 0.19),
      new THREE.Vector3(0.23, 0.74, 0.14),
    ]);
    const leftArcGeo = new THREE.TubeGeometry(leftCurve, 20, 0.0038, 6, false);
    const leftArcMesh = new THREE.Mesh(leftArcGeo, sideArcMat);
    leftArcMesh.visible = false;
    scene.add(leftArcMesh);

    // Build 3D Character Rig & Ritual Prop Rig
    maxAnisotropyRef.current = renderer.capabilities.getMaxAnisotropy();
    const character = createDishtiCharacterRig(
      propsRef.current.ammaPhotoUrl,
      maxAnisotropyRef.current
    );
    rigHandlesRef.current = character;
    scene.add(character.root);

    const propRig = createRitualPropRig();
    propHandlesRef.current = propRig;
    propRig.setOffering(propsRef.current.offeringId);

    const currentPose = createCharacterRigPose();
    const targetPose = createCharacterRigPose();
    evaluateDishtiRigPose(propsRef.current.phase, 0, 0, currentPose);
    character.applyPose(currentPose, propRig.root);

    // Camera sizing helper ensuring full-length body (bare feet to circular photo & head orbit) fills canvas cleanly
    let baseCamDist = 2.9;
    const updateSize = () => {
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 260);
      const aspect = w / h;
      camera.aspect = aspect;
      const halfFovRad = THREE.MathUtils.degToRad(fovDeg / 2);
      const tanHalfFov = Math.tan(halfFovRad);
      const distForHeight = 0.99 / tanHalfFov;
      const distForWidth = 0.56 / (tanHalfFov * Math.max(aspect, 0.45));
      baseCamDist = Math.max(distForHeight, distForWidth);
      camera.position.set(0, 0.91, baseCamDist);
      camera.lookAt(_camTarget);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let destroyed = false;
    let totalElapsed = 0;
    let lastNow = performance.now();
    let activeCamYaw = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (destroyed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (destroyed) return;
      const now = performance.now();
      const dt = Math.min((now - lastNow) / 1000, 0.08);
      lastNow = now;

      const cur = propsRef.current;
      const ps = phaseStateRef.current;

      if (!cur.paused) {
        totalElapsed += dt;
        ps.phaseElapsed += dt;
      }

      const rawProgress = ps.phaseElapsed / Math.max(0.5, cur.phaseDurationSec);
      const shouldLoop = cur.loopCurrentPhase || !cur.autoPlay;
      const normalizedProgress = shouldLoop
        ? rawProgress % 1
        : Math.min(1, rawProgress);

      if (!shouldLoop && rawProgress >= 1 && !ps.completedNotified && !cur.paused) {
        ps.completedNotified = true;
        cur.onPhaseComplete?.();
      }

      evaluateDishtiRigPose(
        cur.phase,
        normalizedProgress,
        totalElapsed,
        targetPose
      );
      dampRigPose(currentPose, targetPose, 12, dt > 0 ? dt : 0.016);
      character.applyPose(currentPose, propRig.root);
      propRig.updateFx(totalElapsed);

      const showGuide = !cur.paused && ps.phaseElapsed > 0.25;
      headHalo.visible = showGuide && cur.phase === 'head-rotation';
      rightArcMesh.visible = showGuide && cur.phase === 'right-side';
      leftArcMesh.visible = showGuide && cur.phase === 'left-side';

      activeCamYaw = THREE.MathUtils.damp(
        activeCamYaw,
        currentPose.cameraYawTarget,
        5.5,
        dt > 0 ? dt : 0.016
      );
      camera.position.set(
        Math.sin(activeCamYaw) * baseCamDist,
        0.91 + Math.abs(activeCamYaw) * 0.16,
        Math.cos(activeCamYaw) * baseCamDist
      );
      camera.lookAt(_camTarget);

      if (cur.beatCount === 3 && targetPose.subBeat !== ps.lastReportedBeat) {
        ps.lastReportedBeat = targetPose.subBeat;
        cur.onSubBeatChange?.(targetPose.subBeat);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      destroyed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      character.dispose();
      propRig.dispose();
      shadowTex.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      floorGroundGeo.dispose();
      floorGroundMat.dispose();
      headHaloGeo.dispose();
      headHaloMat.dispose();
      rightArcGeo.dispose();
      leftArcGeo.dispose();
      sideArcMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[260px] flex items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-full rounded-2xl overflow-hidden"
        aria-label="3D animated traditional Amma character performing Dishti"
      />
      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-surface-container/90 border border-outline p-4 text-center">
          <span className="font-body text-[13px] text-primary-deep">
            Restoring 3D character view...
          </span>
        </div>
      )}
    </div>
  );
}
