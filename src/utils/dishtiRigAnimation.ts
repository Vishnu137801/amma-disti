import * as THREE from 'three';
import type { DishtiStagePhase } from '../data/rituals';

export const RIG_DIMENSIONS = {
  hipsRestY: 0.92,
  spineOffsetY: 0.14,
  chestOffsetY: 0.19,
  neckOffsetY: 0.125,
  headOffsetY: 0.115,
  shoulderOffsetX: 0.165,
  shoulderOffsetY: 0.08,
  upperArmLength: 0.275,
  forearmLength: 0.265,
  handGripOffsetY: -0.052,
  handGripOffsetZ: 0.025,
} as const;

export interface ArmRigState {
  shoulderQuat: THREE.Quaternion;
  upperArmQuat: THREE.Quaternion;
  elbowQuat: THREE.Quaternion;
  wristQuat: THREE.Quaternion;
  handQuat: THREE.Quaternion;
  fingerCurl: number;
  wristWorldPos: THREE.Vector3;
  elbowWorldPos: THREE.Vector3;
  shoulderWorldPos: THREE.Vector3;
}

export interface CharacterRigPose {
  hipsPos: THREE.Vector3;
  hipsQuat: THREE.Quaternion;
  spineQuat: THREE.Quaternion;
  chestQuat: THREE.Quaternion;
  neckQuat: THREE.Quaternion;
  headQuat: THREE.Quaternion;
  leftArm: ArmRigState;
  rightArm: ArmRigState;
  heldBy: 'right' | 'left';
  transferring: boolean;
  transferBlend: number;
  subBeat: 1 | 2 | 3;
  beatProgress: number;
  phaseProgress: number;
  cameraYawTarget: number;
}

function createArmState(): ArmRigState {
  return {
    shoulderQuat: new THREE.Quaternion(),
    upperArmQuat: new THREE.Quaternion(),
    elbowQuat: new THREE.Quaternion(),
    wristQuat: new THREE.Quaternion(),
    handQuat: new THREE.Quaternion(),
    fingerCurl: 0.3,
    wristWorldPos: new THREE.Vector3(),
    elbowWorldPos: new THREE.Vector3(),
    shoulderWorldPos: new THREE.Vector3(),
  };
}

export function createCharacterRigPose(): CharacterRigPose {
  return {
    hipsPos: new THREE.Vector3(0, RIG_DIMENSIONS.hipsRestY, 0),
    hipsQuat: new THREE.Quaternion(),
    spineQuat: new THREE.Quaternion(),
    chestQuat: new THREE.Quaternion(),
    neckQuat: new THREE.Quaternion(),
    headQuat: new THREE.Quaternion(),
    leftArm: createArmState(),
    rightArm: createArmState(),
    heldBy: 'right',
    transferring: false,
    transferBlend: 0,
    subBeat: 1,
    beatProgress: 0,
    phaseProgress: 0,
    cameraYawTarget: 0,
  };
}

// Pre-allocated math helpers for zero GC inside frame loop
const _euler = new THREE.Euler(0, 0, 0, 'YXZ');
const _hipsMat = new THREE.Matrix4();
const _spineMat = new THREE.Matrix4();
const _chestMat = new THREE.Matrix4();
const _chestWorldQuat = new THREE.Quaternion();
const _chestWorldPos = new THREE.Vector3();
const _chestInvQuat = new THREE.Quaternion();

const _toTarget = new THREE.Vector3();
const _uTarget = new THREE.Vector3();
const _poleOrtho = new THREE.Vector3();
const _proj = new THREE.Vector3();
const _upperDir = new THREE.Vector3();
const _foreDir = new THREE.Vector3();
const _xAxis = new THREE.Vector3();
const _yAxis = new THREE.Vector3();
const _zAxis = new THREE.Vector3();
const _basisMat = new THREE.Matrix4();
const _upperWorldQuat = new THREE.Quaternion();
const _upperInvQuat = new THREE.Quaternion();
const _foreWorldQuat = new THREE.Quaternion();
const _foreInvQuat = new THREE.Quaternion();
const _desiredHandQuat = new THREE.Quaternion();
const _palmTargetMat = new THREE.Matrix4();
const _clampedTarget = new THREE.Vector3();

