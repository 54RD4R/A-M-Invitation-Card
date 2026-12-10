import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SceneImage } from './SceneImage';

const TARGET_MS = new Date('2026-12-25T19:00:00+05:00').getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

function getTimeRemaining(): TimeRemaining {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, started: false };
}

interface FlipUnitProps {
  value: number;
  labelEn: string;
  labelUr: string;
  reducedMotion: boolean | null;
}

function FlipUnit({ value, labelEn, labelUr, reducedMotion }: FlipUnitProps) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative flex h-24 w-20 items-center justify-center overflow-hidden rounded-xl border border-[#C9A24B]/55 bg-[#2A190C]/85 shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-xs sm:h-28 sm:w-24 md:h-32 md:w-28"
        style={{ perspective: '600px' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-[1px] bg-[#1A0E06]/80 shadow-[0_1px_0_rgba(242,181,68,0.18)]"
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={
              reducedMotion
                ? { opacity: 0.7 }
                : { rotateX: -75, y: -8, opacity: 0 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { rotateX: 0, y: 0, opacity: 1 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { rotateX: 75, y: 8, opacity: 0 }
            }
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-display relative z-10 text-4xl font-semibold tabular-nums text-[#FFF4DC] sm:text-5xl md:text-6xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-ui mt-3 text-xs font-medium tracking-[0.18em] text-[#FFF4DC]/90 uppercase">
        {labelEn}
      </span>
      <span dir="rtl" lang="ur" className="font-urdu text-sm text-[#F2B544]">
        {labelUr}
      </span>
    </div>
  );
}

export function CountdownSection() {
  const shouldReduceMotion = useReducedMotion();
  const [time, setTime] = useState<TimeRemaining>(() => getTimeRemaining());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="countdown"
      aria-label="Countdown to Wedding Celebrations"
      className="relative flex min-h-[78svh] w-full items-center justify-center overflow-hidden bg-[#3B2616] px-4 py-16 text-[#FFF4DC] sm:px-6 sm:py-24"
    >
      <SceneImage
        assetKey="field_silhouette"
        lazy
        className="absolute inset-0 h-full w-full object-cover object-bottom"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#2A170B]/75 via-[#3B2616]/60 to-[#241309]/88"
      />

      <div className="relative z-10 mx-auto flex max-w-[1000px] flex-col items-center text-center">
        <p className="font-ui text-xs font-medium tracking-[0.22em] text-[#F2B544] uppercase">
          Counting Down Together
        </p>
        <h2 className="font-serif-display mt-2 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold text-balance text-[#FFF4DC]">
          Until the Festivities Begin
        </h2>
        <p dir="rtl" lang="ur" className="font-urdu mt-1 text-lg text-[#FFF4DC]/90 sm:text-xl">
          خوشیوں کے لمحات کی آمد تک
        </p>

        {time.started ? (
          <div className="mt-10 rounded-2xl border border-[#C9A24B]/60 bg-[#2A190C]/80 px-8 py-6 shadow-xl backdrop-blur-xs">
            <p className="font-serif-display text-2xl font-semibold text-[#F2B544] sm:text-4xl">
              The celebrations have begun
            </p>
            <p dir="rtl" lang="ur" className="font-urdu mt-2 text-lg text-[#FFF4DC]">
              جشن کا آغاز ہو چکا ہے
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 md:gap-8">
            <FlipUnit
              value={time.days}
              labelEn="Days"
              labelUr="دن"
              reducedMotion={shouldReduceMotion}
            />
            <FlipUnit
              value={time.hours}
              labelEn="Hours"
              labelUr="گھنٹے"
              reducedMotion={shouldReduceMotion}
            />
            <FlipUnit
              value={time.minutes}
              labelEn="Minutes"
              labelUr="منٹ"
              reducedMotion={shouldReduceMotion}
            />
            <FlipUnit
              value={time.seconds}
              labelEn="Seconds"
              labelUr="سیکنڈ"
              reducedMotion={shouldReduceMotion}
            />
          </div>
        )}
      </div>
    </section>
  );
}
