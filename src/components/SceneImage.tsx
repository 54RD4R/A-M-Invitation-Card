import { useEffect, useState } from 'react';
import { ASSETS, type AssetKey } from '../assets';
import { getCutoutImageUrl } from '../utils/cutout';

const wideProbeCache = new Map<string, Promise<boolean>>();

function probeWideImage(wideSrc: string): Promise<boolean> {
  const existing = wideProbeCache.get(wideSrc);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const res = await fetch(wideSrc, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      return res.ok && contentType.startsWith('image/');
    } catch {
      return false;
    }
  })();

  wideProbeCache.set(wideSrc, promise);
  return promise;
}

interface SceneImageProps {
  assetKey: AssetKey;
  className?: string;
  style?: React.CSSProperties;
  altOverride?: string;
  lazy?: boolean;
  decorative?: boolean;
  onStatus?: (key: AssetKey, loaded: boolean) => void;
}

export function SceneImage({
  assetKey,
  className = '',
  style,
  altOverride,
  lazy = false,
  decorative = false,
  onStatus,
}: SceneImageProps) {
  const asset = ASSETS[assetKey];
  const primarySrc = asset.compressedSrc ?? asset.src;
  const [resolvedSrc, setResolvedSrc] = useState<string>(
    asset.cutout === 'none' ? primarySrc : ''
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    async function resolveSource() {
      const renderSrc = async (chosenSrc: string): Promise<boolean> => {
        if (asset.cutout === 'none') {
          if (active) {
            setResolvedSrc(chosenSrc);
            setFailed(false);
          }
          return true;
        }
        try {
          const cutoutUrl = await getCutoutImageUrl(
            chosenSrc,
            asset.cutout,
            asset.trim,
            asset.cleanInteriorWhite
          );
          if (active) {
            setResolvedSrc(cutoutUrl);
            setFailed(false);
            onStatus?.(assetKey, true);
          }
          return true;
        } catch {
          return false;
        }
      };

      const ok = await renderSrc(primarySrc);
      if (!ok && primarySrc !== asset.src && active) {
        const fallbackOk = await renderSrc(asset.src);
        if (!fallbackOk && active) {
          setFailed(true);
          onStatus?.(assetKey, false);
        }
      } else if (!ok && active) {
        setFailed(true);
        onStatus?.(assetKey, false);
      }

      // Check optional wide variant at 1024px+ without delaying initial paint
      if (asset.wideSrc && typeof window !== 'undefined' && window.innerWidth >= 1024) {
        const hasWide = await probeWideImage(asset.wideSrc);
        if (hasWide && active) {
          await renderSrc(asset.wideSrc);
        }
      }
    }

    resolveSource();
    return () => {
      active = false;
    };
  }, [
    asset.cleanInteriorWhite,
    asset.cutout,
    asset.src,
    asset.trim,
    asset.wideSrc,
    assetKey,
    onStatus,
    primarySrc,
  ]);

  if (failed) {
    return (
      <div
        aria-hidden={decorative ? true : undefined}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : altOverride ?? asset.alt}
        className={className}
        style={{
          background: asset.fallbackGradient,
          ...style,
        }}
      />
    );
  }

  if (!resolvedSrc) {
    return (
      <div
        aria-hidden="true"
        className={className}
        style={{
          background: asset.cutout === 'none' ? asset.fallbackGradient : 'transparent',
          ...style,
        }}
      />
    );
  }

  const useLazyLoading = lazy && !resolvedSrc.startsWith('blob:');

  return (
    <img
      src={resolvedSrc}
      alt={decorative ? '' : altOverride ?? asset.alt}
      aria-hidden={decorative ? true : undefined}
      loading={useLazyLoading ? 'lazy' : 'eager'}
      decoding="async"
      draggable={false}
      referrerPolicy="no-referrer"
      onLoad={() => onStatus?.(assetKey, true)}
      onError={() => {
        if (resolvedSrc !== asset.src && !resolvedSrc.startsWith('blob:')) {
          setResolvedSrc(asset.src);
          return;
        }
        setFailed(true);
        onStatus?.(assetKey, false);
      }}
      className={className}
      style={style}
    />
  );
}
