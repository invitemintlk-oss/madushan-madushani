import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { WEDDING } from '../config/wedding';
import { getGuestNameFromPath, getSeatsFromUrl, getSenderFromUrl } from '../lib/invite';
import { useLang } from '../i18n';
import { Monogram } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;

const inView = { once: true, amount: 0.4 } as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: inView,
  transition: { duration: 1.4, ease, delay: delay * 0.5 },
});

// Hot-stamped gold foil
const foil: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(110deg, #4E3712 0%, #74561F 25%, #A07C3A 45%, #6A4D1B 65%, #957234 82%, #4E3712 100%)',
  backgroundSize: '250% 100%',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

// Letterpress: ink pressed into cotton paper
const letterpress: React.CSSProperties = {
  textShadow: '0 1px 0 rgba(255,255,255,0.6), 0 -0.5px 0 rgba(60,40,20,0.08)',
};

const INK = 'text-[#140D08]';
const SEPIA = 'text-[#33241A]';
const GOLD = 'text-[#5E431A]';

const Hairline: React.FC<{ delay: number; side: 'left' | 'right'; className?: string }> = ({
  delay,
  side,
  className = '',
}) => (
  <motion.span
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={inView}
    transition={{ duration: 1.6, ease, delay }}
    className={`h-px flex-1 ${side === 'left' ? 'origin-right bg-gradient-to-l' : 'origin-left bg-gradient-to-r'} from-[#74561F] to-transparent ${className}`}
  />
);

// A few slow-rising specks of gold leaf
const specks = [
  { left: '18%', size: 3, dur: 14, delay: 0 },
  { left: '32%', size: 2, dur: 18, delay: 4 },
  { left: '50%', size: 2.5, dur: 16, delay: 8 },
  { left: '66%', size: 2, dur: 20, delay: 2 },
  { left: '80%', size: 3, dur: 15, delay: 6 },
  { left: '42%', size: 1.5, dur: 22, delay: 11 },
  { left: '74%', size: 1.5, dur: 19, delay: 13 },
];

export const Hero: React.FC = () => {
  const { t, month, weekday } = useLang();
  const guestName = getGuestNameFromPath();
  const seats = getSeatsFromUrl();
  const sender = getSenderFromUrl();
  const containerRef = useRef<HTMLDivElement>(null);
  // Parallax relative to this card, since the cover film now sits above it.
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden flex items-center justify-center bg-[#FBF7EE] sm:bg-[#FBF7EE]"
    >
      {/* Desktop backdrop: soft ivory vignette */}
      <div
        className="absolute inset-0 hidden sm:block"
        style={{ background: 'radial-gradient(ellipse at 50% 40%, #FFFFFF 0%, #FBF7EE 55%, #F1E8D6 100%)' }}
      />
      <div className="absolute inset-0 hidden sm:block opacity-[0.07] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/linen.png')]" />

      {/* The invitation card: full-bleed on phones, floating card on larger screens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease }}
        style={{ y, scale }}
        className="relative h-full w-full sm:h-[92vh] sm:w-auto sm:aspect-[931/1690] sm:shadow-[0_40px_80px_-20px_rgba(120,90,40,0.2),0_0_0_1px_rgba(198,170,118,0.25)]"
      >
        {/* Stretched to fit on phones so the whole gilded frame stays visible */}
        <img
          src="/Ivory Rococo Floral Certificate Border.png"
          alt=""
          className="absolute inset-0 w-full h-full object-fill"
        />

        {/* Warm glow behind the text block */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 55% 40% at 50% 48%, rgba(255,251,242,0.7), transparent 72%)' }}
        />

        {/* Slow light sweep across the paper */}
        <motion.div
          className="absolute inset-0 pointer-events-none mix-blend-soft-light"
          style={{
            background: 'linear-gradient(115deg, transparent 35%, rgba(255,248,230,0.6) 50%, transparent 65%)',
            backgroundSize: '300% 100%',
          }}
          animate={{ backgroundPosition: ['120% 0%', '-120% 0%'] }}
          transition={{ duration: 9, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
        />

        {/* Gold leaf specks */}
        <div className="absolute inset-[8%] pointer-events-none overflow-hidden">
          {specks.map((s, i) => (
            <motion.span
              key={i}
              className="absolute bottom-0 rounded-full bg-[#C6A766]"
              style={{ left: s.left, width: s.size, height: s.size, boxShadow: '0 0 6px rgba(214,184,120,0.8)' }}
              animate={{ y: ['0%', '-1200%'], opacity: [0, 0.9, 0], x: [0, 8, -6, 0] }}
              transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>

        {/* Printed content, held inside the frame's inner panel */}
        <motion.div
          style={{ opacity }}
          className="absolute inset-x-[13%] top-[9%] bottom-[14%] flex flex-col items-center justify-center text-center"
        >
          <motion.div {...fadeUp(0.4)}>
            <Monogram className="w-[min(22vw,11svh)] max-w-[6.5rem] sm:w-24" color="#8E6E36" />
          </motion.div>

          {guestName && (
            <motion.p {...fadeUp(0.8)} style={letterpress} className={`font-display text-[17px] sm:text-[20px] leading-snug ${SEPIA} mt-[2vh] sm:mt-5`}>
              <span className="italic">{t.dear}</span> <span className={`font-semibold ${INK}`}>{guestName}</span>
              {t.dearComma}
            </motion.p>
          )}

          <motion.p
            {...fadeUp(1)}
            style={letterpress}
            className={`font-engraved font-semibold uppercase tracking-[0.26em] text-[9.5px] sm:text-[11px] ${GOLD} ${guestName ? 'mt-[1.2vh]' : 'mt-[2.2vh] sm:mt-5'}`}
          >
            {t.together}
          </motion.p>

          {/* Names */}
          <div className="mt-[1.4vh] sm:mt-3 flex flex-col items-center w-full">
            <motion.h1
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={inView}
              transition={{ duration: 2, ease, delay: 0.6 }}
              style={letterpress}
              className={`font-script ${INK} text-[min(14vw,7svh)] sm:text-[4rem] leading-[1.15] -mb-[1vh]`}
            >
              {WEDDING.groomName}
            </motion.h1>

            <div className="flex items-center justify-center gap-3 w-[62%] my-[0.4vh]">
              <Hairline delay={0.9} side="left" />
              <motion.span
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1, backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                viewport={inView}
                transition={{
                  opacity: { duration: 1.4, delay: 0.9 },
                  scale: { duration: 1.4, ease, delay: 0.9 },
                  backgroundPosition: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 },
                }}
                style={foil}
                className="font-script text-3xl leading-none px-1"
              >
                &amp;
              </motion.span>
              <Hairline delay={0.9} side="right" />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={inView}
              transition={{ duration: 2, ease, delay: 0.8 }}
              style={letterpress}
              className={`font-script ${INK} text-[min(14vw,7svh)] sm:text-[4rem] leading-[1.15]`}
            >
              {WEDDING.brideName}
            </motion.h1>
          </div>

          <motion.p
            {...fadeUp(2)}
            style={letterpress}
            className={`font-serif italic font-medium text-[15px] sm:text-[17px] leading-snug ${SEPIA} mt-[1.2vh] sm:mt-3 max-w-[17rem]`}
          >
            {t.inviteLine}
          </motion.p>


          {/* Date plate */}
          <motion.div
            {...fadeUp(2.2)}
            style={letterpress}
            className="mt-[2vh] sm:mt-4 grid grid-cols-[1fr_auto_1fr] items-center w-full max-w-[17rem]"
          >
            <span className={`font-engraved font-semibold uppercase tracking-[0.14em] text-[10px] sm:text-[11px] ${SEPIA} border-y border-[#8E6E36]/70 py-1.5`}>
              {weekday}
            </span>
            <span className={`font-bodoni ${INK} text-[min(2.6rem,6svh)] sm:text-5xl leading-none px-4`}>03</span>
            <span className={`font-engraved font-semibold uppercase tracking-[0.14em] text-[10px] sm:text-[11px] ${SEPIA} border-y border-[#8E6E36]/70 py-1.5`}>
              {month}
            </span>
          </motion.div>
          <motion.p
            {...fadeUp(2.3)}
            style={foil}
            className="font-engraved font-semibold tracking-[0.55em] pl-[0.55em] text-[12px] sm:text-[13px] mt-[1vh]"
          >
            2027
          </motion.p>

          <motion.div
            {...fadeUp(2.8)}
            style={letterpress}
            className={`font-engraved uppercase tracking-[0.16em] ${INK} mt-[1.6vh] sm:mt-4 flex flex-col items-center gap-[0.3vh]`}
          >
            {t.venueAt && <span className={`font-serif italic normal-case tracking-normal text-[13px] sm:text-[15px] ${SEPIA}`}>{t.venueAt}</span>}
            <span className="font-extrabold text-[13px] sm:text-[15px] tracking-[0.2em] text-[#140D08]">
              {WEDDING.venue.name}
            </span>
            <span className={`font-semibold text-[9.5px] sm:text-[11px] ${SEPIA}`}>{WEDDING.venue.town}</span>
          </motion.div>

          {seats && (
            <motion.p
              {...fadeUp(3)}
              className={`mt-[1.6vh] px-3 py-1 rounded-full border border-[#8E6E36]/60 bg-[#FFFBF2]/70 font-engraved font-bold uppercase tracking-[0.14em] text-[9px] sm:text-[10px] ${INK}`}
            >
              {t.seatsReserved(seats)}
            </motion.p>
          )}

          {sender && (
            <motion.p {...fadeUp(3)} style={letterpress} className={`mt-[1.4vh] font-serif italic text-[13px] sm:text-[15px] ${SEPIA}`}>
              {t.invitedBy} <span className={`not-italic font-semibold ${INK}`}>{sender}</span>
            </motion.p>
          )}
        </motion.div>

        {/* Scroll cue inside the lower medallion */}
        <motion.div style={{ opacity }} className="absolute bottom-[9.5%] inset-x-0 flex justify-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6, duration: 1 }}>
            <motion.div
              className="w-px h-5 sm:h-6 bg-gradient-to-b from-[#8A6A33] to-transparent"
              animate={{ scaleY: [0.3, 1, 0.3] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top' }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};
