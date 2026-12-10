import type { CutoutMode } from '../assets';

const processedCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();
let marigoldSpritesCache: string[] | null = null;
let marigoldSpritesPromise: Promise<string[]> | null = null;

function isNearWhite(r: number, g: number, b: number, threshold = 232): boolean {
  const min = Math.min(r, g, b);
  const max = Math.max(r, g, b);
  return min >= threshold && max - min <= 26;
}

function getWhiteness(r: number, g: number, b: number): number {
  const dr = 255 - r;
  const dg = 255 - g;
  const db = 255 - b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (/^https?:\/\//i.test(src) && !src.startsWith(window.location.origin)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      if (img.naturalWidth > 0) {
        resolve(img);
      } else {
        reject(new Error(`Empty image: ${src}`));
      }
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function floodFillWhite(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  seeds: Array<[number, number]>,
  threshold = 228
): Uint8Array {
  const total = width * height;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const tryPush = (x: number, y: number) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const idx = y * width + x;
    if (visited[idx]) return;
    const p = idx * 4;
    if (isNearWhite(data[p], data[p + 1], data[p + 2], threshold)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (const [sx, sy] of seeds) {
    tryPush(sx, sy);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) tryPush(x - 1, y);
    if (x + 1 < width) tryPush(x + 1, y);
    if (y > 0) tryPush(x, y - 1);
    if (y + 1 < height) tryPush(x, y + 1);
  }

  for (let i = 0; i < total; i++) {
    if (visited[i]) {
      data[i * 4 + 3] = 0;
    }
  }

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (visited[idx]) continue;

      const touchesBg =
        visited[idx - 1] ||
        visited[idx + 1] ||
        visited[idx - width] ||
        visited[idx + width];

      if (touchesBg) {
        const p = idx * 4;
        const dist = getWhiteness(data[p], data[p + 1], data[p + 2]);
        if (dist < 42) {
          data[p + 3] = 0;
        } else if (dist < 95) {
          const alpha = Math.round(((dist - 42) / 53) * 255);
          data[p + 3] = Math.min(data[p + 3], alpha);
        }
      }
    }
  }

  return visited;
}

function trimTransparentCanvas(
  sourceCanvas: HTMLCanvasElement,
  data: Uint8ClampedArray,
  width: number,
  height: number
): HTMLCanvasElement {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = data[(y * width + x) * 4 + 3];
      if (a > 12) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return sourceCanvas;
  }

  const pad = 4;
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(width - 1, maxX + pad);
  maxY = Math.min(height - 1, maxY + pad);

  const outW = maxX - minX + 1;
  const outH = maxY - minY + 1;
  const out = document.createElement('canvas');
  out.width = outW;
  out.height = outH;
  const outCtx = out.getContext('2d');
  if (outCtx) {
    outCtx.drawImage(sourceCanvas, minX, minY, outW, outH, 0, 0, outW, outH);
  }
  return out;
}

function clearNeutralWhitePockets(
  data: Uint8ClampedArray,
  width: number,
  height: number
): void {
  const total = width * height;
  const cleared = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    const p = i * 4;
    if (data[p + 3] === 0) continue;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    if (min >= 234 && max - min <= 16) {
      data[p + 3] = 0;
      cleared[i] = 1;
    }
  }

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (cleared[idx]) continue;
      const p = idx * 4;
      if (data[p + 3] === 0) continue;
      const touchesCleared =
        cleared[idx - 1] ||
        cleared[idx + 1] ||
        cleared[idx - width] ||
        cleared[idx + width];
      if (touchesCleared) {
        const min = Math.min(data[p], data[p + 1], data[p + 2]);
        const max = Math.max(data[p], data[p + 1], data[p + 2]);
        if (min >= 216 && max - min <= 20) {
          data[p + 3] = Math.min(data[p + 3], 90);
        }
      }
    }
  }
}

