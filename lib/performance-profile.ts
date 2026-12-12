import { useSyncExternalStore } from 'react';

export type PerformanceProfile = 'high' | 'balanced' | 'performance';

export interface ProfileSettings {
  profile: PerformanceProfile;
  label: string;
  enable3DHero: boolean;
  enable3DCategoryStage: boolean;
  enableSmoothScroll: boolean;
  dpr: number | [number, number];
  shadows: boolean;
  antialias: boolean;
  textureSize: number;
  louverCount: number;
  foliageCount: number;
  pointLightCount: number;
  isSoftwareGl: boolean;
}

const STORAGE_KEY = 'jh_perf_profile_override';

let cachedDetected: { profile: PerformanceProfile; isSoftwareGl: boolean; hasWebGL: boolean } | null = null;
let cachedOverride: PerformanceProfile | null = null;

function probeHardware(): { profile: PerformanceProfile; isSoftwareGl: boolean; hasWebGL: boolean } {
  if (cachedDetected) return cachedDetected;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { profile: 'performance', isSoftwareGl: false, hasWebGL: false };
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobileViewport = window.innerWidth < 768;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const saveData = Boolean(nav.connection?.saveData);
  const cores = navigator.hardwareConcurrency || 4;
  const memory = nav.deviceMemory || 4;

  // Probe WebGL support and GPU renderer string
  let hasWebGL = false;
  let isSoftwareGl = false;
  let isHighEndGpu = false;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (gl) {
      hasWebGL = true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) || '');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      isHighEndGpu = /RTX|GTX|Radeon RX|Apple M[1-9]|Apple GPU|Quadro/i.test(gpu);
    }
  } catch {
    hasWebGL = false;
  }

  if (prefersReduced || isMobileViewport || saveData || !hasWebGL || isSoftwareGl || cores <= 2 || memory <= 2) {
    cachedDetected = { profile: 'performance', isSoftwareGl, hasWebGL };
    return cachedDetected;
  }

  if (window.innerWidth >= 1200 && (isHighEndGpu || (cores >= 8 && memory >= 8))) {
    cachedDetected = { profile: 'high', isSoftwareGl, hasWebGL };
    return cachedDetected;
  }

  cachedDetected = { profile: 'balanced', isSoftwareGl, hasWebGL };
  return cachedDetected;
}

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((cb) => cb());
}

export function setPerformanceProfileOverride(next: PerformanceProfile | null) {
  cachedOverride = next;
  try {
    if (next) {
      window.localStorage.setItem(STORAGE_KEY, next);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
  notifyListeners();
}

function readOverride(): PerformanceProfile | null {
  if (cachedOverride !== null) return cachedOverride;
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'high' || saved === 'balanced' || saved === 'performance') {
      cachedOverride = saved;
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onEnvChange = () => {
    cachedDetected = null;
    cb();
  };
  mq.addEventListener('change', onEnvChange);
  window.addEventListener('resize', onEnvChange, { passive: true });
  return () => {
    listeners.delete(cb);
    mq.removeEventListener('change', onEnvChange);
    window.removeEventListener('resize', onEnvChange);
  };
}

function getSnapshotKey(): string {
  const detected = probeHardware();
  const override = readOverride();
  const active = override || detected.profile;
  const allowWebGL = override ? detected.hasWebGL : !detected.isSoftwareGl && detected.hasWebGL;
  return `${active}:${detected.isSoftwareGl ? 'sw' : 'hw'}:${allowWebGL ? '1' : '0'}`;
}

function getServerSnapshotKey(): string {
  return 'performance:hw:0';
}

export function getSettingsForProfile(
  profile: PerformanceProfile,
  isSoftwareGl: boolean,
  allowWebGL = !isSoftwareGl
): ProfileSettings {
  if (profile === 'high') {
    return {
      profile: 'high',
      label: 'High',
      enable3DHero: allowWebGL,
      enable3DCategoryStage: allowWebGL,
      enableSmoothScroll: true,
      dpr: isSoftwareGl ? 1 : [1, 1.5],
      shadows: !isSoftwareGl,
      antialias: !isSoftwareGl,
      textureSize: 256,
      louverCount: 18,
      foliageCount: 10,
      pointLightCount: 1,
      isSoftwareGl,
    };
  }

  if (profile === 'balanced') {
    return {
      profile: 'balanced',
      label: 'Balanced',
      enable3DHero: allowWebGL,
      enable3DCategoryStage: allowWebGL,
      enableSmoothScroll: true,
      dpr: 1,
      shadows: false,
      antialias: false,
      textureSize: 128,
      louverCount: 10,
      foliageCount: 6,
      pointLightCount: 0,
      isSoftwareGl,
    };
  }

  return {
    profile: 'performance',
    label: 'Performance',
    enable3DHero: false,
    enable3DCategoryStage: false,
    enableSmoothScroll: false,
    dpr: 1,
    shadows: false,
    antialias: false,
    textureSize: 128,
    louverCount: 0,
    foliageCount: 0,
    pointLightCount: 0,
    isSoftwareGl,
  };
}

export function usePerformanceProfile(): ProfileSettings {
  const key = useSyncExternalStore(subscribe, getSnapshotKey, getServerSnapshotKey);
  const [profileStr, glStr, glAllowStr] = key.split(':');
  const profile = (profileStr as PerformanceProfile) || 'performance';
  return getSettingsForProfile(profile, glStr === 'sw', glAllowStr === '1');
}
