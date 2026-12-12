'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { usePerformanceProfile, type ProfileSettings } from '@/lib/performance-profile';

export type SpatialCategoryKey = 'builder-floor' | 'apartment' | 'villa' | 'commercial';

const CAMERA_TARGETS: Record<SpatialCategoryKey, [number, number, number]> = {
  'builder-floor': [6.8, 3.8, 7.6],
  apartment: [7.8, 4.2, 8.0],
  villa: [7.0, 2.8, 8.2],
  commercial: [6.4, 2.7, 7.2],
};

function ArchitecturalMassing({
  activeCategory,
  settings,
  invalidateRef,
}: {
  activeCategory: SpatialCategoryKey;
  settings: ProfileSettings;
  invalidateRef: React.MutableRefObject<(() => void) | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);
  const groupRef = useRef<THREE.Group>(null);
  const floor1Ref = useRef<THREE.Group>(null);
  const floor2Ref = useRef<THREE.Group>(null);
  const floor3Ref = useRef<THREE.Group>(null);
  const floor4Ref = useRef<THREE.Group>(null);

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    return () => {
      invalidateRef.current = null;
    };
  }, [invalidate, invalidateRef]);

  useEffect(() => {
    invalidate();
  }, [activeCategory, invalidate]);

  const materials = useMemo(() => {
    const stone = new THREE.MeshStandardMaterial({
      color: '#E6DDD0',
      roughness: 0.68,
      metalness: 0.05,
    });
    const brass = new THREE.MeshStandardMaterial({
      color: '#C6A77B',
      metalness: 0.88,
      roughness: 0.25,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#B6C9D4',
      roughness: 0.1,
      metalness: 0.12,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const obsidian = new THREE.MeshStandardMaterial({
      color: '#1C1C1F',
      roughness: 0.34,
      metalness: 0.62,
    });
    return { stone, brass, glass, obsidian };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const cam = state.camera;
    let settled = true;

    const targetRotY = activeCategory === 'commercial' ? 0.35 : -0.18;
    if (groupRef.current) {
      const diffRot = Math.abs(groupRef.current.rotation.y - targetRotY);
      if (diffRot > 0.002) {
        groupRef.current.rotation.y = THREE.MathUtils.damp(
          groupRef.current.rotation.y,
          targetRotY,
          3.5,
          dt
        );
        settled = false;
      }
    }

    const [cx, cy, cz] = CAMERA_TARGETS[activeCategory];
    const camDiff =
      Math.abs(cam.position.x - cx) +
      Math.abs(cam.position.y - cy) +
      Math.abs(cam.position.z - cz);

    if (camDiff > 0.006) {
      cam.position.x = THREE.MathUtils.damp(cam.position.x, cx, 3.8, dt);
      cam.position.y = THREE.MathUtils.damp(cam.position.y, cy, 3.8, dt);
      cam.position.z = THREE.MathUtils.damp(cam.position.z, cz, 3.8, dt);
      cam.lookAt(0, 1.5, 0);
      settled = false;
    }

    const configs: Record<
      SpatialCategoryKey,
      {
        s1: [number, number, number];
        s2: [number, number, number];
        s3: [number, number, number];
        s4: [number, number, number];
      }
    > = {
      'builder-floor': {
        s1: [1.0, 1.0, 1.0],
        s2: [1.0, 1.0, 1.0],
        s3: [1.0, 1.0, 1.0],
        s4: [0.95, 1.0, 0.95],
      },
      apartment: {
        s1: [1.25, 1.0, 1.05],
        s2: [1.25, 1.0, 1.05],
        s3: [1.15, 1.0, 0.95],
        s4: [1.05, 1.0, 0.9],
      },
      villa: {
        s1: [1.45, 1.15, 1.35],
        s2: [1.15, 1.05, 1.0],
        s3: [0.001, 0.001, 0.001],
        s4: [0.001, 0.001, 0.001],
      },
      commercial: {
        s1: [1.5, 1.55, 1.1],
        s2: [1.5, 1.45, 1.05],
        s3: [0.001, 0.001, 0.001],
        s4: [0.001, 0.001, 0.001],
      },
    };

    const target = configs[activeCategory];
    const refs = [
      [floor1Ref, target.s1],
      [floor2Ref, target.s2],
      [floor3Ref, target.s3],
      [floor4Ref, target.s4],
    ] as const;

    refs.forEach(([ref, sc]) => {
      if (!ref.current) return;
      const diff =
        Math.abs(ref.current.scale.x - sc[0]) +
        Math.abs(ref.current.scale.y - sc[1]) +
        Math.abs(ref.current.scale.z - sc[2]);
      if (diff > 0.004) {
        ref.current.scale.x = THREE.MathUtils.damp(ref.current.scale.x, sc[0], 4.8, dt);
        ref.current.scale.y = THREE.MathUtils.damp(ref.current.scale.y, sc[1], 4.8, dt);
        ref.current.scale.z = THREE.MathUtils.damp(ref.current.scale.z, sc[2], 4.8, dt);
        settled = false;
      }
    });

    if (!settled && settings.enable3DCategoryStage) {
      state.invalidate();
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, -0.05, 0]} material={materials.obsidian}>
        <boxGeometry args={[7.2, 0.1, 5.4]} />
      </mesh>
      <mesh position={[0, 0.02, 0]} material={materials.brass}>
        <boxGeometry args={[5.6, 0.04, 4.0]} />
      </mesh>

      <group ref={floor1Ref} position={[0, 0.55, 0]}>
        <mesh material={materials.stone}>
          <boxGeometry args={[3.4, 0.86, 2.4]} />
        </mesh>
        <mesh position={[0, 0, 1.22]} material={materials.glass}>
          <boxGeometry args={[2.9, 0.68, 0.06]} />
        </mesh>
        <mesh position={[0, 0.45, 0.1]} material={materials.brass}>
          <boxGeometry args={[3.65, 0.06, 2.7]} />
        </mesh>
      </group>

      <group ref={floor2Ref} position={[0, 1.5, 0]}>
        <mesh material={materials.stone}>
          <boxGeometry args={[3.4, 0.86, 2.4]} />
        </mesh>
        <mesh position={[0, 0, 1.22]} material={materials.glass}>
          <boxGeometry args={[2.9, 0.68, 0.06]} />
        </mesh>
        <mesh position={[0, 0.45, 0.1]} material={materials.brass}>
          <boxGeometry args={[3.65, 0.06, 2.7]} />
        </mesh>
      </group>

      <group ref={floor3Ref} position={[0, 2.45, 0]}>
        <mesh material={materials.stone}>
          <boxGeometry args={[3.4, 0.86, 2.4]} />
        </mesh>
        <mesh position={[0, 0, 1.22]} material={materials.glass}>
          <boxGeometry args={[2.9, 0.68, 0.06]} />
        </mesh>
        <mesh position={[0, 0.45, 0.1]} material={materials.brass}>
          <boxGeometry args={[3.65, 0.06, 2.7]} />
        </mesh>
      </group>

      <group ref={floor4Ref} position={[0, 3.4, 0]}>
        <mesh material={materials.obsidian}>
          <boxGeometry args={[3.1, 0.78, 2.1]} />
        </mesh>
        <mesh position={[0, 0, 1.07]} material={materials.glass}>
          <boxGeometry args={[2.6, 0.58, 0.06]} />
        </mesh>
        <mesh position={[0, 0.42, 0.08]} material={materials.brass}>
          <boxGeometry args={[3.4, 0.07, 2.4]} />
        </mesh>
      </group>
    </group>
  );
}

export function CategorySpatialStage({
  activeCategory,
  fallbackVisual,
}: {
  activeCategory: SpatialCategoryKey;
  fallbackVisual?: React.ReactNode;
}) {
  const settings = usePerformanceProfile();
  const containerRef = useRef<HTMLDivElement>(null);
  const envTexRef = useRef<THREE.Texture | null>(null);
  const invalidateRef = useRef<(() => void) | null>(null);

  const [inViewport, setInViewport] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      { rootMargin: '150px 0px' }
    );
    observer.observe(el);

    const onVisibility = () => {
      setPageVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    return () => {
      envTexRef.current?.dispose();
    };
  }, []);

  const showLive3D = settings.enable3DCategoryStage && inViewport;

  return (
    <div ref={containerRef} className="w-full h-full bg-[#141414] relative">
      {!showLive3D ? (
        fallbackVisual || (
          <div className="w-full h-full bg-[#141414] flex flex-col items-center justify-center p-8 text-center">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C6A77B] mb-2">
              Architectural Massing Preview
            </p>
            <p className="font-serif text-2xl text-[#F5F2EC] capitalize">
              {activeCategory.replace('-', ' ')} Typology
            </p>
          </div>
        )
      ) : (
        <Canvas
          frameloop={inViewport && pageVisible ? 'demand' : 'never'}
          dpr={settings.dpr}
          camera={{ position: [6.8, 3.8, 7.6], fov: 36, near: 0.2, far: 60 }}
          gl={{
            antialias: settings.antialias,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          onCreated={({ gl, scene }) => {
            const pmrem = new THREE.PMREMGenerator(gl);
            const roomEnv = new RoomEnvironment();
            const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
            envTexRef.current = envTex;
            scene.environment = envTex;
            scene.background = new THREE.Color('#141414');
            roomEnv.dispose();
            pmrem.dispose();
          }}
        >
          <hemisphereLight args={['#9BB2CC', '#2E251C', 0.65]} />
          <directionalLight position={[8, 12, 8]} intensity={1.45} color="#FFE5BF" />
          <directionalLight position={[-6, 5, -5]} intensity={0.5} color="#8BA6C9" />
          <ArchitecturalMassing
            activeCategory={activeCategory}
            settings={settings}
            invalidateRef={invalidateRef}
          />
        </Canvas>
      )}
    </div>
  );
}
