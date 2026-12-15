import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type RenderMode = 'points' | 'mesh';

interface ScanPulse {
  originX: number;
  originZ: number;
  radius: number;
  strength: number;
}

interface TrackedObject {
  mesh: THREE.LineSegments;
  x: number;
  z: number;
  baseColor: THREE.Color;
  activeColor: THREE.Color;
}

const GRID_SIZE = 56;
const FIELD_SPAN = 26;
const POINT_COUNT = GRID_SIZE * GRID_SIZE;
const BASE_AZIMUTH = 0.78;
const BASE_POLAR = 1.02;

function getCorridorOffset(z: number): number {
  return Math.sin(z * 0.22) * 2.15;
}

function getBaseElevation(x: number, z: number): number {
  const roadCenter = getCorridorOffset(z);
  const distFromRoad = Math.abs(x - roadCenter);
  const corridorFlatten = THREE.MathUtils.smoothstep(distFromRoad, 1.5, 4.4);
  const edgeFade =
    1 -
    THREE.MathUtils.smoothstep(
      Math.max(Math.abs(x), Math.abs(z)),
      FIELD_SPAN * 0.34,
      FIELD_SPAN * 0.5
    ) *
      0.55;
  const ridge =
    (Math.sin(x * 0.48 + 0.4) * Math.cos(z * 0.42) +
      Math.sin((x + z) * 0.28) * 0.65 +
      1) *
    0.66;
  return ridge * corridorFlatten * edgeFade;
}

function createCircleSprite(): THREE.CanvasTexture | undefined {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;

  const gradient = ctx.createRadialGradient(16, 16, 2, 16, 16, 15);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.55, 'rgba(255, 255, 255, 0.9)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(16, 16, 15, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function isInteractiveElement(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'a, button, input, textarea, select, label, video, nav, [data-ui-control="true"]'
    )
  );
}

