import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AUDIO_ASSETS } from '../assets';
import { getSafeAudio } from '../utils/audio';

const SECTIONS = [
  { id: 'cover', label: 'Cover' },
  { id: 'journey', label: 'Journey' },
  { id: 'arch', label: 'Archway' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'events', label: 'Events' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'rsvp', label: 'RSVP' },
  { id: 'closing', label: 'Closing' },
] as const;

export function GlobalNav() {
  const [activeId, setActiveId] = useState<string>('cover');
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleMusic = async () => {
    const nextState = !musicOn;
    setMusicOn(nextState);

    if (!audioRef.current) {
      audioRef.current = await getSafeAudio(AUDIO_ASSETS.music, true);
    }
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (nextState) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch {
      // Stay silent if missing or playback blocked
    }
  };

  return (
    <>
      <div className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-50">
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-pressed={musicOn}
          aria-label={musicOn ? 'Mute background music' : 'Unmute background music'}
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C9A24B]/60 bg-[#1B2547]/80 px-3 text-[#FFF4DC] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#1B2547] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
        >
          {musicOn ? (
            <Volume2 className="h-4 w-4 text-[#F2B544]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#FFF4DC]/80" />
          )}
          <span className="hidden font-ui text-xs font-medium sm:inline">
            {musicOn ? 'Sound on' : 'Sound off'}
          </span>
        </button>
      </div>

      <nav
        aria-label="Invitation sections"
        className="fixed top-1/2 right-4 z-50 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-2.5 rounded-full py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
            >
              <span className="pointer-events-none rounded-md bg-[#1B2547]/85 px-2 py-0.5 font-ui text-[11px] font-medium text-[#FFF4DC] opacity-0 shadow-sm backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {sec.label}
              </span>
              <span
                className={`block rounded-full border transition-all duration-200 ${
                  isActive
                    ? 'h-3 w-3 border-[#F2B544] bg-[#F2B544] shadow-[0_0_8px_rgba(242,181,68,0.85)]'
                    : 'h-2.5 w-2.5 border-[#FFF4DC]/70 bg-[#1B2547]/65 group-hover:border-[#F2B544] group-hover:scale-110'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
