import { motion, useReducedMotion } from 'motion/react';
import { SceneImage } from './SceneImage';

export function InvitationSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = shouldReduceMotion
    ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="invitation"
      aria-label="Formal Wedding Invitation"
      className="relative flex min-h-[100svh] w-full items-center justify-center bg-[#1B2547] px-4 py-12 sm:px-6 sm:py-16 lg:py-20"
    >
      {/* Subtle radial glow behind the heirloom card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(201,162,75,0.16) 0%, rgba(31,165,163,0.12) 40%, rgba(27,37,71,1) 78%)',
        }}
      />

      {/* Framed Invitation Card preserving 9:16 Kashi Kari border symmetry and full viewport fit */}
      <div className="relative mx-auto flex w-full max-w-[440px] sm:max-w-[490px] lg:max-w-[475px] aspect-[9/16] items-center justify-center overflow-hidden rounded-sm bg-[#FBF4E6] shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
        <SceneImage
          assetKey="invitation_frame"
          className="pointer-events-none absolute inset-0 h-full w-full object-fill"
        />

        {/* Inner Safe Sanctuary cleanly inset from all four floral corners and top/bottom borders */}
        <motion.div
          {...fadeUp}
          viewport={{ once: true, amount: 0.25 }}
          className="absolute inset-x-[15%] inset-y-[18%] z-10 flex flex-col items-center justify-center text-center text-[#3B2616]"
        >
          <div className="mx-auto flex w-full max-w-[290px] flex-col items-center justify-center text-center">
            <p
              dir="rtl"
              lang="ur"
              className="font-urdu text-center text-sm font-medium text-[#1E4FA3] sm:text-base"
            >
              بِسْمِ اللہِ الرَّحْمٰنِ الرَّحِیْمِ
            </p>

            <h2 className="font-serif-display mt-1 text-center text-[clamp(1.1rem,2.5vw,1.6rem)] font-semibold tracking-wide text-[#3B2616]">
              Mr &amp; Mrs Asif Kahloon
            </h2>

            <p
              dir="rtl"
              lang="ur"
              className="font-urdu mt-0.5 text-center text-sm font-medium text-[#3B2616]/90 sm:text-base"
            >
              جناب و محترمہ آصف کاہلوں
            </p>

            <p className="font-serif-display mx-auto mt-2 max-w-[26ch] text-balance text-center text-sm leading-relaxed text-[#3B2616]/90 sm:text-[15px]">
              request the pleasure of your company at the wedding celebrations of their beloved son
            </p>

            <p
              dir="rtl"
              lang="ur"
              className="font-urdu mt-1.5 text-center text-sm font-medium text-[#1E4FA3] sm:text-base"
            >
              آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی
            </p>

            {/* Ornamental Gold Divider */}
            <div className="mx-auto my-2 flex w-full max-w-[145px] items-center justify-center sm:my-3 sm:max-w-[175px]">
              <SceneImage
                assetKey="gold_divider"
                className="h-auto w-full object-contain mix-blend-multiply"
              />
            </div>

            {/* Couple Names in English & Urdu */}
            <div className="flex flex-col items-center text-center">
              <p className="font-serif-display whitespace-nowrap text-[clamp(1.15rem,2.4vw,1.65rem)] font-semibold leading-tight text-[#3B2616]">
                Sardar Muhammad Ahad
              </p>
              <p className="font-serif-display my-0.5 text-sm italic text-[#8A4D10] sm:text-base">
                weds
              </p>
              <p className="font-serif-display whitespace-nowrap text-[clamp(1.15rem,2.4vw,1.65rem)] font-semibold leading-tight text-[#3B2616]">
                Maira Mubeen
              </p>

              <div
                dir="rtl"
                lang="ur"
                className="font-urdu mt-2 flex flex-wrap items-center justify-center gap-x-2.5 text-sm font-medium text-[#3B2616] sm:text-base"
              >
                <span>سردار محمد احد</span>
                <span aria-hidden="true" className="text-[#C9A24B]">
                  ·
                </span>
                <span>مائرہ مبین</span>
              </div>
            </div>

            <p className="font-ui mt-2 text-center text-[10px] font-medium tracking-[0.09em] text-[#3B2616]/80 uppercase">
              25 · 26 · 27 December 2026
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
