import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../assets';
import { getMarigoldSprites } from '../utils/cutout';

interface MarigoldBurstProps {
  burstKey: number;
  count?: number;
  mode?: 'burst' | 'fall';
  className?: string;
}

interface ParticleSpec {
  id: number;
  xStart: number;
  yStart: number;
  xEnd: number;
  yEnd: number;
  rotateStart: number;
  rotateEnd: number;
  scale: number;
  duration: number;
  delay: number;
}

export function MarigoldBurst({
  burstKey,
  count = 12,
  mode = 'burst',
  className = '',
}: MarigoldBurstProps) {
  const shouldReduceMotion = useReducedMotion();
  const [sprites, setSprites] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    const marigoldSrc = ASSETS.marigold_petals.compressedSrc ?? ASSETS.marigold_petals.src;
    getMarigoldSprites(marigoldSrc).then((list) => {
      if (active && list.length > 0) {
        setSprites(list);
      } else if (active && marigoldSrc !== ASSETS.marigold_petals.src) {
        getMarigoldSprites(ASSETS.marigold_petals.src).then((fallbackList) => {
          if (active && fallbackList.length > 0) setSprites(fallbackList);
        });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const particles = useMemo<ParticleSpec[]>(() => {
    if (burstKey === 0) return [];
    return Array.from({ length: count }, (_, idx) => {
      const seed = (burstKey * 31 + idx * 17) % 100;
      const angle = (idx / count) * Math.PI * 2 + (seed % 10) * 0.08;
      if (mode === 'fall') {
        const startX = 12 + ((idx * 73 + seed) % 76);
        return {
          id: idx,
          xStart: startX,
          yStart: -8 - (idx % 3) * 6,
          xEnd: startX + ((idx % 2 === 0 ? 1 : -1) * (8 + (seed % 12))),
          yEnd: 108,
          rotateStart: (seed * 3) % 360,
          rotateEnd: ((seed * 3) % 360) + (idx % 2 === 0 ? 220 : -220),
          scale: 0.65 + (seed % 5) * 0.12,
          duration: 1.9 + (idx % 4) * 0.25,
          delay: (idx % 5) * 0.08,
        };
      }
      const radius = 34 + (seed % 28);
      return {
        id: idx,
        xStart: 50,
        yStart: 50,
        xEnd: 50 + Math.cos(angle) * radius,
        yEnd: 48 + Math.sin(angle) * radius + 12,
        rotateStart: (seed * 2) % 180,
        rotateEnd: ((seed * 2) % 180) + (idx % 2 === 0 ? 280 : -280),
        scale: 0.7 + (seed % 4) * 0.14,
        duration: 1.55 + (idx % 4) * 0.18,
        delay: (idx % 3) * 0.05,
      };
    });
  }, [burstKey, count, mode]);

  if (burstKey === 0 || shouldReduceMotion) {
    return null;
  }

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((p) => {
        const spriteSrc = sprites.length > 0 ? sprites[p.id % sprites.length] : null;
        return (
          <motion.div
            key={`${burstKey}-${p.id}`}
            initial={{
              left: `${p.xStart}%`,
              top: `${p.yStart}%`,
              opacity: 0,
              scale: 0.3,
              rotate: p.rotateStart,
            }}
            animate={{
              left: `${p.xEnd}%`,
              top: `${p.yEnd}%`,
              opacity: [0, 1, 1, 0],
              scale: [0.4, p.scale, p.scale * 0.92, p.scale * 0.75],
              rotate: p.rotateEnd,
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10"
          >
            {spriteSrc ? (
              <img
                src={spriteSrc}
                alt=""
                className="w-full h-full object-contain drop-shadow-sm"
                draggable={false}
              />
            ) : (
              <svg viewBox="0 0 24 24" className="w-full h-full text-[#E8A317]">
                <path
                  fill="currentColor"
                  d="M12 2C9 6 7 10 9 15c1.5 3.5 5.5 4.5 7 1.5 2-4 0-9-4-14.5z"
                />
              </svg>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