export default function TelemetryScene() {
  // eslint-disable-next-line unicorn/no-null
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line unicorn/no-null
  const coordsRef = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<RenderMode>('points');
  const [webglReady, setWebglReady] = useState(true);

  const modeRef = useRef<RenderMode>('points');
  const triggerPulseRef = useRef<() => void>();
  const resetCameraRef = useRef<() => void>();

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const initialWidth = Math.max(window.innerWidth, 1);
    const initialHeight = Math.max(window.innerHeight, 1);

    let isDarkTheme = document.documentElement.classList.contains('dark');
    const initialBg = isDarkTheme ? '#0a0e17' : '#f8f9fa';

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.setClearColor(initialBg, 0);
    container.append(renderer.domElement);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(initialBg, 0.044);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      40,
      initialWidth / initialHeight,
      0.1,
      90
    );

    const configureGridOpacity = (grid: THREE.GridHelper, opacity: number) => {
      if (Array.isArray(grid.material)) {
        for (const mat of grid.material) {
          mat.transparent = true;
          mat.opacity = opacity;
        }
      } else {
        grid.material.transparent = true;
        grid.material.opacity = opacity;
      }
    };

    // Light & Dark reference ground grids that dissolve into fog
    const lightGrid = new THREE.GridHelper(
      FIELD_SPAN,
      20,
      '#cbd5e1',
      '#e2e8f0'
    );
    lightGrid.position.y = -0.04;
    configureGridOpacity(lightGrid, 0.55);
    lightGrid.visible = !isDarkTheme;
    scene.add(lightGrid);

    const darkGrid = new THREE.GridHelper(FIELD_SPAN, 20, '#1e293b', '#141c2e');
    darkGrid.position.y = -0.04;
    configureGridOpacity(darkGrid, 0.72);
    darkGrid.visible = isDarkTheme;
    scene.add(darkGrid);

    // Terrain point-cloud & wireframe mesh sharing dynamic vertex positions
    const terrainGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(POINT_COUNT * 3);
    const baseYValues = new Float32Array(POINT_COUNT);
    const colors = new Float32Array(POINT_COUNT * 3);

    const slateLow = new THREE.Color(isDarkTheme ? '#334155' : '#94a3b8');
    const slateMid = new THREE.Color('#64748b');
    const cobalt = new THREE.Color(isDarkTheme ? '#3b82f6' : '#2563eb');
    const cyan = new THREE.Color('#38bdf8');
    const tempColor = new THREE.Color();

    let vertexIdx = 0;
    for (let row = 0; row < GRID_SIZE; row += 1) {
      const z = (row / (GRID_SIZE - 1) - 0.5) * FIELD_SPAN;
      for (let col = 0; col < GRID_SIZE; col += 1) {
        const x = (col / (GRID_SIZE - 1) - 0.5) * FIELD_SPAN;
        const y = getBaseElevation(x, z);
        const offset = vertexIdx * 3;

        positions[offset] = x;
        positions[offset + 1] = y;
        positions[offset + 2] = z;
        baseYValues[vertexIdx] = y;

        tempColor.copy(slateLow).lerp(slateMid, Math.min(y / 1.2, 1));
        colors[offset] = tempColor.r;
        colors[offset + 1] = tempColor.g;
        colors[offset + 2] = tempColor.b;

        vertexIdx += 1;
      }
    }

    const indices: number[] = [];
    for (let row = 0; row < GRID_SIZE - 1; row += 1) {
      for (let col = 0; col < GRID_SIZE - 1; col += 1) {
        const a = row * GRID_SIZE + col;
        const b = a + 1;
        const c = a + GRID_SIZE;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    terrainGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    terrainGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeometry.setIndex(indices);

    const spriteTexture = createCircleSprite();
    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
      map: spriteTexture,
      alphaTest: 0.04
    });
    const terrainPoints = new THREE.Points(terrainGeometry, pointsMaterial);
    scene.add(terrainPoints);

    const meshMaterial = new THREE.MeshBasicMaterial({
      vertexColors: true,
      wireframe: true,
      transparent: true,
      opacity: 0.36
    });
    const terrainMesh = new THREE.Mesh(terrainGeometry, meshMaterial);
    terrainMesh.visible = false;
    scene.add(terrainMesh);

    // Autonomous ego trajectory spline
    const curvePoints: THREE.Vector3[] = [];
    for (let step = 0; step <= 32; step += 1) {
      const z = (step / 32 - 0.5) * (FIELD_SPAN - 1.5);
      const x = getCorridorOffset(z);
      curvePoints.push(new THREE.Vector3(x, 0.16, z));
    }
    const egoCurve = new THREE.CatmullRomCurve3(curvePoints);
    const pathGeometry = new THREE.BufferGeometry().setFromPoints(
      egoCurve.getPoints(140)
    );
    const pathMaterial = new THREE.LineBasicMaterial({
      color: '#2563eb',
      transparent: true,
      opacity: 0.72
    });
    const pathLine = new THREE.Line(pathGeometry, pathMaterial);
    scene.add(pathLine);

    // Minimal geometric ego marker + scan ring
    const egoGroup = new THREE.Group();
    const egoBodyGeometry = new THREE.ConeGeometry(0.2, 0.56, 4);
    egoBodyGeometry.rotateX(Math.PI / 2);
    const egoBodyMaterial = new THREE.MeshBasicMaterial({
      color: '#2563eb',
      wireframe: true
    });
    const egoBody = new THREE.Mesh(egoBodyGeometry, egoBodyMaterial);
    egoGroup.add(egoBody);

    const egoCoreGeometry = new THREE.SphereGeometry(0.085, 10, 10);
    const egoCoreMaterial = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const egoCore = new THREE.Mesh(egoCoreGeometry, egoCoreMaterial);
    egoGroup.add(egoCore);
    scene.add(egoGroup);

    const ringGeometry = new THREE.RingGeometry(0.96, 1, 56);
    ringGeometry.rotateX(-Math.PI / 2);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: '#2563eb',
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide
    });
    const scanRing = new THREE.Mesh(ringGeometry, ringMaterial);
    scanRing.position.y = 0.04;
    scene.add(scanRing);

    // Minimal tracked perception bounding boxes along the corridor
    const boxSpecs = [
      { z: -7.2, offset: -2.1, w: 0.85, h: 0.8, d: 1.35 },
      { z: -3.8, offset: 1.95, w: 0.75, h: 0.7, d: 1.25 },
      { z: -0.6, offset: -1.85, w: 0.85, h: 0.95, d: 0.85 },
      { z: 2.5, offset: 1.85, w: 0.7, h: 0.65, d: 1.15 },
      { z: 5.6, offset: -2.05, w: 0.8, h: 1.15, d: 0.85 },
      { z: 8.4, offset: 1.9, w: 0.75, h: 0.75, d: 1.2 }
    ];
    const trackedObjects: TrackedObject[] = [];
    const boxGeometries: THREE.BufferGeometry[] = [];
    const boxMaterials: THREE.LineBasicMaterial[] = [];

    for (const spec of boxSpecs) {
      const boxGeo = new THREE.BoxGeometry(spec.w, spec.h, spec.d);
      const edgesGeo = new THREE.EdgesGeometry(boxGeo);
      boxGeo.dispose();
      const boxMat = new THREE.LineBasicMaterial({
        color: '#64748b',
        transparent: true,
        opacity: 0.52
      });
      const x = getCorridorOffset(spec.z) + spec.offset;
      const boxMesh = new THREE.LineSegments(edgesGeo, boxMat);
      boxMesh.position.set(x, spec.h / 2 + 0.02, spec.z);
      scene.add(boxMesh);

      boxGeometries.push(edgesGeo);
      boxMaterials.push(boxMat);
      trackedObjects.push({
        mesh: boxMesh,
        x,
        z: spec.z,
        baseColor: new THREE.Color('#64748b'),
        activeColor: new THREE.Color('#2563eb')
      });
    }

    const applyThemePalette = () => {
      isDarkTheme = document.documentElement.classList.contains('dark');
      const bg = isDarkTheme ? '#0a0e17' : '#f8f9fa';
      const primaryAccent = isDarkTheme ? '#3b82f6' : '#2563eb';
      const boxBaseHex = isDarkTheme ? '#475569' : '#64748b';
      const boxActiveHex = isDarkTheme ? '#60a5fa' : '#2563eb';

      renderer.setClearColor(bg, 0);
      fog.color.set(bg);
      lightGrid.visible = !isDarkTheme;
      darkGrid.visible = isDarkTheme;

      slateLow.set(isDarkTheme ? '#334155' : '#94a3b8');
      slateMid.set('#64748b');
      cobalt.set(primaryAccent);

      pathMaterial.color.set(primaryAccent);
      egoBodyMaterial.color.set(primaryAccent);
      ringMaterial.color.set(primaryAccent);

      for (const obj of trackedObjects) {
        obj.baseColor.set(boxBaseHex);
        obj.activeColor.set(boxActiveHex);
      }
    };

    applyThemePalette();

    const themeObserver = new MutationObserver(() => {
      applyThemePalette();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    // Spherical camera rig + scroll choreography + user orbit + raycast
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hitPoint = new THREE.Vector3();

    let pointerActive = false;
    let pointerWorldX = 0;
    let pointerWorldZ = 0;
    let pointerNormX = 0;
    let pointerNormY = 0;

    let orbitDragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastDragX = 0;
    let lastDragY = 0;
    let userAzimuth = 0;
    let userPolar = 0;
    let idleTime = 0;

    let currentAzimuth = BASE_AZIMUTH;
    let currentPolar = BASE_POLAR;
    let currentRadius = 13.4;
    const currentTarget = new THREE.Vector3(-3.85, 0.2, -0.8);
    const desiredTarget = new THREE.Vector3(-3.85, 0.2, -0.8);
    let currentSceneOpacity = 1;

    const pulses: ScanPulse[] = [];
    let egoProgress = 0.18;
    let autoPulseTimer = 0;

    const spawnPulse = (x: number, z: number, strength = 1.1) => {
      pulses.push({ originX: x, originZ: z, radius: 0.12, strength });
      if (pulses.length > 5) pulses.shift();
    };

    triggerPulseRef.current = () => {
      const egoPos = egoCurve.getPointAt(egoProgress);
      spawnPulse(egoPos.x, egoPos.z, 1.3);
    };

    resetCameraRef.current = () => {
      userAzimuth = 0;
      userPolar = 0;
    };

    const raycastPointer = (clientX: number, clientY: number) => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      pointerNormX = (clientX / w) * 2 - 1;
      pointerNormY = -(clientY / h) * 2 + 1;
      pointerNdc.set(pointerNormX, pointerNormY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hit = raycaster.ray.intersectPlane(groundPlane, hitPoint);
      if (hit) {
        pointerActive = true;
        pointerWorldX = THREE.MathUtils.clamp(
          hitPoint.x,
          -FIELD_SPAN * 0.5,
          FIELD_SPAN * 0.5
        );
        pointerWorldZ = THREE.MathUtils.clamp(
          hitPoint.z,
          -FIELD_SPAN * 0.5,
          FIELD_SPAN * 0.5
        );
        if (coordsRef.current) {
          coordsRef.current.textContent = `SCAN · X ${pointerWorldX.toFixed(
            2
          )}  Z ${pointerWorldZ.toFixed(2)}`;
        }
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      pointerDownX = event.clientX;
      pointerDownY = event.clientY;
      lastDragX = event.clientX;
      lastDragY = event.clientY;

      const inOrbitZone =
        event.target instanceof Element &&
        Boolean(event.target.closest('[data-orbit-zone="true"]'));

      if (inOrbitZone && !isInteractiveElement(event.target)) {
        orbitDragging = true;
      }
      raycastPointer(event.clientX, event.clientY);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (orbitDragging) {
        const dx = event.clientX - lastDragX;
        const dy = event.clientY - lastDragY;
        lastDragX = event.clientX;
        lastDragY = event.clientY;
        userAzimuth -= dx * 0.0055;
        userPolar = THREE.MathUtils.clamp(userPolar - dy * 0.0045, -0.42, 0.32);
      }
      raycastPointer(event.clientX, event.clientY);
    };

    const handlePointerUp = (event: PointerEvent) => {
      const movedDist = Math.hypot(
        event.clientX - pointerDownX,
        event.clientY - pointerDownY
      );
      orbitDragging = false;

      const selectedText = window.getSelection()?.toString() ?? '';
      if (
        movedDist < 6 &&
        selectedText.length === 0 &&
        !isInteractiveElement(event.target)
      ) {
        raycastPointer(event.clientX, event.clientY);
        if (pointerActive) {
          spawnPulse(pointerWorldX, pointerWorldZ, 1.35);
        }
      }
    };

    const handleBlur = () => {
      orbitDragging = false;
      pointerActive = false;
      if (coordsRef.current) {
        coordsRef.current.textContent = `LIDAR · ${POINT_COUNT} PTS`;
      }
    };

    const handleResize = () => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointerdown', handlePointerDown, {
      passive: true
    });
    window.addEventListener('pointermove', handlePointerMove, {
      passive: true
    });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('blur', handleBlur);
    window.addEventListener('resize', handleResize, { passive: true });

    let animationFrameId = 0;
    let lastTime = performance.now();
    const spherical = new THREE.Spherical();
    const offsetVec = new THREE.Vector3();

    const animate = (now: number) => {
      animationFrameId = requestAnimationFrame(animate);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const damp = 1 - Math.exp(-dt * 5.5);

      const vh = Math.max(window.innerHeight, 1);
      const vw = Math.max(window.innerWidth, 1);
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      const scrollY = window.scrollY;
      const heroLeave = THREE.MathUtils.clamp(scrollY / (vh * 0.85), 0, 1);
      const pageProgress = THREE.MathUtils.clamp(scrollY / maxScroll, 0, 1);

      // Smoothly attenuate canvas opacity below the Hero so body copy stays crisp
      const minBelowFoldOpacity = isDarkTheme ? 0.44 : 0.36;
      const targetOpacity = THREE.MathUtils.lerp(
        1,
        minBelowFoldOpacity,
        heroLeave
      );
      currentSceneOpacity = THREE.MathUtils.lerp(
        currentSceneOpacity,
        targetOpacity,
        damp
      );
      container.style.opacity = currentSceneOpacity.toFixed(3);

      // Frame corridor cleanly on the right through Hero & About, centering gently lower down
      const rightBiasFade = THREE.MathUtils.clamp(scrollY / (vh * 1.9), 0, 1);
      const desktopHeroShift = vw >= 1024 ? -3.85 : -0.5;
      const targetX = THREE.MathUtils.lerp(
        desktopHeroShift,
        -0.45,
        rightBiasFade
      );
      const targetZ = THREE.MathUtils.lerp(-0.8, 4.2, pageProgress);
      desiredTarget.set(targetX, 0.2, targetZ);
      currentTarget.lerp(desiredTarget, damp);

      if (!prefersReducedMotion && !orbitDragging) {
        idleTime += dt;
      }

      const idleSway = Math.sin(idleTime * 0.28) * 0.15;
      const parallaxAzimuth = pointerNormX * 0.055;
      const parallaxPolar = -pointerNormY * 0.035;

      const targetAzimuth =
        BASE_AZIMUTH +
        pageProgress * 0.48 +
        idleSway +
        userAzimuth +
        parallaxAzimuth;
      const targetPolar = THREE.MathUtils.clamp(
        THREE.MathUtils.lerp(BASE_POLAR, 0.74, heroLeave) +
          userPolar +
          parallaxPolar,
        0.38,
        1.36
      );
      const targetRadius = THREE.MathUtils.lerp(12.8, 15.2, heroLeave);

      currentAzimuth = THREE.MathUtils.lerp(
        currentAzimuth,
        targetAzimuth,
        damp
      );
      currentPolar = THREE.MathUtils.lerp(currentPolar, targetPolar, damp);
      currentRadius = THREE.MathUtils.lerp(currentRadius, targetRadius, damp);

      spherical.set(currentRadius, currentPolar, currentAzimuth);
      offsetVec.setFromSpherical(spherical);
      camera.position.copy(currentTarget).add(offsetVec);
      camera.lookAt(currentTarget);

      const isPoints = modeRef.current === 'points';
      terrainPoints.visible = isPoints;
      terrainMesh.visible = !isPoints;

      if (!prefersReducedMotion) {
        egoProgress = (egoProgress + dt * 0.042) % 1;
        autoPulseTimer += dt;
        if (autoPulseTimer >= 3.1) {
          autoPulseTimer = 0;
          const egoPos = egoCurve.getPointAt(egoProgress);
          spawnPulse(egoPos.x, egoPos.z, 0.95);
        }
      }

      const egoPos = egoCurve.getPointAt(egoProgress);
      const lookTarget = egoCurve.getPointAt((egoProgress + 0.015) % 1);
      egoGroup.position.copy(egoPos);
      egoGroup.lookAt(lookTarget);

      // Update expanding scan pulses
      for (let idx = pulses.length - 1; idx >= 0; idx -= 1) {
        const pulse = pulses[idx];
        pulse.radius += dt * 5.8;
        pulse.strength = Math.max(0, 1 - pulse.radius / 12.5);
        if (pulse.radius >= 12.5) {
          pulses.splice(idx, 1);
        }
      }

      const leadPulse = pulses[pulses.length - 1];
      if (leadPulse) {
        scanRing.visible = true;
        scanRing.position.set(leadPulse.originX, 0.04, leadPulse.originZ);
        scanRing.scale.setScalar(leadPulse.radius);
        ringMaterial.opacity = leadPulse.strength * 0.45;
      } else {
        scanRing.visible = false;
      }

      // Modulate terrain vertices & colors for hover + LiDAR pulses
      const posAttr = terrainGeometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const colAttr = terrainGeometry.getAttribute(
        'color'
      ) as THREE.BufferAttribute;

      for (let idx = 0; idx < POINT_COUNT; idx += 1) {
        const offset = idx * 3;
        const x = positions[offset];
        const z = positions[offset + 2];
        const baseY = baseYValues[idx];

        let lift = 0;
        let highlight = 0;

        if (pointerActive) {
          const dx = x - pointerWorldX;
          const dz = z - pointerWorldZ;
          const distSq = dx * dx + dz * dz;
          if (distSq < 6.25) {
            const factor = 1 - Math.sqrt(distSq) / 2.5;
            lift += factor * 0.45;
            highlight = Math.max(highlight, factor * 0.88);
          }
        }

        for (const pulse of pulses) {
          const dx = x - pulse.originX;
          const dz = z - pulse.originZ;
          const dist = Math.sqrt(dx * dx + dz * dz);
          const waveDelta = Math.abs(dist - pulse.radius);
          if (waveDelta < 0.95) {
            const waveIntensity = (1 - waveDelta / 0.95) * pulse.strength;
            lift += waveIntensity * 0.28;
            highlight = Math.max(highlight, waveIntensity);
          }
        }

        positions[offset + 1] = baseY + lift;

        tempColor.copy(slateLow).lerp(slateMid, Math.min(baseY / 1.2, 1));
        if (highlight > 0.01) {
          const accent = highlight > 0.65 ? cyan : cobalt;
          tempColor.lerp(accent, Math.min(highlight, 1));
        }
        colors[offset] = tempColor.r;
        colors[offset + 1] = tempColor.g;
        colors[offset + 2] = tempColor.b;
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      // Highlight bounding boxes as LiDAR waves sweep past them
      for (const obj of trackedObjects) {
        let boxHighlight = 0;
        if (pointerActive) {
          const dist = Math.hypot(obj.x - pointerWorldX, obj.z - pointerWorldZ);
          if (dist < 2.4) {
            boxHighlight = Math.max(boxHighlight, 1 - dist / 2.4);
          }
        }
        for (const pulse of pulses) {
          const dist = Math.hypot(obj.x - pulse.originX, obj.z - pulse.originZ);
          const waveDelta = Math.abs(dist - pulse.radius);
          if (waveDelta < 1.2) {
            boxHighlight = Math.max(
              boxHighlight,
              (1 - waveDelta / 1.2) * pulse.strength
            );
          }
        }
        const mat = obj.mesh.material as THREE.LineBasicMaterial;
        mat.color.copy(obj.baseColor).lerp(obj.activeColor, boxHighlight);
        mat.opacity = 0.45 + boxHighlight * 0.5;
      }

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      themeObserver.disconnect();
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('resize', handleResize);
      for (const grid of [lightGrid, darkGrid]) {
        grid.geometry.dispose();
        if (Array.isArray(grid.material)) {
          for (const mat of grid.material) mat.dispose();
        } else {
          grid.material.dispose();
        }
      }
      terrainGeometry.dispose();
      pointsMaterial.dispose();
      meshMaterial.dispose();
      spriteTexture?.dispose();
      pathGeometry.dispose();
      pathMaterial.dispose();
      egoBodyGeometry.dispose();
      egoBodyMaterial.dispose();
      egoCoreGeometry.dispose();
      egoCoreMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      for (const geo of boxGeometries) geo.dispose();
      for (const mat of boxMaterials) mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  if (!webglReady) {
    // eslint-disable-next-line unicorn/no-null
    return null;
  }

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none scene-edge-mask"
      />

      <div
        data-ui-control="true"
        className="fixed bottom-4 right-4 sm:right-6 z-30 flex items-center space-x-1.5 rounded-full border border-shade2/80 bg-shade0/80 backdrop-blur-md px-3 py-1.5 shadow-sm">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue animate-pulse mr-1" />
        <span
          ref={coordsRef}
          className="hidden sm:inline-block text-[10px] font-mono tracking-wider text-shade5 mr-2">
          {`LIDAR · ${POINT_COUNT} PTS`}
        </span>
        <button
          type="button"
          onClick={() =>
            setMode((prev) => (prev === 'points' ? 'mesh' : 'points'))
          }
          className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-full text-shade7 hover:text-blue active:text-blue active:scale-90 transition-all">
          {mode === 'points' ? 'Points' : 'Mesh'}
        </button>
        <span className="text-shade3 text-[10px]">|</span>
        <button
          type="button"
          onClick={() => triggerPulseRef.current?.()}
          className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-full text-shade7 hover:text-blue active:text-blue active:scale-90 transition-all">
          Pulse
        </button>
        <span className="text-shade3 text-[10px]">|</span>
        <button
          type="button"
          onClick={() => resetCameraRef.current?.()}
          className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-full text-shade7 hover:text-blue active:text-blue active:scale-90 transition-all">
          Reset
        </button>
      </div>
    </>
  );
}
