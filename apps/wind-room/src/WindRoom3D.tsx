import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import * as THREE from 'three';
import sceneArt from '../content/approved-visual-v2.webp';
import mangaBackdrop from '../content/vintage-manga-room-v5.webp';
import { CHIMES, type ChimeId } from './chimes';
import { beginGesture, finishGesture, type GestureStart } from './gestures';

interface WindRoom3DProps {
  active: ChimeId[];
  focused: number | null;
  motion: Record<number, number>;
  gust: number;
  playing: boolean;
  cameraView: number;
  compose: boolean;
  onStrike(id: ChimeId, force: number, direction: number): void;
  onReplace(index: number): void;
  onDropMaterial(index: number, id: ChimeId): void;
}

interface Rig {
  root: THREE.Group;
  movingParts: THREE.Object3D[];
  angleX: number;
  angleZ: number;
  velocityX: number;
  velocityZ: number;
  phase: number;
  dragging: boolean;
  dragAngleX: number;
  dragAngleZ: number;
  dragYaw: number;
  homeZ: number;
}

interface SceneRuntime {
  rigs: Rig[];
  chimeMount: THREE.Group;
  setActive(ids: ChimeId[]): void;
  kick(index: number, force: number, direction?: number): void;
  drag(index: number, dx: number, dy: number): void;
  release(index: number, dx: number, dy: number, elapsed: number): void;
  orbit(dx: number, dy: number): void;
  releaseOrbit(): void;
  gust(): void;
}

const CAMERA_POSITIONS = [
  new THREE.Vector3(0, 1.2, 7.4),
  new THREE.Vector3(-1.55, 1.35, 7.15),
  new THREE.Vector3(1.55, 1.2, 7.05),
  new THREE.Vector3(0.7, 0.1, 6.2),
  new THREE.Vector3(-1.25, 2.25, 5.8),
  new THREE.Vector3(0, 4.4, 7.5),
] as const;

const CAMERA_TARGETS = [
  new THREE.Vector3(0, 0.1, 0),
  new THREE.Vector3(-0.32, 0.15, 0),
  new THREE.Vector3(0.32, 0.1, 0),
  new THREE.Vector3(0, -0.45, 0),
  new THREE.Vector3(-0.75, 0.55, 0),
  new THREE.Vector3(0, 0.2, 0),
] as const;

function disposeTree(root: THREE.Object3D) {
  root.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        for (const value of Object.values(material)) {
          if (value instanceof THREE.Texture) value.dispose();
        }
        material.dispose();
      }
    }
  });
}

function addOutlinedMesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
  scale: [number, number, number] = [1, 1, 1],
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.scale.set(...scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry, 22),
    new THREE.LineBasicMaterial({ color: 0x302b27, transparent: true, opacity: 0.88 }),
  );
  edges.renderOrder = 4;
  mesh.add(edges);
  return mesh;
}

type TextureKind = 'paper' | 'wood' | 'bamboo' | 'metal' | 'stone';

