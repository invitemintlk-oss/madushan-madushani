import React from 'react';
import { motion } from 'motion/react';
import { CalendarPlus, MapPin, Sparkles } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { downloadIcs, googleCalendarUrl } from '../lib/calendar';
import { useLang } from '../i18n';
import { GoldButton, Section, SectionTitle, reveal } from './ui';

const closeMenu = (e: React.MouseEvent<HTMLElement>) => e.currentTarget.closest('details')?.removeAttribute('open');

export const DayPlan: React.FC = () => {
  const { t, month, monthShort } = useLang();

  return (
    <Section className="bg-[#FBF7EE]">
      <SectionTitle kicker={`03 ${month} 2027`} title={t.dayKicker} />

      <motion.article
        {...reveal(0.1)}
        className="relative mt-4 rounded-[28px] bg-[#FFFDF8] border border-[#A8833F]/40 shadow-[0_30px_60px_-25px_rgba(60,40,15,0.3)] overflow-hidden"
      >
        <div className="flex">
          {/* Date tab */}
          <div className="hidden sm:flex flex-col items-center justify-center w-28 shrink-0 bg-[#A8833F] text-white">
            <span className="font-bodoni text-5xl leading-none">03</span>
            <span className="font-engraved font-semibold uppercase tracking-[0.2em] text-[11px] mt-2">{monthShort}</span>
          </div>

          <div className="flex-1 p-6 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="sm:hidden flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-[#A8833F] text-white shrink-0">
                <span className="font-bodoni text-2xl leading-none">03</span>
                <span className="text-[9px] uppercase tracking-[0.15em] mt-0.5">{monthShort}</span>
              </span>
              <div>
                <p className="font-engraved font-semibold text-[11px] tracking-[0.3em] text-[#A8833F]">01</p>
                <h3 className="font-display italic text-2xl sm:text-3xl text-[#2A1E12] leading-tight">{t.eventTitle}</h3>
              </div>
            </div>

            <p className="mt-4 text-[15px] text-[#4A3824]">
              03 {month} 2027 · <span className="font-semibold">9:00 AM – 4:30 PM</span>{' '}
              <span className="text-[#8E6E36]">({t.slTime})</span>
            </p>

            {/* Auspicious time */}
            <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#F6EEDD] border border-[#A8833F]/30 px-5 py-4">
              <Sparkles className="w-5 h-5 text-[#A8833F] shrink-0" strokeWidth={1.6} />
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6E36] font-semibold">{t.auspicious}</p>
                <p className="font-serif italic text-lg text-[#2A1E12]">{t.poruwaAscent}</p>
              </div>
              <p className="font-bodoni text-3xl sm:text-4xl text-[#2A1E12] leading-none">
                9:24<span className="text-sm font-sans ml-1 text-[#8E6E36]">AM</span>
              </p>
            </div>

            <div className="mt-6 flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-1 text-[#A8833F] shrink-0" strokeWidth={1.75} />
              <div>
                <p className="font-semibold text-[#2A1E12]">
                  {WEDDING.venue.name} · {WEDDING.venue.hall}
                </p>
                <p className="text-sm text-[#6B5640]">{WEDDING.venue.town}, Sri Lanka</p>
              </div>
            </div>

            <p className="mt-4 font-serif italic text-[17px] text-[#4A3824] leading-relaxed">{t.eventNote}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <GoldButton solid href={WEDDING.venue.mapUrl} target="_blank" rel="noopener noreferrer">
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                {t.findVenue}
              </GoldButton>
              <details className="group relative w-full sm:w-auto">
                <summary className="list-none cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#A8833F]/70 text-[#7A5C28] font-engraved font-semibold text-[10px] uppercase tracking-[0.22em] hover:bg-[#A8833F]/10 [&::-webkit-details-marker]:hidden">
                  <CalendarPlus className="w-3.5 h-3.5" strokeWidth={1.75} />
                  {t.addCalendar}
                </summary>
                <div className="mt-2 w-56 max-w-full rounded-2xl bg-white border border-[#A8833F]/30 shadow-lg p-1.5">
                  <a
                    href={googleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="block px-4 py-2.5 rounded-xl text-sm text-[#2A1E12] hover:bg-[#F6EEDD]"
                  >
                    {t.googleCal}
                  </a>
                  <button type="button" onClick={(e) => {
                      downloadIcs();
                      closeMenu(e);
                    }} className="w-full text-left px-4 py-2.5 rounded-xl text-sm text-[#2A1E12] hover:bg-[#F6EEDD]">
                    {t.appleCal}
                  </button>
                </div>
              </details>
            </div>
          </div>
        </div>
      </motion.article>
    </Section>
  );
};
