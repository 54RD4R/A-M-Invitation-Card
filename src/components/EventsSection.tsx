import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CalendarPlus, MapPin } from 'lucide-react';
import { AUDIO_ASSETS } from '../assets';
import { playEffectAudio } from '../utils/audio';
import { downloadIcsEvent } from '../utils/calendar';
import { MarigoldBurst } from './MarigoldBurst';
import { SceneImage } from './SceneImage';

const SHAHDIN_MAP = 'https://maps.app.goo.gl/obxrBSyTnvvhsNuK7?g_st=ac';
const BARAAT_MAP = 'https://maps.app.goo.gl/7S42H5ZS18GH3pYt8?g_st=ac';

export function EventsSection() {
  const shouldReduceMotion = useReducedMotion();

  const [dholkiPulse, setDholkiPulse] = useState(0);
  const [mehndiPetalKey, setMehndiPetalKey] = useState(0);

  const [cartRollKey, setCartRollKey] = useState(0);
  const [baraatPetalKey, setBaraatPetalKey] = useState(0);

  const [shimmerKey, setShimmerKey] = useState(0);

  const handleDholkiTap = () => {
    setDholkiPulse((k) => k + 1);
    setMehndiPetalKey((k) => k + 1);
    void playEffectAudio(AUDIO_ASSETS.dholak);
  };

  const handleCartTap = () => {
    setCartRollKey((k) => k + 1);
    setBaraatPetalKey((k) => k + 1);
    void playEffectAudio(AUDIO_ASSETS.bells);
  };

  const handleWalimaTap = () => {
    setShimmerKey((k) => k + 1);
  };

  return (
    <section
      id="events"
      aria-label="Wedding Celebrations and Schedule"
      className="relative w-full bg-[#FBF4E6] px-4 py-16 text-[#3B2616] sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-ui text-xs font-medium tracking-[0.22em] text-[#1FA5A3] uppercase">
            Wedding Celebrations
          </p>
          <h2 className="font-serif-display mt-2 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold text-balance text-[#3B2616]">
            Three Days of Joy &amp; Tradition
          </h2>
          <p dir="rtl" lang="ur" className="font-urdu mt-1 text-lg text-[#1E4FA3] sm:text-xl">
            تقریباتِ شادی
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:mt-14 lg:grid-cols-3">
          {/* 1. MEHNDI · QAWWALI NIGHT */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C9A24B]/35 bg-[#1B2547] text-[#FFF4DC] shadow-xl">
            <SceneImage
              assetKey="mehndi_bg"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141A33]/95 via-[#1B2547]/78 to-[#1B2547]/65"
            />

            <MarigoldBurst burstKey={mehndiPetalKey} count={10} mode="fall" className="z-30" />

            <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="font-ui text-xs font-medium tracking-[0.14em] text-[#F2B544] uppercase">
                  Friday · 25 Dec 2026
                </p>
                <h3 className="font-serif-display mt-1.5 text-3xl font-semibold text-[#FFF4DC]">
                  Mehndi · Qawwali Night
                </h3>
                <p dir="rtl" lang="ur" className="font-urdu mt-1 text-lg text-[#F2B544]">
                  مہندی · شبِ قوالی
                </p>

                <ol className="mt-6 space-y-4 border-s border-[#F2B544]/40 ps-4">
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -start-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#F2B544]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-ui text-sm font-semibold text-[#FFF4DC]">
                        Rasm-e-Hina
                      </span>
                      <span className="font-ui text-xs font-medium tabular-nums text-[#F2B544]">
                        7:00 pm
                      </span>
                    </div>
                    <p dir="rtl" lang="ur" className="font-urdu text-sm text-[#FFF4DC]/85">
                      رسمِ حنا
                    </p>
                  </li>
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -start-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#F2B544]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-ui text-sm font-semibold text-[#FFF4DC]">
                        Dinner served
                      </span>
                      <span className="font-ui text-xs font-medium tabular-nums text-[#F2B544]">
                        8:00 pm
                      </span>
                    </div>
                    <p dir="rtl" lang="ur" className="font-urdu text-sm text-[#FFF4DC]/85">
                      کھانا
                    </p>
                  </li>
                </ol>

                <p className="mt-6 text-sm leading-relaxed text-[#FFF4DC]/90">
                  Shahdin Event Complex, Sumundri Road, Faisalabad
                </p>
              </div>

              {/* Interactive Stage (uniform height for 3-column symmetry) */}
              <div className="mt-6 flex min-h-[96px] items-center justify-between gap-3 rounded-xl border border-[#F2B544]/25 bg-[#121933]/55 px-4 py-3 backdrop-blur-xs">
                <div className="flex items-end gap-2" aria-label="Three traditional oil lamps">
                  {[0, 1, 2].map((index) => (
                    <motion.div
                      key={index}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.35, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.55,
                        delay: shouldReduceMotion ? 0 : index * 0.25,
                      }}
                      className="relative flex flex-col items-center"
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -top-2 h-6 w-6 rounded-full bg-[#F2B544]/70 blur-sm ${
                          shouldReduceMotion ? '' : 'animate-flame'
                        }`}
                      />
                      <SceneImage
                        assetKey="diya"
                        decorative
                        className="relative h-9 w-auto object-contain drop-shadow-[0_0_10px_rgba(242,181,68,0.75)] sm:h-10"
                      />
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  type="button"
                  key={dholkiPulse}
                  onClick={handleDholkiTap}
                  initial={false}
                  animate={
                    dholkiPulse > 0 && !shouldReduceMotion
                      ? { scale: [1, 1.14, 0.94, 1.06, 1] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.45 }}
                  aria-label="Tap dholki to drop marigold petals"
                  className="group flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center rounded-lg px-2 py-1 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
                >
                  <SceneImage
                    assetKey="dholki"
                    decorative
                    className="h-12 w-auto object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] sm:h-14"
                  />
                  <span className="mt-1 text-[11px] font-medium text-[#F2B544] group-hover:underline">
                    Tap dholki
                  </span>
                </motion.button>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3 border-t border-[#FFF4DC]/15 px-6 py-4 sm:px-7">
              <a
                href={SHAHDIN_MAP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#FFF4DC]/30 bg-[#FFF4DC]/10 px-4 py-2.5 text-xs font-medium whitespace-nowrap text-[#FFF4DC] transition-colors hover:bg-[#FFF4DC]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#F2B544]" />
                <span>Open in Maps</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  downloadIcsEvent({
                    uid: 'ahad-maira-mehndi-2026',
                    title: 'Mehndi · Qawwali Night — Ahad & Maira',
                    description:
                      'Rasm-e-Hina 7:00 pm, Dinner served 8:00 pm. Wedding celebrations of Sardar Muhammad Ahad & Maira Mubeen.',
                    location: 'Shahdin Event Complex, Sumundri Road, Faisalabad',
                    startUtc: '20261225T140000Z',
                    durationHours: 3,
                  })
                }
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E8A317] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-[#3B2616] transition-colors hover:bg-[#F2B544] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF4DC]"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" />
                <span>Add to Calendar</span>
              </button>
            </div>
          </article>

          {/* 2. BARAAT */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C9A24B]/35 bg-[#3B2616] text-[#FFF4DC] shadow-xl">
            <SceneImage
              assetKey="baraat_bg"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#29180B]/95 via-[#3B2616]/76 to-[#3B2616]/60"
            />

            <MarigoldBurst burstKey={baraatPetalKey} count={12} mode="burst" className="z-30" />

            <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="font-ui text-xs font-medium tracking-[0.14em] text-[#F2B544] uppercase">
                  Saturday · 26 Dec 2026
                </p>
                <h3 className="font-serif-display mt-1.5 text-3xl font-semibold text-[#FFF4DC]">
                  Baraat
                </h3>
                <p dir="rtl" lang="ur" className="font-urdu mt-1 text-lg text-[#F2B544]">
                  بارات
                </p>

                <ol className="mt-6 space-y-4 border-s border-[#F2B544]/40 ps-4">
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -start-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#F2B544]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-ui text-sm font-semibold text-[#FFF4DC]">
                        Sehra Bandi (at home)
                      </span>
                      <span className="font-ui text-xs font-medium tabular-nums text-[#F2B544]">
                        11:00 am
                      </span>
                    </div>
                    <p dir="rtl" lang="ur" className="font-urdu text-sm text-[#FFF4DC]/85">
                      سہرا بندی
                    </p>
                  </li>
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -start-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#F2B544]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-ui text-sm font-semibold text-[#FFF4DC]">
                        Departure
                      </span>
                      <span className="font-ui text-xs font-medium tabular-nums text-[#F2B544]">
                        12:00 pm
                      </span>
                    </div>
                    <p dir="rtl" lang="ur" className="font-urdu text-sm text-[#FFF4DC]/85">
                      روانگی
                    </p>
                  </li>
                </ol>

                <p className="mt-6 text-sm leading-relaxed text-[#FFF4DC]/90">
                  Gujjar Singh, Khurianwala
                </p>
              </div>

              {/* Interactive Stage (uniform height for 3-column symmetry) */}
              <div className="mt-6 flex min-h-[96px] items-center overflow-hidden rounded-xl border border-[#F2B544]/25 bg-[#26160B]/60 px-4 py-3 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={handleCartTap}
                  aria-label="Tap bullock cart to roll it across with petals"
                  className="group flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
                >
                  <span className="text-left text-xs font-medium text-[#F2B544] group-hover:underline">
                    Tap cart to celebrate
                  </span>
                  <motion.div
                    key={cartRollKey}
                    initial={false}
                    animate={
                      cartRollKey > 0 && !shouldReduceMotion
                        ? {
                            x: [0, -240, 200, 0],
                            opacity: [1, 1, 0, 1],
                          }
                        : { x: 0, opacity: 1 }
                    }
                    transition={{
                      duration: 1.5,
                      times: [0, 0.45, 0.55, 1],
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="shrink-0"
                  >
                    <SceneImage
                      assetKey="bullock_cart"
                      decorative
                      className="h-14 w-auto object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] sm:h-16"
                    />
                  </motion.div>
                </button>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3 border-t border-[#FFF4DC]/15 px-6 py-4 sm:px-7">
              <a
                href={BARAAT_MAP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#FFF4DC]/30 bg-[#FFF4DC]/10 px-4 py-2.5 text-xs font-medium whitespace-nowrap text-[#FFF4DC] transition-colors hover:bg-[#FFF4DC]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#F2B544]" />
                <span>Open in Maps</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  downloadIcsEvent({
                    uid: 'ahad-maira-baraat-2026',
                    title: 'Baraat — Ahad & Maira',
                    description:
                      'Sehra Bandi 11:00 am at home, Departure 12:00 pm. Wedding celebrations of Sardar Muhammad Ahad & Maira Mubeen.',
                    location: 'Gujjar Singh, Khurianwala',
                    startUtc: '20261226T060000Z',
                    durationHours: 3,
                  })
                }
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E8A317] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-[#3B2616] transition-colors hover:bg-[#F2B544] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF4DC]"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" />
                <span>Add to Calendar</span>
              </button>
            </div>
          </article>

          {/* 3. WALIMA RECEPTION */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C9A24B]/35 bg-[#1B2547] text-[#FFF4DC] shadow-xl">
            <SceneImage
              assetKey="walima_scene"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#121F24]/95 via-[#183336]/75 to-[#183336]/55"
            />

            {shimmerKey > 0 && !shouldReduceMotion && (
              <motion.div
                key={shimmerKey}
                aria-hidden="true"
                initial={{ x: '-120%', opacity: 0.9 }}
                animate={{ x: '130%', opacity: [0.3, 0.95, 0.2] }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-y-0 z-20 w-2/3 -skew-x-12"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(242,181,68,0.42) 45%, rgba(255,244,220,0.7) 52%, rgba(201,162,75,0.4) 60%, transparent 100%)',
                }}
              />
            )}

            <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="font-ui text-xs font-medium tracking-[0.14em] text-[#F2B544] uppercase">
                  Sunday · 27 Dec 2026
                </p>
                <h3 className="font-serif-display mt-1.5 text-3xl font-semibold text-[#FFF4DC]">
                  Walima Reception
                </h3>
                <p dir="rtl" lang="ur" className="font-urdu mt-1 text-lg text-[#F2B544]">
                  ولیمہ
                </p>

                <ol className="mt-6 space-y-4 border-s border-[#F2B544]/40 ps-4">
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -start-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#F2B544]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-ui text-sm font-semibold text-[#FFF4DC]">
                        Walima Reception
                      </span>
                      <span className="font-ui text-xs font-medium tabular-nums text-[#F2B544]">
                        1:00 pm
                      </span>
                    </div>
                    <p dir="rtl" lang="ur" className="font-urdu text-sm text-[#FFF4DC]/85">
                      دعوتِ ولیمہ
                    </p>
                  </li>
                </ol>

                <p className="mt-6 text-sm leading-relaxed text-[#FFF4DC]/90">
                  Shahdin Event Complex, Sumundri Road, Faisalabad
                </p>
              </div>

              {/* Interactive Stage (uniform height for 3-column symmetry) */}
              <div className="mt-6 flex min-h-[96px] items-center rounded-xl border border-[#F2B544]/25 bg-[#122629]/60 px-4 py-3 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={handleWalimaTap}
                  aria-label="Tap to sweep a warm gold shimmer across the Walima scene"
                  className="group flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
                >
                  <div>
                    <span className="block text-xs font-medium text-[#F2B544] group-hover:underline">
                      Tap scene for gold shimmer
                    </span>
                    <span dir="rtl" lang="ur" className="font-urdu block text-xs text-[#FFF4DC]/80">
                      سنہری چمک کے لیے ٹیپ کریں
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-10 w-10 shrink-0 rounded-full border border-[#F2B544]/60 bg-gradient-to-br from-[#F2B544]/40 to-[#1FA5A3]/40 shadow-inner transition-transform duration-300 group-hover:scale-110"
                  />
                </button>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3 border-t border-[#FFF4DC]/15 px-6 py-4 sm:px-7">
              <a
                href={SHAHDIN_MAP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#FFF4DC]/30 bg-[#FFF4DC]/10 px-4 py-2.5 text-xs font-medium whitespace-nowrap text-[#FFF4DC] transition-colors hover:bg-[#FFF4DC]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#F2B544]" />
                <span>Open in Maps</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  downloadIcsEvent({
                    uid: 'ahad-maira-walima-2026',
                    title: 'Walima Reception — Ahad & Maira',
                    description:
                      'Walima Reception 1:00 pm. Hosted by Mr & Mrs Asif Kahloon for Sardar Muhammad Ahad & Maira Mubeen.',
                    location: 'Shahdin Event Complex, Sumundri Road, Faisalabad',
                    startUtc: '20261227T080000Z',
                    durationHours: 3,
                  })
                }
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E8A317] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-[#3B2616] transition-colors hover:bg-[#F2B544] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF4DC]"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" />
                <span>Add to Calendar</span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
