import { useRef, useState } from 'react';
import { MessageCircle, Minus, Plus } from 'lucide-react';

type EventChoice = 'Mehndi' | 'Baraat' | 'Walima';

interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  waNumber: string;
}

const CONTACTS: ContactPerson[] = [
  {
    name: 'M Asif Kahloon',
    role: 'Host · Father of the Groom',
    phone: '+92 345 1501094',
    waNumber: '923451501094',
  },
  {
    name: 'Sardar Muhammad Ahad',
    role: 'Groom',
    phone: '+92 348 6417277',
    waNumber: '923486417277',
  },
  {
    name: 'Sardar Arham Jutt',
    role: 'Family Contact',
    phone: '+92 327 8087321',
    waNumber: '923278087321',
  },
];

const ALL_EVENTS: Array<{ id: EventChoice; labelEn: string; labelUr: string }> = [
  { id: 'Mehndi', labelEn: 'Mehndi · Fri 25 Dec', labelUr: 'مہندی' },
  { id: 'Baraat', labelEn: 'Baraat · Sat 26 Dec', labelUr: 'بارات' },
  { id: 'Walima', labelEn: 'Walima · Sun 27 Dec', labelUr: 'ولیمہ' },
];

export function RsvpSection() {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [guestName, setGuestName] = useState('');
  const [guestsCount, setGuestsCount] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<EventChoice[]>([
    'Mehndi',
    'Baraat',
    'Walima',
  ]);
  const [validationError, setValidationError] = useState('');

  const toggleEvent = (eventId: EventChoice) => {
    setSelectedEvents((prev) =>
      prev.includes(eventId)
        ? prev.filter((item) => item !== eventId)
        : [...prev, eventId]
    );
    setValidationError('');
  };

  const trimmedName = guestName.trim();
  const eventsText =
    selectedEvents.length > 0 ? selectedEvents.join(', ') : 'the wedding celebrations';

  const messagePreview = `Assalamualaikum, I'm ${
    trimmedName || '[Your Name]'
  }, attending ${eventsText} with ${guestsCount} ${
    guestsCount === 1 ? 'guest' : 'guests'
  }. Ahad & Maira's wedding.`;

  const buildWhatsAppUrl = (waNumber: string): string => {
    const text = `Assalamualaikum, I'm ${trimmedName}, attending ${eventsText} with ${guestsCount} guests. Ahad & Maira's wedding.`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedName) {
      e.preventDefault();
      setValidationError('Please enter your name before sending your RSVP on WhatsApp.');
      nameInputRef.current?.focus();
      return;
    }
    if (selectedEvents.length === 0) {
      e.preventDefault();
      setValidationError('Please select at least one event to attend.');
      return;
    }
    setValidationError('');
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP and WhatsApp Contacts"
      className="relative w-full bg-[#FBF4E6] px-4 py-16 text-[#3B2616] sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <h2 className="font-serif-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold text-[#3B2616]">
            RSVP
          </h2>
          <p dir="rtl" lang="ur" className="font-urdu mt-1 text-xl text-[#1E4FA3]">
            تصدیقِ حاضری
          </p>
          <p className="font-ui mx-auto mt-2 max-w-xl text-sm text-[#3B2616]/80">
            Kindly let us know you will be joining us by filling your details below and sending via WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-10">
          {/* Left Column: RSVP Form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            noValidate
            className="flex flex-col justify-between rounded-2xl border border-[#C9A24B]/40 bg-[#FFFDF8] p-6 shadow-md sm:p-8"
          >
            <div>
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="font-ui block text-sm font-medium text-[#3B2616]"
                >
                  Your Name <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="rsvp-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter your full name"
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#C9A24B]/55 bg-[#FBF4E6]/60 px-4 py-2.5 text-sm text-[#3B2616] placeholder:text-[#3B2616]/45 focus:border-[#1FA5A3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FA5A3]"
                />
              </div>

              <div className="mt-6">
                <label
                  htmlFor="rsvp-guests"
                  className="font-ui block text-sm font-medium text-[#3B2616]"
                >
                  Number of Guests (1–10)
                </label>
                <div className="mt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setGuestsCount((n) => Math.max(1, n - 1))}
                    aria-label="Decrease guests"
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#C9A24B]/55 bg-[#FBF4E6] text-[#3B2616] transition-colors hover:bg-[#F2B544]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FA5A3]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <select
                    id="rsvp-guests"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="min-h-[44px] flex-1 rounded-lg border border-[#C9A24B]/55 bg-[#FBF4E6]/60 px-4 py-2.5 text-center text-sm font-medium tabular-nums text-[#3B2616] focus:border-[#1FA5A3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FA5A3]"
                  >
                    {Array.from({ length: 10 }, (_, idx) => idx + 1).map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setGuestsCount((n) => Math.min(10, n + 1))}
                    aria-label="Increase guests"
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#C9A24B]/55 bg-[#FBF4E6] text-[#3B2616] transition-colors hover:bg-[#F2B544]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FA5A3]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="font-ui text-sm font-medium text-[#3B2616]">
                  Events Attending
                </legend>
                <div className="mt-2 space-y-2">
                  {ALL_EVENTS.map((ev) => {
                    const checked = selectedEvents.includes(ev.id);
                    return (
                      <label
                        key={ev.id}
                        className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg border px-4 py-2.5 transition-colors ${
                          checked
                            ? 'border-[#1FA5A3] bg-[#1FA5A3]/10'
                            : 'border-[#C9A24B]/35 bg-[#FBF4E6]/40 hover:bg-[#FBF4E6]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleEvent(ev.id)}
                            className="h-4 w-4 accent-[#1FA5A3]"
                          />
                          <span className="font-ui text-sm font-medium text-[#3B2616]">
                            {ev.labelEn}
                          </span>
                        </span>
                        <span dir="rtl" lang="ur" className="font-urdu text-sm text-[#1E4FA3]">
                          {ev.labelUr}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {validationError && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-[#9A3412]/30 bg-[#9A3412]/10 px-4 py-2.5 text-xs font-medium text-[#9A3412]"
                >
                  {validationError}
                </p>
              )}
            </div>

            <div className="mt-6 rounded-xl border border-[#C9A24B]/30 bg-[#FBF4E6]/70 p-4">
              <p className="font-ui text-[11px] font-medium tracking-wider text-[#3B2616]/65 uppercase">
                WhatsApp Message Preview
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3B2616]/90">
                “{messagePreview}”
              </p>
            </div>
          </form>

          {/* Right Column: Three WhatsApp Contact Buttons */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#C9A24B]/40 bg-[#FFFDF8] p-6 shadow-md sm:p-8">
            <div>
              <h3 className="font-serif-display text-2xl font-semibold text-[#3B2616] sm:text-3xl">
                Confirm via WhatsApp
              </h3>
              <p dir="rtl" lang="ur" className="font-urdu mt-1 text-base text-[#1E4FA3]">
                واٹس ایپ کے ذریعے اطلاع دیں
              </p>
              <p className="mt-2 text-sm text-[#3B2616]/75">
                Choose any family contact below to send your prefilled confirmation directly on WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                {CONTACTS.map((person) => (
                  <a
                    key={person.waNumber}
                    href={buildWhatsAppUrl(person.waNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleContactClick}
                    className="group flex min-h-[60px] items-center justify-between gap-4 rounded-xl border border-[#1FA5A3]/35 bg-[#FBF4E6]/75 px-5 py-3.5 transition-all hover:border-[#1FA5A3] hover:bg-[#1FA5A3] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FA5A3]"
                  >
                    <div>
                      <p className="font-serif-display text-xl font-semibold text-[#3B2616] transition-colors group-hover:text-white">
                        {person.name}
                      </p>
                      <p className="font-ui text-xs text-[#3B2616]/70 transition-colors group-hover:text-white/85">
                        {person.role} · {person.phone}
                      </p>
                    </div>
                    <span className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#1FA5A3] px-4 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-xs transition-colors group-hover:bg-[#1B2547]">
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-[#C9A24B]/25 pt-4 text-xs text-[#3B2616]/65">
              We look forward to welcoming you and your family in Faisalabad &amp; Khurianwala.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
