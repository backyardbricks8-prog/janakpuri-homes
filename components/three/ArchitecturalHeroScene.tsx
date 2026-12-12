'use client';

import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { ProfileSettings } from '@/lib/performance-profile';
import {
  createContactShadowTexture,
  createTeakWoodTexture,
  createTravertineTexture,
} from '@/lib/three-utils';

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function ArchitecturalVillaModel({
  settings,
  scrollProgressRef,
  pointerRef,
  invalidateRef,
}: {
  settings: ProfileSettings;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  invalidateRef: React.MutableRefObject<(() => void) | null>;
}) {
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const rootRef = useRef<THREE.Group>(null);
  const louversRef = useRef<THREE.InstancedMesh>(null);
  const foliageRef = useRef<THREE.InstancedMesh>(null);
  const revealRef = useRef(0);

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    return () => {
      invalidateRef.current = null;
    };
  }, [invalidate, invalidateRef]);

  const maxAniso = useMemo(
    () => Math.min(gl.capabilities.getMaxAnisotropy(), settings.profile === 'high' ? 4 : 2),
    [gl, settings.profile]
  );

  const travertineMap = useMemo(
    () => createTravertineTexture(maxAniso, settings.textureSize),
    [maxAniso, settings.textureSize]
  );
  const teakMap = useMemo(
    () => createTeakWoodTexture(maxAniso, settings.textureSize),
    [maxAniso, settings.textureSize]
  );
  const contactShadowMap = useMemo(() => createContactShadowTexture(128), []);

  useEffect(() => {
    return () => {
      travertineMap.dispose();
      teakMap.dispose();
      contactShadowMap.dispose();
    };
  }, [travertineMap, teakMap, contactShadowMap]);

  const materials = useMemo(() => {
    const stone = new THREE.MeshStandardMaterial({
      map: travertineMap,
      color: '#EAE2D3',
      roughness: 0.74,
      metalness: 0.04,
    });

    const obsidian = new THREE.MeshStandardMaterial({
      color: '#19191B',
      roughness: 0.36,
      metalness: 0.62,
    });

    const brass = new THREE.MeshStandardMaterial({
      color: '#C6A77B',
      metalness: 0.9,
      roughness: 0.24,
    });

    const teak = new THREE.MeshStandardMaterial({
      map: teakMap,
      color: '#8D5E3C',
      roughness: 0.65,
      metalness: 0.05,
    });

    // Single-pass reflective architectural glass (avoids costly transmission second pass)
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#C4D4DE',
      roughness: 0.08,
      metalness: 0.14,
      transparent: true,
      opacity: 0.44,
      clearcoat: settings.profile === 'high' ? 0.6 : 0.2,
      depthWrite: false,
    });

    const warmInterior = new THREE.MeshStandardMaterial({
      color: '#F5DFB8',
      emissive: '#E0AC69',
      emissiveIntensity: settings.pointLightCount > 0 ? 1.05 : 1.35,
      roughness: 0.85,
      metalness: 0.0,
    });

    const water = new THREE.MeshStandardMaterial({
      color: '#10181D',
      roughness: 0.12,
      metalness: 0.45,
    });

    const lawn = new THREE.MeshStandardMaterial({
      color: '#253324',
      roughness: 0.94,
      metalness: 0.0,
    });

    const foliage = new THREE.MeshStandardMaterial({
      color: '#344B31',
      roughness: 0.88,
      metalness: 0.0,
    });

    const contactShadow = new THREE.MeshBasicMaterial({
      map: contactShadowMap,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    const ground = new THREE.MeshStandardMaterial({
      color: '#161616',
      roughness: 0.95,
      metalness: 0.05,
    });

    return {
      stone,
      obsidian,
      brass,
      teak,
      glass,
      warmInterior,
      water,
      lawn,
      foliage,
      contactShadow,
      ground,
    };
  }, [travertineMap, teakMap, contactShadowMap, settings.profile, settings.pointLightCount]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useEffect(() => {
    if (!louversRef.current || settings.louverCount === 0) return;
    const dummy = new THREE.Object3D();
    const count = settings.louverCount;
    const span = 6.4;
    for (let i = 0; i < count; i++) {
      const x = -2.2 + (i / Math.max(1, count - 1)) * span;
      dummy.position.set(x, 3.25, 2.08);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      louversRef.current.setMatrixAt(i, dummy.matrix);
    }
    louversRef.current.instanceMatrix.needsUpdate = true;
    louversRef.current.computeBoundingSphere();
  }, [settings.louverCount]);

  useEffect(() => {
    if (!foliageRef.current || settings.foliageCount === 0) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const positions = [
      [-6.8, 0.85, 2.6, 1.1],
      [-6.2, 1.35, 2.3, 0.85],
      [6.6, 0.9, 2.4, 1.05],
      [7.1, 1.4, 2.1, 0.82],
      [-5.6, 0.48, 5.2, 0.55],
      [5.3, 0.46, 5.3, 0.52],
      [-7.6, 1.6, -1.8, 1.25],
      [7.5, 1.7, -2.0, 1.3],
      [-2.8, 0.36, 4.6, 0.36],
      [2.8, 0.36, 4.6, 0.36],
    ].slice(0, settings.foliageCount);

    positions.forEach(([x, y, z, s], idx) => {
      dummy.position.set(x, y, z);
      dummy.scale.set(s, s * 0.88, s);
      dummy.updateMatrix();
      foliageRef.current!.setMatrixAt(idx, dummy.matrix);
      color.setHSL(0.31 + (idx % 3) * 0.015, 0.25, 0.22 + (idx % 4) * 0.03);
      foliageRef.current!.setColorAt(idx, color);
    });
    foliageRef.current.instanceMatrix.needsUpdate = true;
    if (foliageRef.current.instanceColor) {
      foliageRef.current.instanceColor.needsUpdate = true;
    }
    foliageRef.current.computeBoundingSphere();
  }, [settings.foliageCount]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const cam = state.camera;

    let needsMoreFrames = false;

    if (revealRef.current < 0.998) {
      revealRef.current = THREE.MathUtils.damp(revealRef.current, 1, 3.2, dt);
      if (rootRef.current) {
        rootRef.current.position.y = THREE.MathUtils.lerp(-0.35, 0, revealRef.current);
      }
      needsMoreFrames = true;
    } else if (rootRef.current && rootRef.current.position.y !== 0) {
      rootRef.current.position.y = 0;
    }

    const scrollP = scrollProgressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    const baseX = 7.4 - scrollP * 6.0 + px * 0.55;
    const baseY = 3.2 + scrollP * 2.0 + py * 0.28;
    const baseZ = 14.6 - scrollP * 3.6;

    _targetPos.set(baseX, baseY, baseZ);
    _targetLook.set(0.2 - scrollP * 0.6, 2.1 - scrollP * 0.4, 0.0);

    const dx = Math.abs(cam.position.x - _targetPos.x);
    const dy = Math.abs(cam.position.y - _targetPos.y);
    const dz = Math.abs(cam.position.z - _targetPos.z);

    if (dx + dy + dz > 0.005) {
      cam.position.x = THREE.MathUtils.damp(cam.position.x, _targetPos.x, 4.5, dt);
      cam.position.y = THREE.MathUtils.damp(cam.position.y, _targetPos.y, 4.5, dt);
      cam.position.z = THREE.MathUtils.damp(cam.position.z, _targetPos.z, 4.5, dt);
      cam.lookAt(_targetLook);
      needsMoreFrames = true;
    }

    // Demand-based rendering: stop calling invalidate() once scene settles
    if (needsMoreFrames) {
      state.invalidate();
    }
  });

  return (
    <group ref={rootRef}>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow={settings.shadows} material={materials.ground}>
        <planeGeometry args={[70, 70]} />
      </mesh>

      {/* Lightweight baked contact shadow grounding */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.4, 0.0, 0.2]} material={materials.contactShadow}>
        <planeGeometry args={[18, 12]} />
      </mesh>

      <mesh position={[0, 0.01, 2.4]} receiveShadow={settings.shadows} material={materials.lawn}>
        <boxGeometry args={[18, 0.04, 11]} />
      </mesh>

      <mesh position={[0, 0.04, 5.9]} receiveShadow={settings.shadows} material={materials.water}>
        <boxGeometry args={[14.4, 0.04, 3.2]} />
      </mesh>
      <mesh position={[0, 0.05, 4.25]} material={materials.stone}>
        <boxGeometry args={[14.8, 0.08, 0.18]} />
      </mesh>

      <mesh position={[0, 0.07, 4.3]} material={materials.stone}>
        <boxGeometry args={[2.1, 0.08, 5.4]} />
      </mesh>

      <mesh position={[0, 0.16, 0]} receiveShadow={settings.shadows} castShadow={settings.shadows} material={materials.stone}>
        <boxGeometry args={[12.8, 0.32, 6.8]} />
      </mesh>

      {/* Left Travertine Volume */}
      <mesh position={[-3.6, 2.8, 0.2]} castShadow={settings.shadows} receiveShadow={settings.shadows} material={materials.stone}>
        <boxGeometry args={[3.8, 5.0, 5.0]} />
      </mesh>
      <mesh position={[-3.6, 1.75, 2.71]} material={materials.obsidian}>
        <boxGeometry args={[2.2, 2.7, 0.08]} />
      </mesh>
      <mesh position={[-3.6, 1.75, 2.66]} material={materials.warmInterior}>
        <boxGeometry args={[2.0, 2.5, 0.05]} />
      </mesh>
      <mesh position={[-3.6, 1.75, 2.76]} material={materials.glass}>
        <boxGeometry args={[2.05, 2.55, 0.04]} />
      </mesh>

      {/* Ground Floor Living Pavilion */}
      <mesh position={[2.2, 1.6, -0.3]} material={materials.warmInterior}>
        <boxGeometry args={[7.2, 2.5, 3.8]} />
      </mesh>
      <mesh position={[2.2, 1.6, 1.75]} material={materials.glass}>
        <boxGeometry args={[7.1, 2.55, 0.06]} />
      </mesh>
      {[-1.2, 1.1, 3.4, 5.6].map((x) => (
        <mesh key={`gf-mullion-${x}`} position={[x, 1.6, 1.78]} material={materials.obsidian}>
          <boxGeometry args={[0.08, 2.6, 0.1]} />
        </mesh>
      ))}

      {/* Cantilevered First Slab */}
      <mesh position={[1.4, 3.0, 0.4]} castShadow={settings.shadows} receiveShadow={settings.shadows} material={materials.stone}>
        <boxGeometry args={[9.4, 0.28, 5.4]} />
      </mesh>
      <mesh position={[1.4, 3.0, 3.12]} material={materials.brass}>
        <boxGeometry args={[9.44, 0.1, 0.06]} />
      </mesh>

      {/* Balcony Rail */}
      <mesh position={[3.6, 3.55, 2.95]} material={materials.glass}>
        <boxGeometry args={[4.6, 0.85, 0.04]} />
      </mesh>
      <mesh position={[3.6, 3.98, 2.95]} material={materials.brass}>
        <boxGeometry args={[4.64, 0.04, 0.07]} />
      </mesh>

      {/* Upper Suite Volume */}
      <mesh position={[1.6, 4.35, -0.1]} material={materials.warmInterior}>
        <boxGeometry args={[8.0, 2.3, 3.8]} />
      </mesh>
      <mesh position={[1.6, 4.35, 1.85]} material={materials.glass}>
        <boxGeometry args={[7.8, 2.35, 0.06]} />
      </mesh>

      {settings.louverCount > 0 && (
        <instancedMesh ref={louversRef} args={[undefined, undefined, settings.louverCount]}>
          <boxGeometry args={[0.08, 2.38, 0.22]} />
          <primitive object={materials.teak} attach="material" />
        </instancedMesh>
      )}

      {/* Roof Slab */}
      <mesh position={[1.2, 5.68, 0.35]} castShadow={settings.shadows} material={materials.stone}>
        <boxGeometry args={[10.2, 0.32, 5.5]} />
      </mesh>
      <mesh position={[1.2, 5.72, 3.12]} material={materials.brass}>
        <boxGeometry args={[10.24, 0.1, 0.06]} />
      </mesh>

      {/* Rooftop Lounge */}
      <mesh position={[0.4, 6.45, -0.5]} material={materials.obsidian}>
        <boxGeometry args={[6.4, 1.25, 3.2]} />
      </mesh>
      <mesh position={[0.4, 6.45, 1.12]} material={materials.glass}>
        <boxGeometry args={[5.8, 1.1, 0.05]} />
      </mesh>

      {/* Planters & Trees */}
      <mesh position={[-6.8, 0.22, 2.6]} material={materials.stone}>
        <boxGeometry args={[2.2, 0.44, 2.2]} />
      </mesh>
      <mesh position={[6.6, 0.22, 2.5]} material={materials.stone}>
        <boxGeometry args={[2.2, 0.44, 2.2]} />
      </mesh>
      <mesh position={[-6.7, 0.75, 2.6]} material={materials.teak}>
        <cylinderGeometry args={[0.08, 0.13, 1.1, 6]} />
      </mesh>
      <mesh position={[6.6, 0.75, 2.4]} material={materials.teak}>
        <cylinderGeometry args={[0.08, 0.13, 1.1, 6]} />
      </mesh>

      {settings.foliageCount > 0 && (
        <instancedMesh ref={foliageRef} args={[undefined, undefined, settings.foliageCount]}>
          <icosahedronGeometry args={[0.75, 0]} />
          <primitive object={materials.foliage} attach="material" />
        </instancedMesh>
      )}

      {settings.pointLightCount > 0 && (
        <pointLight position={[1.8, 3.1, 0.8]} color="#FFCA80" intensity={12} distance={12} decay={2} />
      )}
    </group>
  );
}