function mangaTexture(color: THREE.ColorRepresentation, kind: TextureKind = 'paper') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const base = new THREE.Color(color);
  context.fillStyle = `#${base.getHexString()}`;
  context.fillRect(0, 0, 128, 128);
  const ink = kind === 'metal' ? '62,45,33' : '48,43,39';
  const highlight = kind === 'metal' ? '255,222,156' : '255,245,209';
  for (let index = 0; index < 74; index += 1) {
    const x = (index * 47) % 128;
    const y = (index * 71) % 128;
    const longGrain = kind === 'wood' || kind === 'bamboo';
    context.strokeStyle = `rgba(${index % 4 ? ink : highlight},${index % 3 ? 0.11 : 0.2})`;
    context.lineWidth = index % 9 === 0 ? 1.4 : 0.65;
    context.beginPath();
    context.moveTo(x, y);
    context.quadraticCurveTo(x + (longGrain ? 9 : 2), y + 5, x + (longGrain ? 24 : 5), y + 7);
    context.stroke();
  }
  if (kind === 'metal' || kind === 'stone') {
    for (let index = 0; index < 22; index += 1) {
      context.fillStyle = `rgba(${ink},${0.08 + (index % 3) * 0.035})`;
      context.beginPath();
      context.arc((index * 31) % 128, (index * 53) % 128, 1 + (index % 4), 0, Math.PI * 2);
      context.fill();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(kind === 'wood' || kind === 'bamboo' ? 1.4 : 1, 2.4);
  return texture;
}

function toon(color: THREE.ColorRepresentation, kind: TextureKind = 'paper') {
  return new THREE.MeshToonMaterial({ color: 0xffffff, map: mangaTexture(color, kind) });
}

function brassMap(channel: 'color' | 'roughness' | 'bump') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const base = channel === 'color' ? '#8a5d2d' : channel === 'roughness' ? '#8f8f8f' : '#7f7f7f';
  context.fillStyle = base;
  context.fillRect(0, 0, 256, 256);

  for (let index = 0; index < 180; index += 1) {
    const x = (index * 73) % 256;
    const y = (index * 41 + (index % 7) * 13) % 256;
    const radius = 1 + (index % 9) * 0.55;
    if (channel === 'color') {
      const palette = ['rgba(47,29,18,.28)', 'rgba(224,173,90,.24)', 'rgba(71,111,99,.22)', 'rgba(250,217,142,.2)'];
      context.fillStyle = palette[index % palette.length] ?? 'rgba(47,29,18,.28)';
    } else {
      const tone = channel === 'roughness' ? 105 + (index % 5) * 23 : 91 + (index % 7) * 12;
      context.fillStyle = `rgba(${tone},${tone},${tone},${0.22 + (index % 3) * 0.08})`;
    }
    context.beginPath();
    context.ellipse(x, y, radius * 1.7, radius, (index % 11) * 0.18, 0, Math.PI * 2);
    context.fill();
  }

  for (let index = 0; index < 38; index += 1) {
    const y = (index * 29) % 256;
    context.strokeStyle = channel === 'color' ? 'rgba(255,224,152,.2)' : 'rgba(210,210,210,.18)';
    context.lineWidth = index % 6 === 0 ? 1.25 : 0.55;
    context.beginPath();
    context.moveTo((index * 17) % 80, y);
    context.bezierCurveTo(72, y - 3, 184, y + 4, 256, y - 1);
    context.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  if (channel === 'color') texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.15, 1.8);
  return texture;
}

function agedBrassMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: brassMap('color'),
    roughnessMap: brassMap('roughness'),
    bumpMap: brassMap('bump'),
    bumpScale: 0.035,
    metalness: 0.82,
    roughness: 0.44,
    clearcoat: 0.16,
    clearcoatRoughness: 0.58,
    envMapIntensity: 1.45,
  });
}

function curtainTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return null;
  context.clearRect(0, 0, 128, 256);
  context.strokeStyle = 'rgba(255,250,231,.72)';
  context.lineWidth = 1.2;
  for (let y = -16; y < 272; y += 18) {
    for (let x = -16; x < 144; x += 18) {
      context.beginPath();
      context.arc(x + ((y / 18) % 2) * 9, y, 7, 0, Math.PI * 2);
      context.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.2, 3.2);
  return texture;
}

function addCord(parent: THREE.Object3D, x: number, length: number, y: number, color = 0x3d3830) {
  return addOutlinedMesh(parent, new THREE.CylinderGeometry(0.018, 0.018, length, 7), toon(color), [x, y - length / 2, 0]);
}

