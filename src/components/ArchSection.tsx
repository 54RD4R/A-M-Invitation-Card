import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { DoorClosed, Sparkles } from 'lucide-react';
import { SceneImage } from './SceneImage';
import { MarigoldBurst } from './MarigoldBurst';

export function ArchSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const userClosedRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: [[0, 0], [1, 0.9999]],
  });

  const triggerOpen = () => {
    userClosedRef.current = false;
    setIsOpen((prev) => {
      if (!prev) {
        setBurstKey((k) => k + 1);
      }
      return true;
    });
  };

  const triggerClose = () => {
    userClosedRef.current = true;
    setIsOpen(false);
  };

  const triggerExtraPetals = () => {
    setBurstKey((k) => k + 1);
  };

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.2) {
      userClosedRef.current = false;
    }
    if (latest >= 0.5 && !isOpen && !userClosedRef.current) {
      triggerOpen();
    }
  });

  return (
    <section
      id="arch"
      ref={sectionRef}
      aria-label="Kashi Kari Archway Entrance"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isOpen) {
          triggerClose();
        }
      }}
      className="relative min-h-[165vh] w-full bg-gradient-to-b from-[#1B2547] via-[#17284E] to-[#1B2547]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-3 pt-3 pb-14 sm:pb-16">
        {/* Ambient Kashi Kari & Gold Halo Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(31,165,163,0.22) 0%, rgba(30,79,163,0.16) 40%, rgba(27,37,71,0.95) 78%)',
          }}
        />

        {/* Centred Arch Stage */}
        <div className="relative flex aspect-[9/16] w-[min(92vw,calc(80svh*9/16))] lg:w-[min(92vw,calc(84svh*9/16))] items-center justify-center overflow-hidden">
          {/* Opened Archway Sanctuary: Welcome Typography at Top + Couple at Bottom in Full Symmetry */}
          <div className="absolute left-[22%] right-[22%] top-[27%] bottom-[1%] overflow-hidden bg-[#FBF4E6] shadow-inner">
            <SceneImage
              assetKey="invitation_frame"
              decorative
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
            />
            {/* Soft symmetrical ivory glow so top typography and couple stand out cleanly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(251,244,230,0.9) 0%, rgba(251,244,230,0.72) 48%, rgba(251,244,230,0.45) 100%)',
              }}
            />

            <div className="relative z-12 flex h-full w-full flex-col items-center justify-between pt-[17%] pb-[3%] px-[10%] text-center">
              {/* Top Symmetrical Welcome Text */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isOpen ? 1 : 0,
                  y: isOpen ? 0 : -10,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.65,
                  delay: isOpen && !shouldReduceMotion ? 0.25 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex w-full flex-col items-center text-center"
              >
                <p
                  dir="rtl"
                  lang="ur"
                  className="font-urdu text-[clamp(0.9rem,2.2vw,1.25rem)] leading-[1.9] font-medium text-[#1E4FA3]"
                >
                  خوش آمدید
                </p>
                <h2 className="font-serif-display mt-0.5 text-[clamp(1.15rem,3.1vw,1.8rem)] leading-tight font-semibold tracking-wide text-[#3B2616]">
                  Ahad &amp; Maira
                </h2>
                <p className="font-ui mt-1 text-[8px] sm:text-[10px] font-medium tracking-[0.2em] text-[#3B2616]/80 uppercase">
                  25 · 26 · 27 Dec 2026
                </p>
                <div
                  aria-hidden="true"
                  className="mx-auto mt-2 h-px w-14 sm:w-20 bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent"
                />
              </motion.div>

              {/* Bottom Symmetrical Welcoming Couple Pose */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isOpen ? 1 : 0,
                  scale: isOpen ? 1 : 0.94,
                  y: isOpen ? 0 : 12,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.75,
                  delay: isOpen && !shouldReduceMotion ? 0.2 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex w-full flex-1 items-end justify-center overflow-hidden pt-2"
              >
                <SceneImage
                  assetKey="couple_welcoming"
                  className="max-h-full h-[96%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_6px_14px_rgba(59,38,22,0.22)]"
                />
              </motion.div>
            </div>
          </div>

          {/* Radial Golden Light Rays behind foreground arch when Doors Open */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: isOpen ? 0.65 : 0,
              scale: isOpen ? 1.12 : 0.7,
            }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute left-[18%] right-[18%] top-[24%] bottom-[4%] z-5 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(255,244,220,0.75) 0%, rgba(242,181,68,0.38) 42%, rgba(232,163,23,0.1) 66%, transparent 78%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* 3D Perspective Symmetrical Doors */}
          <div
            className="pointer-events-none absolute left-[24%] right-[24%] top-[29.5%] bottom-0 z-15 flex overflow-hidden"
            style={{ perspective: '1200px' }}
          >
            <motion.div
              initial={false}
              animate={{
                rotateY: isOpen ? -100 : 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0.25 : 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
              className="h-full w-1/2 overflow-hidden"
            >
              <SceneImage
                assetKey="door_left"
                className="h-full w-full object-fill drop-shadow-[4px_0_12px_rgba(0,0,0,0.45)]"
              />
            </motion.div>

            <motion.div
              initial={false}
              animate={{
                rotateY: isOpen ? 100 : 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0.25 : 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
              className="h-full w-1/2 overflow-hidden"
            >
              <SceneImage
                assetKey="door_left"
                decorative
                className="h-full w-full -scale-x-100 object-fill drop-shadow-[-4px_0_12px_rgba(0,0,0,0.45)]"
              />
            </motion.div>
          </div>

          {/* Kashi Kari Arch Frame */}
          <SceneImage
            assetKey="arch_frame"
            className="pointer-events-none relative z-20 h-full w-full object-contain drop-shadow-[0_22px_45px_rgba(0,0,0,0.6)]"
          />

          {/* Interactive Tap / Click / Enter Trigger when Closed */}
          {!isOpen && (
            <button
              type="button"
              onClick={triggerOpen}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerOpen();
                }
              }}
              aria-label="Tap or press Enter to open the kashi kari arch doors"
              className="group absolute left-[24%] right-[24%] top-[32%] bottom-[4%] z-30 flex min-h-[44px] cursor-pointer items-center justify-center rounded-t-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B544]"
            >
              <span className="rounded-xl border border-[#C9A24B]/70 bg-[#1B2547]/88 px-5 py-3 text-center text-[#FFF4DC] shadow-xl backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                <span className="block font-ui text-xs font-medium tracking-[0.14em] uppercase text-[#F2B544]">
                  Tap to open
                </span>
                <span
                  dir="rtl"
                  lang="ur"
                  className="font-urdu mt-0.5 block text-sm text-[#FFF4DC]"
                >
                  کھولنے کے لیے ٹیپ کریں
                </span>
              </span>
            </button>
          )}

          {/* 12 Marigold Petals Bursting Out */}
          <MarigoldBurst burstKey={burstKey} count={12} mode="burst" className="z-35" />
        </div>

        {/* Symmetrical Door Controls Below Archway */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center px-4 sm:bottom-4">
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-auto flex items-center justify-center gap-2.5 sm:gap-3"
            >
              <button
                type="button"
                onClick={triggerClose}
                aria-label="Close the kashi kari arch doors"
                className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#C9A24B]/70 bg-[#1B2547]/92 px-4 py-2 font-ui text-xs font-medium text-[#FFF4DC] shadow-lg backdrop-blur-md transition-colors hover:border-[#F2B544] hover:bg-[#233261] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
              >
                <DoorClosed className="h-4 w-4 text-[#F2B544]" aria-hidden="true" />
                <span>Close doors</span>
                <span dir="rtl" lang="ur" className="font-urdu text-xs text-[#F2B544]">
                  بند کریں
                </span>
              </button>

              <button
                type="button"
                onClick={triggerExtraPetals}
                className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#C9A24B]/80 bg-[#FFF4DC]/95 px-4 py-2 font-ui text-xs font-medium text-[#3B2616] shadow-lg backdrop-blur-md transition-colors hover:bg-[#F2B544] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
              >
                <Sparkles className="h-4 w-4 text-[#C9A24B]" aria-hidden="true" />
                <span>Shower petals</span>
              </button>
            </motion.div>
          ) : (
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={triggerOpen}
              className="pointer-events-auto flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#C9A24B]/60 bg-[#1B2547]/90 px-4 py-2 font-ui text-xs font-medium text-[#FFF4DC] shadow-lg backdrop-blur-md transition-colors hover:border-[#F2B544] hover:bg-[#233261] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
            >
              <span>Open doors</span>
              <span dir="rtl" lang="ur" className="font-urdu text-xs text-[#F2B544]">
                دروازے کھولیں
              </span>
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