export function ArchitecturalHeroScene({
  active,
  settings,
  scrollProgressRef,
  pointerRef,
  invalidateRef,
  onContextLost,
}: {
  active: boolean;
  settings: ProfileSettings;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  invalidateRef: React.MutableRefObject<(() => void) | null>;
  onContextLost: () => void;
}) {
  const envTexRef = useRef<THREE.Texture | null>(null);

  useEffect(() => {
    return () => {
      envTexRef.current?.dispose();
    };
  }, []);

  return (
    <Canvas
      frameloop={active ? 'demand' : 'never'}
      shadows={settings.shadows}
      dpr={settings.dpr}
      camera={{ position: [7.4, 3.2, 14.6], fov: 38, near: 0.5, far: 100 }}
      gl={{
        antialias: settings.antialias,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
      onCreated={({ gl, scene }) => {
        const pmrem = new THREE.PMREMGenerator(gl);
        const roomEnv = new RoomEnvironment();
        const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
        envTexRef.current = envTex;
        scene.environment = envTex;
        scene.background = new THREE.Color('#111111');
        scene.fog = new THREE.FogExp2('#111111', 0.024);
        roomEnv.dispose();
        pmrem.dispose();

        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          onContextLost();
        });
      }}
    >
      <hemisphereLight args={['#8FA8C8', '#2C241C', 0.65]} />
      <directionalLight
        position={[14, 18, 12]}
        intensity={1.6}
        color="#FFE4B8"
        castShadow={settings.shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-10, 8, -10]} intensity={0.6} color="#A3B9D9" />

      <ArchitecturalVillaModel
        settings={settings}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        invalidateRef={invalidateRef}
      />
    </Canvas>
  );
}