function createChime(id: ChimeId, index: number): Rig {
  const root = new THREE.Group();
  root.position.set(-1.05 + index * 0.7, 2.46, index % 2 === 0 ? 0.12 : -0.06);
  root.scale.setScalar(0.56);
  root.userData.slot = index;
  const movingParts: THREE.Object3D[] = [];
  const color = CHIMES[id].color;
  const dark = id === 'cast-iron' ? 0x3f4749 : 0x4b4137;
  addCord(root, 0, 0.58, 0, dark);

  if (id === 'bamboo') {
    const cap = addOutlinedMesh(root, new THREE.TorusGeometry(0.47, 0.055, 8, 22), toon(0xa9713e, 'bamboo'), [0, -0.63, 0], [Math.PI / 2, 0, 0]);
    movingParts.push(cap);
    [-0.29, 0, 0.29].forEach((x, tube) => {
      const length = [1.32, 1.72, 1.48][tube] ?? 1.4;
      const part = addOutlinedMesh(root, new THREE.CylinderGeometry(0.13, 0.15, length, 14, 1, true), toon(color, 'bamboo'), [x, -0.72 - length / 2, tube % 2 ? 0.08 : -0.05]);
      [-0.42, 0.02, 0.42].forEach((node) => addOutlinedMesh(part, new THREE.TorusGeometry(0.145, 0.018, 6, 12), toon(0x8f6237, 'bamboo'), [0, node * length, 0], [Math.PI / 2, 0, 0]));
      movingParts.push(part);
    });
  } else if (id === 'aged-brass' || id === 'cast-iron') {
    const metalMaterial = () => id === 'aged-brass' ? agedBrassMaterial() : toon(dark, 'metal');
    const bellProfile = [
      new THREE.Vector2(0.68, -0.39),
      new THREE.Vector2(0.64, -0.31),
      new THREE.Vector2(0.55, -0.14),
      new THREE.Vector2(0.49, 0.1),
      new THREE.Vector2(0.38, 0.31),
      new THREE.Vector2(0.22, 0.39),
    ];
    const bell = addOutlinedMesh(root, new THREE.LatheGeometry(bellProfile, 48), metalMaterial(), [0, -1.0, 0]);
    addOutlinedMesh(bell, new THREE.TorusGeometry(0.47, 0.022, 8, 32), metalMaterial(), [0, 0.13, 0], [Math.PI / 2, 0, 0]);
    addOutlinedMesh(root, new THREE.TorusGeometry(0.69, 0.055, 10, 36), metalMaterial(), [0, -1.39, 0], [Math.PI / 2, 0, 0]);
    addCord(root, 0, 0.62, -1.4, dark);
    const clapper = addOutlinedMesh(root, new THREE.SphereGeometry(0.13, 18, 12), metalMaterial(), [0, -2.05, 0]);
    movingParts.push(bell, clapper);
  } else if (id === 'aqua-glass' || id === 'smoke-glass') {
    const glassMaterial = new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity: 0.68, roughness: 0.2, transmission: 0.3, thickness: 0.18 });
    const bowl = addOutlinedMesh(root, new THREE.SphereGeometry(0.48, 26, 18, 0, Math.PI * 2, 0, Math.PI * 0.72), glassMaterial, [0, -1.0, 0], [0, 0, Math.PI]);
    addCord(root, 0, 1.0, -1.25, dark);
    const vane = addOutlinedMesh(root, new THREE.BoxGeometry(0.42, 0.88, 0.045), toon(id === 'smoke-glass' ? 0x65777c : 0x2f68a4), [0, -2.08, 0], [0, 0, -0.08]);
    movingParts.push(bowl, vane);
  } else if (id === 'wood-cubes') {
    addCord(root, 0, 2.12, -0.55, dark);
    [-0.85, -1.5, -2.15].forEach((y, partIndex) => {
      const cube = addOutlinedMesh(root, new THREE.BoxGeometry(0.55, 0.55, 0.55), toon(color, 'wood'), [0, y, 0], [0.08 * (partIndex - 1), 0.25 * partIndex, 0.05]);
      movingParts.push(cube);
    });
  } else if (id === 'silver-tube') {
    addOutlinedMesh(root, new THREE.TorusGeometry(0.38, 0.045, 8, 20), toon(0x9ba9ac), [0, -0.66, 0], [Math.PI / 2, 0, 0]);
    [-0.23, 0.23].forEach((x, tube) => {
      const part = addOutlinedMesh(root, new THREE.CylinderGeometry(0.09, 0.09, 1.55 + tube * 0.22, 14, 1, true), toon(color), [x, -1.48, 0]);
      movingParts.push(part);
    });
  } else if (id === 'jade-tablets') {
    addCord(root, 0, 2.15, -0.52, dark);
    [[-0.2, -0.9], [0.16, -1.5], [-0.1, -2.08]].forEach(([x, y], partIndex) => {
      const tablet = addOutlinedMesh(root, new THREE.CapsuleGeometry(0.22, 0.34, 5, 12), toon(color, 'stone'), [x ?? 0, y ?? -1, 0], [0, 0, partIndex % 2 ? 0.18 : -0.16], [1, 1, 0.28]);
      movingParts.push(tablet);
    });
  } else if (id === 'shell') {
    addCord(root, 0, 2.1, -0.52, dark);
    [[-0.22, -0.95], [0.18, -1.5], [-0.18, -2.0]].forEach(([x, y], partIndex) => {
      const shell = addOutlinedMesh(root, new THREE.SphereGeometry(0.26, 16, 10), toon(color), [x ?? 0, y ?? -1, 0], [0, 0, partIndex % 2 ? 0.2 : -0.2], [1, 0.72, 0.28]);
      movingParts.push(shell);
    });
  } else {
    const body = addOutlinedMesh(root, new THREE.CylinderGeometry(0.28, 0.48, 0.62, 22, 1, true), toon(color), [0, -0.95, 0]);
    addCord(root, 0, 0.7, -1.27, dark);
    const lower = addOutlinedMesh(root, new THREE.CylinderGeometry(0.26, 0.43, 0.56, 22, 1, true), toon(color), [0, -1.92, 0]);
    movingParts.push(body, lower);
  }

  root.traverse((object) => { object.userData.slot = index; object.userData.chimeId = id; });
  return {
    root,
    movingParts,
    angleX: 0,
    angleZ: 0,
    velocityX: 0,
    velocityZ: 0,
    phase: index * 1.37 + 0.4,
    dragging: false,
    dragAngleX: 0,
    dragAngleZ: 0,
    dragYaw: 0,
    homeZ: root.position.z,
  };
}