const _rWristTarget = new THREE.Vector3();
const _rPole = new THREE.Vector3();
const _lWristTarget = new THREE.Vector3();
const _lPole = new THREE.Vector3();

function smooth01(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function solveTwoBoneArm(
  side: 'left' | 'right',
  chestWorldPos: THREE.Vector3,
  chestWorldQuat: THREE.Quaternion,
  targetWristWorld: THREE.Vector3,
  poleHint: THREE.Vector3,
  uprightHoldWeight: number,
  palmInwardRoll: number,
  fingerCurl: number,
  out: ArmRigState
): void {
  const sign = side === 'left' ? 1 : -1;
  const L1 = RIG_DIMENSIONS.upperArmLength;
  const L2 = RIG_DIMENSIONS.forearmLength;
  const maxReach = L1 + L2 - 0.006;

  out.shoulderWorldPos
    .set(
      sign * RIG_DIMENSIONS.shoulderOffsetX,
      RIG_DIMENSIONS.shoulderOffsetY,
      0
    )
    .applyQuaternion(chestWorldQuat)
    .add(chestWorldPos);

  _toTarget.subVectors(targetWristWorld, out.shoulderWorldPos);
  const rawDist = _toTarget.length();
  const dist = THREE.MathUtils.clamp(rawDist, 0.1, maxReach);
  if (rawDist > 1e-5) {
    _uTarget.copy(_toTarget).divideScalar(rawDist);
  } else {
    _uTarget.set(0, -1, 0);
  }

  _clampedTarget.copy(out.shoulderWorldPos).addScaledVector(_uTarget, dist);
  out.wristWorldPos.copy(_clampedTarget);

  const dotPole = poleHint.dot(_uTarget);
  _proj.copy(_uTarget).multiplyScalar(dotPole);
  _poleOrtho.subVectors(poleHint, _proj);
  if (_poleOrtho.lengthSq() < 1e-5) {
    _poleOrtho.set(sign * 0.45, 0, -0.88).normalize();
  } else {
    _poleOrtho.normalize();
  }

  const cosAlpha = THREE.MathUtils.clamp(
    (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist),
    -0.999,
    0.999
  );
  const sinAlpha = Math.sqrt(Math.max(0, 1 - cosAlpha * cosAlpha));

  out.elbowWorldPos
    .copy(out.shoulderWorldPos)
    .addScaledVector(_uTarget, L1 * cosAlpha)
    .addScaledVector(_poleOrtho, L1 * sinAlpha);

  _upperDir.subVectors(out.elbowWorldPos, out.shoulderWorldPos).normalize();
  _foreDir.subVectors(_clampedTarget, out.elbowWorldPos).normalize();

  _yAxis.copy(_upperDir).negate();
  _xAxis.crossVectors(_upperDir, _poleOrtho);
  if (_xAxis.lengthSq() < 1e-5) {
    _xAxis.set(1, 0, 0).applyQuaternion(chestWorldQuat);
  } else {
    _xAxis.normalize();
  }
  _zAxis.crossVectors(_xAxis, _yAxis).normalize();
  _basisMat.makeBasis(_xAxis, _yAxis, _zAxis);
  _upperWorldQuat.setFromRotationMatrix(_basisMat);

  _chestInvQuat.copy(chestWorldQuat).invert();
  out.shoulderQuat.copy(_chestInvQuat).multiply(_upperWorldQuat);
  out.upperArmQuat.identity();

  _yAxis.copy(_foreDir).negate();
  _zAxis.crossVectors(_xAxis, _yAxis);
  if (_zAxis.lengthSq() < 1e-5) {
    _zAxis.set(0, 0, 1);
  } else {
    _zAxis.normalize();
  }
  _xAxis.crossVectors(_yAxis, _zAxis).normalize();
  _basisMat.makeBasis(_xAxis, _yAxis, _zAxis);
  _foreWorldQuat.setFromRotationMatrix(_basisMat);

  _upperInvQuat.copy(_upperWorldQuat).invert();
  out.elbowQuat.copy(_upperInvQuat).multiply(_foreWorldQuat);

  _palmTargetMat.makeRotationFromEuler(
    _euler.set(-1.32, sign * 0.22, palmInwardRoll, 'YXZ')
  );
  _desiredHandQuat.setFromRotationMatrix(_palmTargetMat);

  _foreInvQuat.copy(_foreWorldQuat).invert();
  out.wristQuat.identity().slerp(_foreInvQuat.multiply(_desiredHandQuat), uprightHoldWeight);
  out.handQuat.identity();
  out.fingerCurl = fingerCurl;
}

export function evaluateDishtiRigPose(
  phase: DishtiStagePhase,
  phaseProgress: number,
  elapsedSec: number,
  out: CharacterRigPose
): void {
  const p = THREE.MathUtils.clamp(phaseProgress, 0, 1);
  out.phaseProgress = p;

  const rawBeat = Math.min(2, Math.floor(p * 3));
  const subBeat = (rawBeat + 1) as 1 | 2 | 3;
  const beatProgress = THREE.MathUtils.clamp(p * 3 - rawBeat, 0, 1);
  out.subBeat = subBeat;
  out.beatProgress = beatProgress;

  // Keep body visually stable & upright (gentle breath only, zero body spinning/squatting)
  const breath = Math.sin(elapsedSec * 1.9);
  const hipsOffsetY = 0;
  const hipsPitchX = 0;
  const hipsRotY = 0;
  let spinePitchX = 0.015 + breath * 0.006;
  let chestPitchX = 0.01;
  // Counter-rotate head/photo frame so circular photo stays strictly upright & front-facing
  let headCounterPitchX = -(spinePitchX + chestPitchX);

  // Reference resting posture: both arms gently folded inward in front of waist/hip
  _rWristTarget.set(-0.04, 1.00, 0.18);
  _rPole.set(-0.46, -0.08, -0.78);
  let rHold = 0.72;
  let rPalmRoll = 0.24;
  let rCurl = 0.45;

  _lWristTarget.set(0.05, 0.95, 0.16);
  _lPole.set(0.46, -0.08, -0.78);
  let lHold = 0.36;
  let lPalmRoll = -0.26;
  let lCurl = 0.34;

  let heldBy: 'right' | 'left' = 'right';
  let transferring = false;
  let transferBlend = 0;

  if (phase === 'head-rotation') {
    // 1. Right hand starts from resting front pose, lifts smoothly, and circles around circular photo 3 times
    const liftFraction = 0.08;
    const cx = 0.0;
    const cy = 1.505;
    const cz = 0.195;
    const rx = 0.24;
    const ry = 0.21;
    const rz = 0.08;

    const orbitStartAngle = -Math.PI * 0.48;
    const startOrbitX = cx + Math.cos(orbitStartAngle) * rx;
    const startOrbitY = cy + Math.sin(orbitStartAngle) * ry;
    const startOrbitZ = cz + Math.sin(orbitStartAngle + 0.6) * rz;

    if (p < liftFraction) {
      const k = smooth01(p / liftFraction);
      _rWristTarget.set(
        THREE.MathUtils.lerp(-0.04, startOrbitX, k),
        THREE.MathUtils.lerp(1.00, startOrbitY, k),
        THREE.MathUtils.lerp(0.18, startOrbitZ, k)
      );
      rHold = THREE.MathUtils.lerp(0.72, 0.9, k);
      rCurl = THREE.MathUtils.lerp(0.45, 0.72, k);
    } else {
      const orbitP = (p - liftFraction) / (1 - liftFraction);
      const orbitBeatIdx = Math.min(2, Math.floor(orbitP * 3));
      out.subBeat = (orbitBeatIdx + 1) as 1 | 2 | 3;
      out.beatProgress = THREE.MathUtils.clamp(orbitP * 3 - orbitBeatIdx, 0, 1);

      const theta = orbitP * Math.PI * 2 * 3;
      const angle = orbitStartAngle + theta;
      _rWristTarget.set(
        cx + Math.cos(angle) * rx,
        cy + Math.sin(angle) * ry,
        cz + Math.sin(angle + 0.6) * rz
      );
      rHold = 0.9;
      rCurl = 0.72;
    }
    _rPole.set(-0.52, -0.22, -0.68);
    rPalmRoll = 0.14;
    heldBy = 'right';
  } else if (phase === 'right-side') {
    // 2. Right hand moves head level -> lower saree sweep -> head level 3 times; left hand stays calmly in front
    const wave = 0.5 - 0.5 * Math.cos(beatProgress * Math.PI * 2);
    const eased = smooth01(wave);

    spinePitchX = 0.015 + 0.095 * eased;
    chestPitchX = 0.01 + 0.095 * eased;
    headCounterPitchX = -(spinePitchX + chestPitchX);

    const wristY = THREE.MathUtils.lerp(1.58, 0.72, eased);
    const wristX = -0.23 - 0.045 * Math.sin(eased * Math.PI);
    const wristZ = THREE.MathUtils.lerp(0.19, 0.14, eased);
    _rWristTarget.set(wristX, wristY, wristZ);
    _rPole.set(-0.62, 0.05, -0.72);
    rHold = 0.88;
    rCurl = 0.74;

    _lWristTarget.set(0.06, 0.96, 0.17);
    _lPole.set(0.46, -0.06, -0.78);
    heldBy = 'right';
  } else if (phase === 'transfer-to-left') {
    // 3. Right hand transfers offering visibly to Left hand in front of chest
    transferring = true;
    transferBlend = p;

    const meetX = 0.0;
    const meetY = 1.12;
    const meetZ = 0.27;

    if (p < 0.5) {
      const k = smooth01(p / 0.5);
      _rWristTarget.set(
        THREE.MathUtils.lerp(-0.18, meetX - 0.016, k),
        THREE.MathUtils.lerp(1.08, meetY, k),
        THREE.MathUtils.lerp(0.20, meetZ, k)
      );
      _lWristTarget.set(
        THREE.MathUtils.lerp(0.06, meetX + 0.016, k),
        THREE.MathUtils.lerp(0.95, meetY - 0.015, k),
        THREE.MathUtils.lerp(0.16, meetZ, k)
      );
      rHold = 0.9;
      lHold = THREE.MathUtils.lerp(0.36, 0.9, k);
      rCurl = 0.72;
      lCurl = THREE.MathUtils.lerp(0.34, 0.68, k);
      heldBy = 'right';
    } else {
      const k = smooth01((p - 0.5) / 0.5);
      _rWristTarget.set(
        THREE.MathUtils.lerp(meetX - 0.016, -0.06, k),
        THREE.MathUtils.lerp(meetY, 0.95, k),
        THREE.MathUtils.lerp(meetZ, 0.16, k)
      );
      _lWristTarget.set(
        THREE.MathUtils.lerp(meetX + 0.016, 0.22, k),
        THREE.MathUtils.lerp(meetY - 0.015, 1.16, k),
        THREE.MathUtils.lerp(meetZ, 0.22, k)
      );
      rHold = THREE.MathUtils.lerp(0.9, 0.36, k);
      lHold = 0.9;
      rCurl = THREE.MathUtils.lerp(0.66, 0.34, k);
      lCurl = 0.74;
      heldBy = 'left';
    }
    _rPole.set(-0.46, -0.14, -0.74);
    _lPole.set(0.46, -0.14, -0.74);
  } else if (phase === 'left-side') {
    // 4. Left hand moves head level -> lower saree sweep -> head level 3 times; right hand stays calmly in front
    const wave = 0.5 - 0.5 * Math.cos(beatProgress * Math.PI * 2);
    const eased = smooth01(wave);

    spinePitchX = 0.015 + 0.095 * eased;
    chestPitchX = 0.01 + 0.095 * eased;
    headCounterPitchX = -(spinePitchX + chestPitchX);

    const wristY = THREE.MathUtils.lerp(1.58, 0.72, eased);
    const wristX = 0.23 + 0.045 * Math.sin(eased * Math.PI);
    const wristZ = THREE.MathUtils.lerp(0.19, 0.14, eased);
    _lWristTarget.set(wristX, wristY, wristZ);
    _lPole.set(0.62, 0.05, -0.72);
    lHold = 0.88;
    lCurl = 0.74;

    _rWristTarget.set(-0.06, 0.96, 0.17);
    _rPole.set(-0.46, -0.06, -0.78);
    heldBy = 'left';
  } else if (phase === 'transfer-to-right') {
    // 5. Left hand transfers offering visibly back to Right hand
    transferring = true;
    transferBlend = p;

    const meetX = 0.0;
    const meetY = 1.12;
    const meetZ = 0.27;

    if (p < 0.5) {
      const k = smooth01(p / 0.5);
      _lWristTarget.set(
        THREE.MathUtils.lerp(0.20, meetX + 0.016, k),
        THREE.MathUtils.lerp(1.08, meetY, k),
        THREE.MathUtils.lerp(0.20, meetZ, k)
      );
      _rWristTarget.set(
        THREE.MathUtils.lerp(-0.06, meetX - 0.016, k),
        THREE.MathUtils.lerp(0.95, meetY - 0.015, k),
        THREE.MathUtils.lerp(0.16, meetZ, k)
      );
      lHold = 0.9;
      rHold = THREE.MathUtils.lerp(0.36, 0.9, k);
      lCurl = 0.72;
      rCurl = THREE.MathUtils.lerp(0.34, 0.68, k);
      heldBy = 'left';
    } else {
      const k = smooth01((p - 0.5) / 0.5);
      _lWristTarget.set(
        THREE.MathUtils.lerp(meetX + 0.016, 0.05, k),
        THREE.MathUtils.lerp(meetY, 0.95, k),
        THREE.MathUtils.lerp(meetZ, 0.16, k)
      );
      _rWristTarget.set(
        THREE.MathUtils.lerp(meetX - 0.016, -0.17, k),
        THREE.MathUtils.lerp(meetY - 0.015, 1.22, k),
        THREE.MathUtils.lerp(meetZ, 0.23, k)
      );
      lHold = THREE.MathUtils.lerp(0.9, 0.36, k);
      rHold = 0.9;
      lCurl = THREE.MathUtils.lerp(0.66, 0.34, k);
      rCurl = 0.74;
      heldBy = 'right';
    }
    _rPole.set(-0.46, -0.14, -0.74);
    _lPole.set(0.46, -0.14, -0.74);
  } else if (phase === 'mouth-gesture') {
    // 6. Right hand moves toward lower face/mouth performing 3 symbolic gestures
    const pulse = 0.5 - 0.5 * Math.cos(beatProgress * Math.PI * 2);
    const extend = smooth01(pulse);

    _rWristTarget.set(
      THREE.MathUtils.lerp(-0.02, -0.05, extend),
      THREE.MathUtils.lerp(1.38, 1.20, extend),
      THREE.MathUtils.lerp(0.25, 0.36, extend)
    );
    _rPole.set(-0.44, -0.20, -0.72);
    rHold = 0.94;
    rCurl = 0.74;
    heldBy = 'right';
  } else if (phase === 'back-movement') {
    // 7. Right hand moves behind the stationary front-facing character in a smooth arc
    if (p < 0.24) {
      const k = smooth01(p / 0.24);
      _rWristTarget.set(
        THREE.MathUtils.lerp(-0.18, -0.35, k),
        THREE.MathUtils.lerp(1.12, 1.06, k),
        THREE.MathUtils.lerp(0.18, -0.04, k)
      );
    } else if (p < 0.76) {
      const k = smooth01((p - 0.24) / 0.52);
      const backAngle = k * Math.PI;
      _rWristTarget.set(
        -0.14 - Math.cos(backAngle) * 0.20,
        1.01 + Math.sin(backAngle) * 0.04,
        -0.06 - Math.sin(backAngle) * 0.19
      );
    } else {
      const k = smooth01((p - 0.76) / 0.24);
      _rWristTarget.set(
        THREE.MathUtils.lerp(-0.34, -0.12, k),
        THREE.MathUtils.lerp(1.06, 1.00, k),
        THREE.MathUtils.lerp(-0.04, 0.18, k)
      );
    }
    _rPole.set(-0.55, 0.12, -0.72);
    rHold = 0.78;
    rCurl = 0.75;
    heldBy = 'right';
  } else {
    // 8. Completion: both hands return calmly to natural resting front pose matching reference image
    const k = smooth01(Math.min(1, p * 1.45));
    _rWristTarget.set(
      THREE.MathUtils.lerp(-0.12, -0.04, k),
      1.00,
      0.18
    );
    _lWristTarget.set(0.05, 0.95, 0.16);
    rHold = THREE.MathUtils.lerp(0.82, 0.72, k);
    rCurl = THREE.MathUtils.lerp(0.65, 0.45, k);
    heldBy = 'right';
  }

  out.heldBy = heldBy;
  out.transferring = transferring;
  out.transferBlend = transferBlend;
  out.cameraYawTarget = 0;

  out.hipsPos.set(0, RIG_DIMENSIONS.hipsRestY + hipsOffsetY, 0);
  out.hipsQuat.setFromEuler(_euler.set(hipsPitchX, hipsRotY, 0, 'YXZ'));
  out.spineQuat.setFromEuler(_euler.set(spinePitchX, 0, 0, 'YXZ'));
  out.chestQuat.setFromEuler(_euler.set(chestPitchX, 0, 0, 'YXZ'));
  out.neckQuat.setFromEuler(_euler.set(headCounterPitchX * 0.4, 0, 0, 'YXZ'));
  out.headQuat.setFromEuler(_euler.set(headCounterPitchX * 0.6, 0, 0, 'YXZ'));

  _hipsMat.compose(out.hipsPos, out.hipsQuat, _xAxis.set(1, 1, 1));
  _spineMat.compose(
    _yAxis.set(0, RIG_DIMENSIONS.spineOffsetY, 0),
    out.spineQuat,
    _zAxis.set(1, 1, 1)
  );
  _chestMat.compose(
    _yAxis.set(0, RIG_DIMENSIONS.chestOffsetY, 0),
    out.chestQuat,
    _zAxis.set(1, 1, 1)
  );
  _chestMat.premultiply(_spineMat).premultiply(_hipsMat);
  _chestMat.decompose(_chestWorldPos, _chestWorldQuat, _zAxis);

  solveTwoBoneArm(
    'right',
    _chestWorldPos,
    _chestWorldQuat,
    _rWristTarget,
    _rPole,
    rHold,
    rPalmRoll,
    rCurl,
    out.rightArm
  );

  solveTwoBoneArm(
    'left',
    _chestWorldPos,
    _chestWorldQuat,
    _lWristTarget,
    _lPole,
    lHold,
    lPalmRoll,
    lCurl,
    out.leftArm
  );
}

export function dampRigPose(
  current: CharacterRigPose,
  target: CharacterRigPose,
  lambda: number,
  deltaSec: number
): void {
  const alpha = 1 - Math.exp(-lambda * Math.min(deltaSec, 0.1));

  current.hipsPos.lerp(target.hipsPos, alpha);
  current.hipsQuat.slerp(target.hipsQuat, alpha);
  current.spineQuat.slerp(target.spineQuat, alpha);
  current.chestQuat.slerp(target.chestQuat, alpha);
  current.neckQuat.slerp(target.neckQuat, alpha);
  current.headQuat.slerp(target.headQuat, alpha);

  current.rightArm.shoulderQuat.slerp(target.rightArm.shoulderQuat, alpha);
  current.rightArm.upperArmQuat.slerp(target.rightArm.upperArmQuat, alpha);
  current.rightArm.elbowQuat.slerp(target.rightArm.elbowQuat, alpha);
  current.rightArm.wristQuat.slerp(target.rightArm.wristQuat, alpha);
  current.rightArm.handQuat.slerp(target.rightArm.handQuat, alpha);
  current.rightArm.fingerCurl = THREE.MathUtils.lerp(
    current.rightArm.fingerCurl,
    target.rightArm.fingerCurl,
    alpha
  );

  current.leftArm.shoulderQuat.slerp(target.leftArm.shoulderQuat, alpha);
  current.leftArm.upperArmQuat.slerp(target.leftArm.upperArmQuat, alpha);
  current.leftArm.elbowQuat.slerp(target.leftArm.elbowQuat, alpha);
  current.leftArm.wristQuat.slerp(target.leftArm.wristQuat, alpha);
  current.leftArm.handQuat.slerp(target.leftArm.handQuat, alpha);
  current.leftArm.fingerCurl = THREE.MathUtils.lerp(
    current.leftArm.fingerCurl,
    target.leftArm.fingerCurl,
    alpha
  );

  current.heldBy = target.heldBy;
  current.transferring = target.transferring;
  current.transferBlend = target.transferBlend;
  current.subBeat = target.subBeat;
  current.beatProgress = target.beatProgress;
  current.phaseProgress = target.phaseProgress;
  current.cameraYawTarget = THREE.MathUtils.lerp(
    current.cameraYawTarget,
    target.cameraYawTarget,
    alpha
  );
}
