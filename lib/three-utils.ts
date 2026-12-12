import * as THREE from 'three';

export function createTravertineTexture(maxAnisotropy = 2, size = 128): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#E5DCCB';
    ctx.fillRect(0, 0, size, size);

    const bands = Math.max(24, Math.floor(size / 3));
    for (let i = 0; i < bands; i++) {
      const y = (i / bands) * size;
      const alpha = 0.04 + (i % 4) * 0.014;
      ctx.fillStyle =
        i % 2 === 0 ? `rgba(170, 152, 125, ${alpha})` : `rgba(245, 240, 232, ${alpha})`;
      ctx.fillRect(0, y, size, 1.5);
    }

    ctx.strokeStyle = 'rgba(130, 114, 92, 0.16)';
    ctx.lineWidth = 1;
    const rows = 4;
    const rowH = size / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rowH;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();

      const offset = r % 2 === 0 ? 0 : size / 4;
      for (let x = offset; x < size; x += size / 2) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + rowH);
        ctx.stroke();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createTeakWoodTexture(maxAnisotropy = 2, size = 128): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#6A472D';
    ctx.fillRect(0, 0, size, size);
    for (let x = 0; x < size; x += 4) {
      const shade = x % 8 === 0 ? 0.12 : 0.05;
      ctx.fillStyle = x % 8 === 0 ? `rgba(38, 22, 12, ${shade})` : `rgba(140, 96, 62, ${shade})`;
      ctx.fillRect(x, 0, 2, size);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createContactShadowTexture(size = 128): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, size * 0.08, half, half, half);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
