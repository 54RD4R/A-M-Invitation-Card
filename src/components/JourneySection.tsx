import { useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SceneImage } from './SceneImage';

interface StarSpec {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();
  const [lampsBoosted, setLampsBoosted] = useState(false);

  // Uses numeric non-preset offset so Motion tracks JS scroll monotonically (avoids Chromium ViewTimeline contain reversal)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: [
      [0, 0],
      [1, 0.9999],
    ],
  });

  // Sky crossfade golden -> dusk
  const goldenOpacity = useTransform(scrollYProgress, [0.06, 0.56], [1, 0]);
  const duskOpacity = useTransform(scrollYProgress, [0.06, 0.56], [0, 1]);

  // Fields + couple scale up from bottom center and fade out seamlessly
  const fieldsScale = useTransform(scrollYProgress, [0, 0.52], [1, 1.24]);
  const fieldsOpacity = useTransform(scrollYProgress, [0.06, 0.48], [1, 0]);

  // City skyline rises & scales 0.8 -> 1 anchored at bottom center
  const cityY = useTransform(scrollYProgress, [0.22, 0.76], ['20%', '0%']);
  const cityScale = useTransform(scrollYProgress, [0.22, 0.76], [0.8, 1]);
  const cityOpacity = useTransform(scrollYProgress, [0.2, 0.52], [0, 1]);

  // Street lamps fade in & warm glow blooms cleanly past 50%
  const lampsOpacity = useTransform(scrollYProgress, [0.44, 0.72], [0, 1]);
  const lampGlowOpacity = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);

  // Twinkling stars appear across dusk sky
  const starsOpacity = useTransform(scrollYProgress, [0.32, 0.72], [0, 1]);

  // Centered bilingual caption
  const captionOpacity = useTransform(scrollYProgress, [0.08, 0.24, 0.74, 0.94], [0, 1, 1, 0]);

  const stars = useMemo<StarSpec[]>(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: 3 + ((i * 29) % 94),
        top: 4 + ((i * 17) % 44),
        size: i % 5 === 0 ? 3 : 2,
        delay: (i % 7) * 0.45,
      })),
    []
  );

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-label="Journey from Mustard Fields to Faisalabad at Dusk"
      className="relative h-[250vh] w-full bg-[#1B2547]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Sky Layers */}
        <motion.div
          style={{ opacity: shouldReduceMotion ? 0 : goldenOpacity }}
          className="absolute inset-0"
        >
          <SceneImage
            assetKey="sky_golden"
            className="h-full w-full object-cover object-bottom"
          />
        </motion.div>

        <motion.div
          style={{ opacity: shouldReduceMotion ? 1 : duskOpacity }}
          className="absolute inset-0"
        >
          <SceneImage
            assetKey="sky_dusk"
            className="h-full w-full object-cover object-top"
          />
        </motion.div>

        {/* CSS Twinkling Stars */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: shouldReduceMotion ? 0.9 : starsOpacity }}
          className="pointer-events-none absolute inset-0 z-10"
        >
          {stars.map((star) => (
            <span
              key={star.id}
              className="absolute rounded-full bg-[#FFF4DC]"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animation:
                  shouldReduceMotion || !isInView
                    ? undefined
                    : `starTwinkle 3.2s ease-in-out ${star.delay}s infinite`,
                boxShadow: '0 0 6px rgba(255, 244, 220, 0.85)',
              }}
            />
          ))}
        </motion.div>

        {/* Departing Fields & Couple matching Cover composition for seamless transition */}
        {!shouldReduceMotion && (
          <motion.div
            style={{
              scale: fieldsScale,
              opacity: fieldsOpacity,
              transformOrigin: 'bottom center',
            }}
            className="pointer-events-none absolute inset-0 z-20 will-change-transform"
          >
            <div className="absolute inset-x-0 bottom-0 h-[54svh] sm:h-[58svh] lg:h-[62svh]">
              <SceneImage
                assetKey="fields_far"
                decorative
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-[42svh] sm:h-[46svh] lg:h-[50svh]">
              <SceneImage
                assetKey="fields_mid"
                decorative
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute bottom-[2svh] left-1/2 -translate-x-1/2">
              <SceneImage
                assetKey="couple_path"
                decorative
                className="h-[54svh] sm:h-[60svh] lg:h-[67svh] w-auto object-contain"
              />
            </div>
            <div className="absolute inset-x-[-2%] bottom-[-2svh] h-[44svh] sm:h-[48svh] lg:h-[52svh]">
              <SceneImage
                assetKey="fields_front"
                decorative
                className="h-full w-full object-cover object-bottom lg:hidden"
              />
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
                  decorative
                  className="h-full w-auto -scale-x-100 object-contain object-bottom"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Arriving Faisalabad Skyline (preserves full spire AND gateway arches across mobile/laptop) */}
        <motion.div
          style={
            shouldReduceMotion
              ? { opacity: 1 }
              : {
                  y: cityY,
                  scale: cityScale,
                  opacity: cityOpacity,
                  transformOrigin: 'bottom center',
                }
          }
          className="pointer-events-none absolute inset-x-0 bottom-0 z-25 flex justify-center will-change-transform"
        >
          {/* Deep dusk ground horizon extending across ultra-wide screens */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[18svh] bg-gradient-to-t from-[#121933] via-[#1B2547]/85 to-transparent"
          />
          <div
            className="relative inline-flex justify-center"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
            }}
          >
            <SceneImage
              assetKey="skyline_city"
              className="h-[48svh] sm:h-[58svh] lg:h-[66svh] w-full sm:w-auto max-w-none object-cover object-bottom sm:object-contain drop-shadow-[0_-10px_28px_rgba(27,37,71,0.45)]"
            />
          </div>
        </motion.div>

        {/* Foreground Symmetrical Street Lamps flanking the avenue */}
        <motion.div
          style={{ opacity: shouldReduceMotion ? 1 : lampsOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-2 sm:px-8 lg:px-16"
        >
          {/* Left Street Lamp */}
          <div className="relative flex flex-col items-center">
            <motion.div
              aria-hidden="true"
              style={{ opacity: shouldReduceMotion ? 1 : lampGlowOpacity }}
              className="pointer-events-none absolute top-[15%] left-[42%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-48 sm:w-48"
            >
              <div
                className={`h-full w-full rounded-full transition-transform duration-500 ${
                  lampsBoosted ? 'scale-125' : 'scale-100'
                }`}
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,224,130,0.92) 0%, rgba(242,181,68,0.48) 44%, transparent 72%)',
                }}
              />
            </motion.div>
            <SceneImage
              assetKey="street_lamp"
              className={`relative h-[34svh] sm:h-[42svh] lg:h-[50svh] w-auto object-contain transition-[filter] duration-300 ${
                lampsBoosted
                  ? 'drop-shadow-[0_0_24px_rgba(255,214,102,0.85)]'
                  : 'drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]'
              }`}
            />
          </div>

          {/* Right Street Lamp (symmetrically mirrored inward) */}
          <div className="relative flex flex-col items-center">
            <motion.div
              aria-hidden="true"
              style={{ opacity: shouldReduceMotion ? 1 : lampGlowOpacity }}
              className="pointer-events-none absolute top-[15%] right-[42%] h-36 w-36 translate-x-1/2 -translate-y-1/2 rounded-full sm:h-48 sm:w-48"
            >
              <div
                className={`h-full w-full rounded-full transition-transform duration-500 ${
                  lampsBoosted ? 'scale-125' : 'scale-100'
                }`}
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,224,130,0.92) 0%, rgba(242,181,68,0.48) 44%, transparent 72%)',
                }}
              />
            </motion.div>
            <SceneImage
              assetKey="street_lamp"
              decorative
              className={`relative h-[34svh] sm:h-[42svh] lg:h-[50svh] w-auto -scale-x-100 object-contain transition-[filter] duration-300 ${
                lampsBoosted
                  ? 'drop-shadow-[0_0_24px_rgba(255,214,102,0.85)]'
                  : 'drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]'
              }`}
            />
          </div>
        </motion.div>

        {/* Centered Poetic Chapter Caption + Dusk Lights Toggle */}
        <motion.div
          style={{ opacity: shouldReduceMotion ? 1 : captionOpacity }}
          className="absolute inset-x-0 top-[9svh] z-35 mx-auto flex max-w-xl flex-col items-center px-6 text-center"
        >
          <div className="rounded-2xl border border-[#C9A24B]/35 bg-[#1B2547]/72 px-6 py-4 text-[#FFF4DC] shadow-xl backdrop-blur-sm">
            <p className="font-serif-display text-xl italic tracking-wide sm:text-2xl lg:text-3xl">
              From golden fields to the city of lights at dusk
            </p>
            <p dir="rtl" lang="ur" className="font-urdu mt-1 text-base text-[#F2B544] sm:text-lg">
              سرسوں کے کھیتوں سے روشنیوں کے شہر تک
            </p>
            <button
              type="button"
              onClick={() => setLampsBoosted((prev) => !prev)}
              aria-pressed={lampsBoosted}
              className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#F2B544]/50 bg-[#F2B544]/15 px-4 py-1.5 font-ui text-xs font-medium text-[#FFF4DC] transition-colors hover:bg-[#F2B544]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
            >
              {lampsBoosted ? 'Dim dusk streetlamps' : 'Brighten streetlamps'}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
