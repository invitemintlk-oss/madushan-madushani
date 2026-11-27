import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WEDDING } from '../config/wedding';
import { useLang } from '../i18n';
import { Kicker, ease, reveal } from './ui';

const BG = '/day.webp';
const MAROON = '#7A1F2B';

function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms % 86_400_000) / 3_600_000),
    minutes: Math.floor((ms % 3_600_000) / 60_000),
    seconds: Math.floor((ms % 60_000) / 1000),
    isPast: ms === 0,
  };
}

/** Ivory dial with a thin gold ring that fills as the unit counts down. */
const Dial: React.FC<{ value: number; max: number; label: string }> = ({ value, max, label }) => {
  const r = 45;
  const c = 2 * Math.PI * r;
  const progress = Math.min(1, value / max);

  return (
    <div className="relative aspect-square w-full">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="rgba(255,251,242,0.82)" stroke="rgba(168,131,63,0.28)" strokeWidth="3.5" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="url(#dial-gold)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: c * (1 - progress) }}
          transition={{ duration: 0.8, ease }}
        />
        <defs>
          <linearGradient id="dial-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D4B062" />
            <stop offset="50%" stopColor="#A8833F" />
            <stop offset="100%" stopColor="#7A5A22" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center shadow-[0_10px_24px_-10px_rgba(120,80,20,0.45)] rounded-full backdrop-blur-[2px]">
        <div className="relative h-[1.9rem] sm:h-[2.6rem] w-full overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ y: '-60%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '60%', opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="absolute inset-0 flex items-center justify-center font-bodoni text-[1.55rem] sm:text-[2.2rem] leading-none"
              style={{ color: MAROON }}
            >
              {String(value).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="mt-0.5 text-[8.5px] sm:text-[10px] uppercase tracking-[0.14em] text-[#8E6E36] font-semibold">{label}</span>
      </div>
    </div>
  );
};

export const Countdown: React.FC = () => {
  const { t, month } = useLang();
  const [left, setLeft] = useState(() => diff(WEDDING.poruwa));

  useEffect(() => {
    const timer = setInterval(() => setLeft(diff(WEDDING.poruwa)), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: t.days, value: left.days, max: 365 },
    { label: t.hours, value: left.hours, max: 24 },
    { label: t.minutes, value: left.minutes, max: 60 },
    { label: t.seconds, value: left.seconds, max: 60 },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#F2DDB0] flex justify-center">
      {/* Wide screens: blurred artwork fills the sides of the portrait panel */}
      <img src={BG} alt="" aria-hidden className="hidden sm:block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-70" />

      {/* Portrait panel locked to the artwork's ratio so the couple is never cropped */}
      <div className="relative w-full sm:w-[min(480px,100%)] aspect-[720/1279] sm:shadow-[0_0_80px_rgba(120,80,20,0.25)]">
        <motion.img
          src={BG}
          alt={`${WEDDING.groomName} and ${WEDDING.brideName}`}
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 6, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Warm glow behind the dials */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent 56%, rgba(250,236,205,0.7) 70%, rgba(250,238,212,0.8) 100%)' }}
        />

        <div className="absolute inset-x-0 bottom-[5%] px-[6%] text-center">
          <motion.div {...reveal()} style={{ textShadow: '0 0 12px rgba(255,248,230,0.95), 0 0 2px rgba(255,248,230,0.9)' }}>
            <Kicker className="!text-[#7A1F2B] text-[11px] sm:text-xs">{left.isPast ? t.countdownToday : t.countdownKicker}</Kicker>
            <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-3 mb-5">
              <span className="h-px flex-1 bg-gradient-to-l from-[#A8833F] to-transparent" />
              <span className="w-1.5 h-1.5 rotate-45 border border-[#A8833F]" />
              <span className="h-px flex-1 bg-gradient-to-r from-[#A8833F] to-transparent" />
            </div>
          </motion.div>

          {!left.isPast && (
            <motion.div {...reveal(0.15)} className="grid grid-cols-4 gap-[3.5%]">
              {units.map((u) => (
                <Dial key={u.label} {...u} />
              ))}
            </motion.div>
          )}

          <motion.p {...reveal(0.3)} className="font-serif italic text-[17px] sm:text-lg mt-4" style={{ color: MAROON }}>
            03 {month} 2027 · 9:24 AM
          </motion.p>
        </div>
      </div>
    </section>
  );
};