function createRoom(scene: THREE.Scene, backdropTexture: THREE.Texture) {
  const room = new THREE.Group();
  scene.add(room);

  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(6.2, 11),
    new THREE.MeshBasicMaterial({ map: backdropTexture, toneMapped: false, fog: false }),
  );
  backdrop.position.set(0, 0.55, -4.4);
  room.add(backdrop);

  const wood = () => toon(0x8f6039, 'wood');
  addOutlinedMesh(room, new THREE.BoxGeometry(4.55, 0.3, 1.35), wood(), [0, -2.55, -1.5]);
  addOutlinedMesh(room, new THREE.BoxGeometry(4.65, 0.12, 0.24), wood(), [0, 2.72, -2.08]);
  [-1.78, 1.78].forEach((x) => addOutlinedMesh(room, new THREE.BoxGeometry(0.14, 5.4, 0.2), wood(), [x, 0.05, -2.05]));

  const curtainMaterial = () => new THREE.MeshPhysicalMaterial({
    color: 0xfff8e7,
    map: curtainTexture(),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.18,
    roughness: 0.95,
    depthWrite: false,
  });
  const curtains = [-2.12, 2.12].map((x, side) => {
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 5.45, 18, 24), curtainMaterial());
    curtain.position.set(x, 0.12, -0.62);
    curtain.rotation.y = side === 0 ? -0.18 : 0.18;
    curtain.userData.side = side === 0 ? -1 : 1;
    const positions = curtain.geometry.getAttribute('position') as THREE.BufferAttribute;
    curtain.userData.base = Float32Array.from(positions.array as ArrayLike<number>);
    curtain.castShadow = true;
    room.add(curtain);
    return curtain;
  });

  addOutlinedMesh(room, new THREE.CylinderGeometry(0.065, 0.065, 7.4, 18), toon(0x4d4540, 'metal'), [0, 2.48, 0], [0, 0, Math.PI / 2]);

  const chimeMount = new THREE.Group();
  room.add(chimeMount);

  const windStreaks = Array.from({ length: 9 }, (_, index) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.72, 0, 0),
      new THREE.Vector3(-0.18, 0.08 + (index % 2) * 0.04, 0),
      new THREE.Vector3(0.32, -0.04, 0),
      new THREE.Vector3(0.78, 0.03, 0),
    ]);
    const streak = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 16, 0.012 + (index % 3) * 0.004, 5, false),
      new THREE.MeshBasicMaterial({ color: index % 2 ? 0x194f98 : 0x1c64b7, transparent: true, opacity: index % 2 ? 0.28 : 0.18 }),
    );
    streak.position.set(-5 + index * 1.2, 1.35 - (index % 5) * 0.62, 0.7 + (index % 3) * 0.18);
    streak.userData.offset = index * 1.2;
    room.add(streak);
    return streak;
  });
  return { room, curtains, chimeMount, windStreaks };
}

