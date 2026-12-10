import { useMemo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { SceneImage } from './SceneImage';

interface FireflySpec {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
}

export function ClosingSection() {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();

  const fireflies = useMemo<FireflySpec[]>(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: 6 + ((i * 23) % 88),
        top: 10 + ((i * 31) % 78),
        size: 3 + (i % 3) * 1.5,
        duration: 4.5 + (i % 5) * 0.9,
        delay: (i % 6) * 0.55,
      })),
    []
  );

  return (
    <footer
      id="closing"
      ref={footerRef}
      aria-label="Closing Blessings"
      className="relative flex min-h-[92svh] w-full items-center justify-center overflow-hidden bg-[#1B2547] px-4 py-20 text-center text-[#FFF4DC]"
    >
      <SceneImage
        assetKey="night_closing"
        lazy
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D1326]/85 via-[#1B2547]/55 to-[#1B2547]/75"
      />

      {!shouldReduceMotion && isInView && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {fireflies.map((f) => (
            <motion.span
              key={f.id}
              initial={{ opacity: 0.1, x: 0, y: 0 }}
              animate={{
                opacity: [0.1, 0.95, 0.25, 0.85, 0.1],
                x: [0, f.id % 2 === 0 ? 18 : -18, f.id % 3 === 0 ? -10 : 10, 0],
                y: [0, -22, -10, -28, 0],
                scale: [0.8, 1.25, 0.9, 1.15, 0.8],
              }}
              transition={{
                duration: f.duration,
                delay: f.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#FFE082]"
              style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                width: `${f.size}px`,
                height: `${f.size}px`,
                boxShadow: '0 0 12px 3px rgba(242, 181, 68, 0.8)',
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-xl rounded-2xl border border-[#C9A24B]/35 bg-[#121933]/70 px-6 py-10 shadow-2xl backdrop-blur-sm sm:px-10 sm:py-12"
      >
        <p className="font-serif-display text-[clamp(1.75rem,4vw,2.75rem)] font-semibold text-balance text-[#FFF4DC]">
          Looking forward to see you
        </p>

        <p
          dir="rtl"
          lang="ur"
          className="font-urdu mt-4 text-2xl font-medium text-[#F2B544] sm:text-3xl"
        >
          جَزَاكَ اللهُ خَيْرًا
        </p>

        <p className="font-serif-display mt-4 text-xl italic text-[#FFF4DC]/90 sm:text-2xl">
          Please keep the couple in your dua&apos;s
        </p>

        <div className="mx-auto mt-8 h-[1px] w-24 bg-[#C9A24B]/50" />

        <p className="font-ui mt-5 text-xs tracking-[0.18em] text-[#FFF4DC]/75 uppercase">
          Sardar Muhammad Ahad &amp; Maira Mubeen · December 2026
        </p>
      </motion.div>
    </footer>
  );
}
