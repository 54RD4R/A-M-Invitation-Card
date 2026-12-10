const audioCache = new Map<string, HTMLAudioElement | null>();

async function verifyAudioUrl(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) return false;
    const type = res.headers.get('content-type') || '';
    if (type.includes('text/html')) return false;
    return type.includes('audio') || type.includes('octet-stream') || type === '';
  } catch {
    return false;
  }
}

export async function getSafeAudio(url: string, loop = false): Promise<HTMLAudioElement | null> {
  if (audioCache.has(url)) {
    return audioCache.get(url) ?? null;
  }
  const exists = await verifyAudioUrl(url);
  if (!exists) {
    audioCache.set(url, null);
    return null;
  }
  try {
    const audio = new Audio(url);
    audio.loop = loop;
    audio.preload = 'none';
    audioCache.set(url, audio);
    return audio;
  } catch {
    audioCache.set(url, null);
    return null;
  }
}

export async function playEffectAudio(url: string): Promise<void> {
  const audio = await getSafeAudio(url, false);
  if (!audio) return;
  try {
    audio.currentTime = 0;
    await audio.play();
  } catch {
    // Stay silent if blocked or unavailable
  }
}