export function WindRoom3D({ active, focused, motion, gust, playing, cameraView, compose, onStrike, onReplace, onDropMaterial }: WindRoom3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const gestureStarts = useRef<Record<number, GestureStart | null>>({});
  const sceneGesture = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const runtimeRef = useRef<SceneRuntime | null>(null);
  const cameraViewRef = useRef(cameraView);
  const focusedRef = useRef(focused);
  const playingRef = useRef(playing);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => { cameraViewRef.current = cameraView; }, [cameraView]);
  useEffect(() => { focusedRef.current = focused; }, [focused]);
  useEffect(() => { playingRef.current = playing; }, [playing]);
  useEffect(() => { runtimeRef.current?.setActive(active); }, [active]);
  useEffect(() => { runtimeRef.current?.gust(); }, [gust]);
  useEffect(() => {
    if (focused === null) return;
    runtimeRef.current?.kick(focused, Math.abs(motion[focused] ?? 8) / 16, Math.sign(motion[focused] ?? 1));
  }, [focused, motion]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const automated = navigator.webdriver;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !automated, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglFailed(true);
      return;
    }
    renderer.setPixelRatio(automated ? 0.45 : Math.min(window.devicePixelRatio, 1.6));
    renderer.setClearColor(0xd9c49d, 1);
    renderer.shadowMap.enabled = !automated;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = 'wind-room-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.append(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xe6cfa4, 9, 17);
    const backdropTexture = new THREE.TextureLoader().load(mangaBackdrop);
    backdropTexture.colorSpace = THREE.SRGBColorSpace;
    backdropTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    camera.position.copy(CAMERA_POSITIONS[0]);
    camera.lookAt(CAMERA_TARGETS[0]);
    scene.add(new THREE.HemisphereLight(0xfff5da, 0x526870, 2.1));
    const sun = new THREE.DirectionalLight(0xffe0a3, 3.4);
    sun.position.set(-4, 7, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(512, 512);
    scene.add(sun);
    const brassHighlight = new THREE.PointLight(0xffc878, 26, 8, 1.8);
    brassHighlight.position.set(-1.1, 2.4, 3.4);
    scene.add(brassHighlight);
    const coolFill = new THREE.DirectionalLight(0xbadcf4, 1.4);
    coolFill.position.set(4, 2, 5);
    scene.add(coolFill);
    const { room, curtains, chimeMount, windStreaks } = createRoom(scene, backdropTexture);
    const targetPosition = new THREE.Vector3();
    const targetLook = new THREE.Vector3();
    const currentLook = CAMERA_TARGETS[0].clone();
    let rigs: Rig[] = [];
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let orbitYaw = 0;
    let orbitPitch = 0;
    let orbitVelocityYaw = 0;
    let orbitVelocityPitch = 0;
    let orbitDragging = false;
    let lastRenderedAt = -Infinity;

    const setActive = (ids: ChimeId[]) => {
      for (const child of chimeMount.children.slice()) {
        chimeMount.remove(child);
        disposeTree(child);
      }
      rigs = ids.map((id, index) => createChime(id, index));
      for (const rig of rigs) chimeMount.add(rig.root);
      if (runtimeRef.current) runtimeRef.current.rigs = rigs;
    };
    const kick = (index: number, force: number, direction = 1) => {
      const rig = rigs[index];
      if (!rig) return;
      const sign = direction < 0 ? -1 : 1;
      rig.velocityZ += sign * (0.018 + force * 0.032);
      rig.velocityX += 0.008 + force * 0.016;
    };
    const drag = (index: number, dx: number, dy: number) => {
      const rig = rigs[index];
      if (!rig || reducedMotion) return;
      rig.dragging = true;
      rig.dragAngleZ = THREE.MathUtils.clamp(dx * 0.0062, -0.48, 0.48);
      rig.dragAngleX = THREE.MathUtils.clamp(dy * 0.0038, -0.3, 0.3);
      rig.dragYaw = THREE.MathUtils.clamp(dx * 0.0045, -0.52, 0.52);
      rig.velocityZ = dx * 0.00075;
      rig.velocityX = dy * 0.0005;
    };
    const release = (index: number, dx: number, dy: number, elapsed: number) => {
      const rig = rigs[index];
      if (!rig) return;
      rig.dragging = false;
      const speed = Math.min(2.4, 36 / Math.max(16, elapsed));
      rig.velocityZ += THREE.MathUtils.clamp(dx * 0.0014 * speed, -0.11, 0.11);
      rig.velocityX += THREE.MathUtils.clamp(dy * 0.00085 * speed, -0.075, 0.075);
    };
    const orbit = (dx: number, dy: number) => {
      if (reducedMotion) return;
      orbitDragging = true;
      orbitYaw = THREE.MathUtils.clamp(orbitYaw - dx * 0.0033, -0.34, 0.34);
      orbitPitch = THREE.MathUtils.clamp(orbitPitch + dy * 0.0025, -0.18, 0.18);
      orbitVelocityYaw = -dx * 0.00048;
      orbitVelocityPitch = dy * 0.00034;
    };
    const releaseOrbit = () => { orbitDragging = false; };
    const gustAll = () => rigs.forEach((rig, index) => {
      rig.velocityZ += (index % 2 ? 1 : -1) * (0.022 + index * 0.003);
      rig.velocityX += 0.012 + index * 0.002;
    });
    runtimeRef.current = { rigs, chimeMount, setActive, kick, drag, release, orbit, releaseOrbit, gust: gustAll };
    setActive(active);
    gustAll();

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => { reducedMotion = media.matches; };
    media.addEventListener('change', onMotionChange);
    const resize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = width > height ? 38 : 44;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const onContextLost = (event: Event) => { event.preventDefault(); setWebglFailed(true); };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const animate = (time: number) => {
      if (time - lastRenderedAt < (automated ? 160 : 34)) return;
      const seconds = time * 0.001;
      const view = reducedMotion ? 0 : cameraViewRef.current;
      targetPosition.copy(CAMERA_POSITIONS[view] ?? CAMERA_POSITIONS[0]);
      targetPosition.z += Math.max(0, (0.9 - camera.aspect) * 10.4);
      targetLook.copy(CAMERA_TARGETS[view] ?? CAMERA_TARGETS[0]);
      if (!reducedMotion) {
        if (!orbitDragging) {
          orbitYaw = THREE.MathUtils.clamp(orbitYaw + orbitVelocityYaw, -0.38, 0.38);
          orbitPitch = THREE.MathUtils.clamp(orbitPitch + orbitVelocityPitch, -0.2, 0.2);
          orbitVelocityYaw *= 0.91;
          orbitVelocityPitch *= 0.89;
        }
        targetPosition.x += Math.sin(orbitYaw) * 2.65;
        targetPosition.y -= orbitPitch * 2.15;
        targetPosition.z -= Math.abs(orbitYaw) * 0.9;
        targetLook.x += orbitYaw * 0.72;
        targetLook.y -= orbitPitch * 0.46;
      }
      const cameraEase = reducedMotion ? 1 : orbitDragging ? 0.16 : 0.07;
      camera.position.lerp(targetPosition, cameraEase);
      currentLook.lerp(targetLook, cameraEase);
      camera.lookAt(currentLook);

      curtains.forEach((curtain, curtainIndex) => {
        const positions = curtain.geometry.getAttribute('position') as THREE.BufferAttribute;
        const base = curtain.userData.base as Float32Array;
        for (let vertex = 0; vertex < positions.count; vertex += 1) {
          const offset = vertex * 3;
          const baseX = base[offset] ?? 0;
          const baseY = base[offset + 1] ?? 0;
          const wave = reducedMotion ? 0 : Math.sin(seconds * 1.4 + baseY * 1.6 + curtainIndex) * 0.07 + Math.sin(seconds * 2.1 + baseY) * 0.035;
          positions.setXYZ(vertex, baseX + wave, baseY, wave * 1.8);
        }
        positions.needsUpdate = true;
      });

      windStreaks.forEach((streak, index) => {
        if (!reducedMotion) streak.position.x = -5 + ((seconds * (0.72 + (index % 3) * 0.13) + Number(streak.userData.offset)) % 10);
      });

      rigs.forEach((rig, index) => {
        const wind = reducedMotion ? 0 : Math.sin(seconds * 1.18 + rig.phase) * (playingRef.current ? 0.018 : 0.008);
        if (rig.dragging && !reducedMotion) {
          rig.angleZ = THREE.MathUtils.lerp(rig.angleZ, rig.dragAngleZ, 0.34);
          rig.angleX = THREE.MathUtils.lerp(rig.angleX, rig.dragAngleX, 0.3);
        } else {
          rig.velocityZ += (-rig.angleZ * 0.028 + wind) * 0.9;
          rig.velocityX += (-rig.angleX * 0.025 + wind * 0.55) * 0.9;
          rig.velocityZ *= 0.967;
          rig.velocityX *= 0.97;
          rig.angleZ += rig.velocityZ;
          rig.angleX += rig.velocityX;
        }
        rig.angleZ = THREE.MathUtils.clamp(rig.angleZ, -0.34, 0.34);
        rig.angleX = THREE.MathUtils.clamp(rig.angleX, -0.23, 0.23);
        if (Math.abs(rig.angleZ) >= 0.339 && Math.sign(rig.velocityZ) === Math.sign(rig.angleZ)) rig.velocityZ *= -0.35;
        if (Math.abs(rig.angleX) >= 0.229 && Math.sign(rig.velocityX) === Math.sign(rig.angleX)) rig.velocityX *= -0.35;
        rig.root.rotation.z = reducedMotion ? 0 : rig.angleZ;
        rig.root.rotation.x = reducedMotion ? 0 : rig.angleX;
        rig.root.rotation.y = THREE.MathUtils.lerp(rig.root.rotation.y, rig.dragging ? rig.dragYaw : 0, rig.dragging ? 0.24 : 0.08);
        rig.root.position.z = THREE.MathUtils.lerp(rig.root.position.z, rig.homeZ + (rig.dragging ? 0.48 : 0), rig.dragging ? 0.22 : 0.08);
        const targetScale = rig.dragging ? 0.61 : 0.56;
        rig.root.scale.setScalar(THREE.MathUtils.lerp(rig.root.scale.x, targetScale, rig.dragging ? 0.2 : 0.08));
        rig.movingParts.forEach((part, partIndex) => {
          part.rotation.y = Math.sin(seconds * (1.5 + partIndex * 0.08) + rig.phase + partIndex) * (reducedMotion ? 0 : 0.08);
          part.rotation.z += Math.sin(seconds * 2 + partIndex) * (reducedMotion ? 0 : 0.0009);
        });
        const button = buttonRefs.current[index];
        if (button) {
          button.dataset.swing = rig.root.rotation.z.toFixed(4);
          button.dataset.depth = rig.root.position.z.toFixed(3);
        }
      });
      room.rotation.y = reducedMotion ? 0 : Math.sin(seconds * 0.18) * 0.012 - orbitYaw * 0.08;
      if (mount.parentElement) {
        mount.parentElement.dataset.orbitYaw = orbitYaw.toFixed(4);
        mount.parentElement.dataset.orbitPitch = orbitPitch.toFixed(4);
        mount.parentElement.dataset.cameraX = camera.position.x.toFixed(3);
      }
      renderer.render(scene, camera);
      lastRenderedAt = performance.now();
    };
    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      media.removeEventListener('change', onMotionChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      runtimeRef.current = null;
      disposeTree(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const handleDown = (index: number, event: ReactPointerEvent<HTMLButtonElement>) => {
    gestureStarts.current[index] = beginGesture(event);
    runtimeRef.current?.drag(index, 0, 0);
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      // Synthetic accessibility activation may not own a native pointer.
    }
  };
  const handleMove = (index: number, event: ReactPointerEvent<HTMLButtonElement>) => {
    const start = gestureStarts.current[index];
    if (!start) return;
    runtimeRef.current?.drag(index, event.clientX - start.x, event.clientY - start.y);
  };
  const handleUp = (id: ChimeId, index: number, event: ReactPointerEvent<HTMLButtonElement>) => {
    const start = gestureStarts.current[index] ?? beginGesture(event);
    const gesture = finishGesture(start, event);
    gestureStarts.current[index] = null;
    runtimeRef.current?.release(index, event.clientX - start.x, event.clientY - start.y, event.timeStamp - start.at);
    runtimeRef.current?.kick(index, gesture.force, gesture.direction);
    onStrike(id, gesture.force, gesture.direction);
    if (compose) onReplace(index);
  };
  const handleCancel = (index: number, event: ReactPointerEvent<HTMLButtonElement>) => {
    const start = gestureStarts.current[index];
    gestureStarts.current[index] = null;
    if (start) runtimeRef.current?.release(index, event.clientX - start.x, event.clientY - start.y, event.timeStamp - start.at);
  };
  const handleSceneDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('button')) return;
    sceneGesture.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      // The browser may cancel capture during system gestures.
    }
  };
  const handleSceneMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gesture = sceneGesture.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture.x = event.clientX;
    gesture.y = event.clientY;
    runtimeRef.current?.orbit(dx, dy);
  };
  const handleSceneUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (sceneGesture.current?.pointerId !== event.pointerId) return;
    sceneGesture.current = null;
    runtimeRef.current?.releaseOrbit();
  };

  return (
    <div
      className="wind-room-3d"
      data-renderer={webglFailed ? 'fallback' : 'webgl'}
      data-space="3d"
      onPointerDown={handleSceneDown}
      onPointerMove={handleSceneMove}
      onPointerUp={handleSceneUp}
      onPointerCancel={handleSceneUp}
    >
      {webglFailed ? <img className="webgl-fallback" src={sceneArt} alt="" /> : <div ref={mountRef} className="webgl-mount" />}
      <div className="chime-hit-layer">
        {active.map((id, index) => (
          <button
            key={`${index}-${id}`}
            ref={(element) => { buttonRefs.current[index] = element; }}
            className={`chime-3d-hit${focused === index ? ' is-focused' : ''}`}
            data-slot={index}
            aria-label={`${CHIMES[id].label}, hook ${index + 1}`}
            onPointerDown={(event) => handleDown(index, event)}
            onPointerMove={(event) => handleMove(index, event)}
            onPointerUp={(event) => handleUp(id, index, event)}
            onPointerCancel={(event) => handleCancel(index, event)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                runtimeRef.current?.kick(index, 0.55);
                onStrike(id, 0.55, 0);
              }
            }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              const material = event.dataTransfer.getData('text/chime') as ChimeId;
              if (CHIMES[material]) onDropMaterial(index, material);
            }}
          >
            {compose && <span className="hook-number">0{index + 1}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
