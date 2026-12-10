import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { SceneImage } from './SceneImage';

interface DustParticle {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
}

export function CoverSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();
  const [lampLit, setLampLit] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const media = window.matchMedia('(pointer: coarse)');
      setIsTouchDevice(media.matches);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const farY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '10%']);
  const midY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '25%']);
  const frontY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '50%']);

  const dustParticles = useMemo<DustParticle[]>(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: 4 + ((i * 19) % 92),
        top: 15 + ((i * 23) % 72),
        size: 3 + (i % 4) * 1.5,
        duration: 5.5 + (i % 5) * 1.1,
        delay: (i % 6) * 0.65,
      })),
    []
  );

  const animateAmbient = !shouldReduceMotion && isInView;

  return (
    <section
      id="cover"
      ref={sectionRef}
      aria-label="Wedding Invitation Cover"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#E8A317]"
    >
      {/* Layer 1: Golden Sky */}
      <SceneImage
        assetKey="sky_golden"
        className="absolute inset-0 h-full w-full object-cover object-bottom"
      />

      {/* Full-width top sunlit scrim for crisp header contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-35 h-60 bg-gradient-to-b from-[#FFF4DC]/78 via-[#FFF4DC]/34 to-transparent"
      />

      {/* Ambient Drifting Mist */}
      {animateAmbient && (
        <div
          aria-hidden="true"
          className="animate-mist-drift pointer-events-none absolute inset-x-[-10%] bottom-[22svh] h-[24svh] bg-gradient-to-t from-[#FFF4DC]/50 via-[#FFF4DC]/18 to-transparent blur-lg"
        />
      )}

      {/* Bird Silhouettes Crossing Upper Sky */}
      {animateAmbient && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-10vw', y: '0vh', opacity: 0 }}
          animate={{
            x: ['-10vw', '110vw'],
            y: ['0vh', '-4vh', '1vh'],
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
          className="pointer-events-none absolute top-[14svh] left-0 z-10 flex items-center gap-4 text-[#3B2616]/55"
        >
          <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
            <path
              d="M1 8C5 2 9 2 13 6C17 2 21 2 25 8"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <svg width="18" height="9" viewBox="0 0 26 12" fill="none" className="-mt-3">
            <path
              d="M1 8C5 2 9 2 13 6C17 2 21 2 25 8"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <svg width="22" height="10" viewBox="0 0 26 12" fill="none" className="mt-2">
            <path
              d="M1 8C5 2 9 2 13 6C17 2 21 2 25 8"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      )}

      {/* Layer 2: Far Mustard Fields (parallax 0.1) */}
      <motion.div
        style={{ y: farY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[54svh] sm:h-[58svh] lg:h-[62svh] will-change-transform"
      >
        <SceneImage
          assetKey="fields_far"
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      {/* Layer 3: Mid Mustard Fields (parallax 0.25) */}
      <motion.div
        style={{ y: midY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-[42svh] sm:h-[46svh] lg:h-[50svh] will-change-transform"
      >
        <SceneImage
          assetKey="fields_mid"
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      {/* Layer 4: Bullock Cart crossing the mid path in a 45s loop */}
      {animateAmbient ? (
        <motion.div
          aria-hidden="true"
          initial={{ x: '88vw' }}
          animate={{ x: ['88vw', '-36vw'] }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute bottom-[32svh] left-0 z-18 h-[13svh] sm:h-[16svh] lg:bottom-[34svh] lg:h-[19svh] will-change-transform"
        >
          <SceneImage
            assetKey="bullock_cart"
            decorative
            className="h-full w-auto object-contain drop-shadow-md"
          />
        </motion.div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[32svh] right-[8vw] z-18 h-[14svh] lg:h-[18svh]"
        >
          <SceneImage
            assetKey="bullock_cart"
            decorative
            className="h-full w-auto object-contain drop-shadow-md"
          />
        </div>
      )}

      {/* Layer 5: Couple on the path (55svh mobile, 66-70svh laptop, framed cleanly above blossoms) */}
      <div className="pointer-events-none absolute bottom-[2svh] left-1/2 z-20 flex -translate-x-1/2 justify-center">
        <SceneImage
          assetKey="couple_path"
          className="h-[54svh] sm:h-[60svh] lg:h-[67svh] w-auto max-w-[92vw] object-contain drop-shadow-[0_14px_24px_rgba(59,38,22,0.28)]"
        />
      </div>

      {/* Layer 6: Front Mustard Fields (parallax 0.5 + ±1° ambient sway) */}
      <motion.div
        style={{ y: frontY }}
        className="pointer-events-none absolute inset-x-[-2%] bottom-[-2svh] z-30 h-[44svh] sm:h-[48svh] lg:h-[52svh] will-change-transform"
      >
        <div className={`relative h-full w-full ${animateAmbient ? 'animate-field-sway' : ''}`}>
          {/* Mobile & Tablet full-bleed foreground blossoms */}
          <SceneImage
            assetKey="fields_front"
            className="h-full w-full object-cover object-bottom lg:hidden"
          />
          {/* Desktop overlapping clusters so natural flower tips never slice horizontally */}
          <div className="hidden h-full w-full items-end justify-between lg:flex">
            <SceneImage
              assetKey="fields_front"
              decorative
              className="h-full w-auto object-contain object-bottom"
            />
            <SceneImage
              assetKey="fields_front"
              decorative
              className="-mx-24 h-[74%] w-auto object-contain object-bottom"
            />
            <SceneImage
              assetKey="fields_front"
              className="h-full w-auto -scale-x-100 object-contain object-bottom"
            />
          </div>
        </div>
      </motion.div>

      {/* Warm Light Spread when Hurricane Lamp is tapped */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: lampLit ? 1 : 0,
          scale: lampLit ? 1 : 0.72,
        }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -bottom-[10svh] -left-[12vw] z-35 h-[75svh] w-[85vw] max-w-[780px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 28% 74%, rgba(255, 224, 130, 0.78) 0%, rgba(242, 181, 68, 0.42) 36%, rgba(232, 163, 23, 0.14) 64%, transparent 78%)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Layer 7: Interactive Hurricane Lamp (bottom-left) */}
      <div className="absolute bottom-[3.5svh] left-3 sm:left-7 lg:left-12 z-40">
        <button
          type="button"
          onClick={() => setLampLit((prev) => !prev)}
          aria-pressed={lampLit}
          aria-label={lampLit ? 'Turn off warm lantern glow' : 'Tap lantern to spread warm light'}
          className="group relative flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center rounded-2xl p-1.5 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2616] active:scale-95"
        >
          {lampLit && (
            <span
              aria-hidden="true"
              className="animate-flame pointer-events-none absolute top-[44%] left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFE082] blur-md"
            />
          )}
          <SceneImage
            assetKey="hurricane_lamp"
            decorative
            className={`relative h-[15svh] sm:h-[18svh] lg:h-[21svh] w-auto object-contain transition-[filter] duration-300 ${
              lampLit
                ? 'drop-shadow-[0_0_22px_rgba(255,214,102,0.95)] brightness-110'
                : 'drop-shadow-[0_6px_14px_rgba(59,38,22,0.35)]'
            }`}
          />
          <span className="mt-1 rounded-md bg-[#3B2616]/78 px-2 py-0.5 text-[11px] font-medium text-[#FFF4DC] backdrop-blur-xs transition-opacity group-hover:bg-[#3B2616]">
            {lampLit ? 'Lantern lit' : 'Tap lamp'}
          </span>
        </button>
      </div>

      {/* ~20 Floating Golden Dust Particles */}
      {animateAmbient && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-35 overflow-hidden">
          {dustParticles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0.15, y: 0, x: 0 }}
              animate={{
                opacity: [0.15, 0.85, 0.25],
                y: [-8, -34, -56],
                x: [0, p.id % 2 === 0 ? 12 : -12, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#FFF4DC] shadow-[0_0_8px_rgba(242,181,68,0.9)]"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
              }}
            />
          ))}
        </div>
      )}

      {/* Top Bilingual Typography */}
      <header className="relative z-40 mx-auto flex max-w-[1200px] flex-col items-center px-4 pt-[max(0.85rem,env(safe-area-inset-top))] text-center sm:pt-4">
        <p
          dir="rtl"
          lang="ur"
          className="font-urdu text-base font-medium text-[#3B2616] sm:text-xl md:text-2xl"
        >
          بسم اللہ الرحمٰن الرحیم
        </p>

        <h1 className="mt-0.5 flex flex-col items-center text-balance text-[#3B2616]">
          <span className="font-serif-display text-[clamp(1.7rem,4.1vw,3.1rem)] font-semibold tracking-tight leading-[1.05]">
            Sardar Muhammad Ahad
          </span>
          <span className="font-serif-display text-[clamp(0.95rem,1.8vw,1.35rem)] italic text-[#7A440E]">
            weds
          </span>
          <span className="font-serif-display text-[clamp(1.7rem,4.1vw,3.1rem)] font-semibold tracking-tight leading-[1.05]">
            Maira Mubeen
          </span>
        </h1>

        <p
          dir="rtl"
          lang="ur"
          className="font-urdu mt-0.5 text-base font-medium text-[#3B2616] sm:text-lg md:text-xl"
        >
          سردار محمد احد <span className="mx-2 text-[#8A4D10]">·</span> مائرہ مبین
        </p>

        <p className="font-ui mt-1 text-xs font-medium tracking-[0.18em] text-[#3B2616]/90 sm:text-sm">
          25 · 26 · 27 December 2026
        </p>
      </header>

      {/* Bottom Scroll / Swipe Cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-center text-center">
        <div className="rounded-xl bg-[#3B2616]/72 px-4 py-1.5 text-[#FFF4DC] shadow-md backdrop-blur-xs">
          <div className="flex items-center justify-center gap-1.5 text-xs font-medium tracking-wide">
            <span>{isTouchDevice ? 'Swipe up' : 'Scroll down'}</span>
            <span aria-hidden="true">·</span>
            <span dir="rtl" lang="ur" className="font-urdu text-xs leading-loose">
              {isTouchDevice ? 'اوپر سوائپ کریں' : 'نیچے سکرول کریں'}
            </span>
          </div>
          <motion.div
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-0.5 flex justify-center text-[#F2B544]"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