export async function getCutoutImageUrl(
  src: string,
  mode: CutoutMode,
  trim = false,
  cleanInteriorWhite = false
): Promise<string> {
  if (mode === 'none' || mode === 'sprites') {
    return src;
  }

  const cacheKey = `${src}|${mode}|${trim ? '1' : '0'}|${cleanInteriorWhite ? '1' : '0'}`;
  const cached = processedCache.get(cacheKey);
  if (cached) return cached;

  const existingPromise = inFlightCache.get(cacheKey);
  if (existingPromise) return existingPromise;

  const task = (async () => {
    const img = await loadImage(src);

    const maxDim = mode === 'arch' || mode === 'top' ? 1280 : 1100;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return src;

    ctx.drawImage(img, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height);
    const { data } = imageData;

    const seeds: Array<[number, number]> = [];
    if (mode === 'border' || mode === 'lamp') {
      for (let x = 0; x < width; x += 4) {
        seeds.push([x, 0], [x, height - 1]);
      }
      for (let y = 0; y < height; y += 4) {
        seeds.push([0, y], [width - 1, y]);
      }
      if (mode === 'lamp') {
        seeds.push(
          [Math.round(width * 0.5), Math.round(height * 0.14)],
          [Math.round(width * 0.5), Math.round(height * 0.21)]
        );
      }
    } else if (mode === 'top') {
      for (let x = 0; x < width; x += 3) {
        seeds.push([x, 0], [x, 2]);
      }
      for (let y = 0; y < Math.round(height * 0.55); y += 4) {
        seeds.push([0, y], [width - 1, y]);
      }
    } else if (mode === 'arch') {
      seeds.push(
        [Math.round(width * 0.5), Math.round(height * 0.6)],
        [Math.round(width * 0.5), Math.round(height * 0.78)],
        [Math.round(width * 0.5), height - 2]
      );
      for (let x = Math.round(width * 0.35); x <= Math.round(width * 0.65); x += 8) {
        seeds.push([x, height - 2]);
      }
    }

    floodFillWhite(data, width, height, seeds, mode === 'arch' ? 236 : 228);
    if (cleanInteriorWhite) {
      clearNeutralWhitePockets(data, width, height);
    }
    ctx.putImageData(imageData, 0, 0);

    const finalCanvas = trim ? trimTransparentCanvas(canvas, data, width, height) : canvas;

    const resultUrl = await new Promise<string>((resolve) => {
      finalCanvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(URL.createObjectURL(blob));
          } else {
            resolve(finalCanvas.toDataURL('image/png'));
          }
        },
        'image/png'
      );
    });

    processedCache.set(cacheKey, resultUrl);
    inFlightCache.delete(cacheKey);
    return resultUrl;
  })();

  inFlightCache.set(cacheKey, task);
  return task;
}

export async function getMarigoldSprites(src: string): Promise<string[]> {
  if (marigoldSpritesCache) return marigoldSpritesCache;
  if (marigoldSpritesPromise) return marigoldSpritesPromise;

  marigoldSpritesPromise = (async () => {
    try {
      const img = await loadImage(src);
      const maxDim = 960;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
      const width = Math.max(1, Math.round(img.naturalWidth * scale));
      const height = Math.max(1, Math.round(img.naturalHeight * scale));

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return [];

      ctx.drawImage(img, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height);
      const { data } = imageData;

      const seeds: Array<[number, number]> = [];
      for (let x = 0; x < width; x += 4) {
        seeds.push([x, 0], [x, height - 1]);
      }
      for (let y = 0; y < height; y += 4) {
        seeds.push([0, y], [width - 1, y]);
      }
      floodFillWhite(data, width, height, seeds, 228);
      ctx.putImageData(imageData, 0, 0);

      const total = width * height;
      const seen = new Uint8Array(total);
      const queue = new Int32Array(total);
      const boxes: Array<{ minX: number; minY: number; maxX: number; maxY: number; area: number }> = [];

      for (let y = 0; y < height; y += 2) {
        for (let x = 0; x < width; x += 2) {
          const startIdx = y * width + x;
          if (seen[startIdx] || data[startIdx * 4 + 3] <= 32) continue;

          let head = 0;
          let tail = 0;
          seen[startIdx] = 1;
          queue[tail++] = startIdx;

          let minX = x;
          let maxX = x;
          let minY = y;
          let maxY = y;
          let area = 0;

          while (head < tail) {
            const idx = queue[head++];
            const cx = idx % width;
            const cy = (idx - cx) / width;
            area++;
            if (cx < minX) minX = cx;
            if (cx > maxX) maxX = cx;
            if (cy < minY) minY = cy;
            if (cy > maxY) maxY = cy;

            const neighbors = [idx - 1, idx + 1, idx - width, idx + width];
            for (const nIdx of neighbors) {
              if (nIdx < 0 || nIdx >= total) continue;
              if (seen[nIdx]) continue;
              if (data[nIdx * 4 + 3] > 32) {
                seen[nIdx] = 1;
                queue[tail++] = nIdx;
              }
            }
          }

          if (area > 450) {
            boxes.push({ minX, minY, maxX, maxY, area });
          }
        }
      }

      const sprites: string[] = [];
      for (const box of boxes.slice(0, 14)) {
        const pad = 2;
        const sx = Math.max(0, box.minX - pad);
        const sy = Math.max(0, box.minY - pad);
        const sw = Math.min(width - sx, box.maxX - box.minX + 1 + pad * 2);
        const sh = Math.min(height - sy, box.maxY - box.minY + 1 + pad * 2);
        const spriteCanvas = document.createElement('canvas');
        spriteCanvas.width = sw;
        spriteCanvas.height = sh;
        const sCtx = spriteCanvas.getContext('2d');
        if (sCtx) {
          sCtx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
          sprites.push(spriteCanvas.toDataURL('image/png'));
        }
      }

      marigoldSpritesCache = sprites;
      return sprites;
    } catch {
      return [];
    }
  })();

  return marigoldSpritesPromise;
}
