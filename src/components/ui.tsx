import React from 'react';
import { motion } from 'motion/react';
import { WEDDING } from '../config/wedding';
import { LANGS, useLang } from '../i18n';

export const ease = [0.22, 1, 0.36, 1] as const;

export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 1.2, ease, delay },
});

/** Gold "M & M" monogram inside a laurel ring. Drawn in SVG so it scales crisply. */
export const Monogram: React.FC<{ className?: string; color?: string }> = ({ className = 'w-24', color = '#A8833F' }) => {
  const [a, b] = WEDDING.monogram;
  // Laurel leaves along the lower two-thirds of the ring, mirrored left/right.
  const angles = [100, 114, 128, 142, 156, 170, 184, 198, 212];
  const leaves = angles.flatMap((deg) => [deg, 180 - deg]);
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke={color} strokeWidth="0.8" />
      <circle cx="60" cy="60" r="52" fill="none" stroke={color} strokeWidth="0.4" opacity="0.6" />
      {leaves.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x = 60 + Math.cos(rad) * 44;
        const y = 60 + Math.sin(rad) * 44;
        return (
          <ellipse key={deg} cx={x} cy={y} rx="1.8" ry="4.6" fill={color} opacity={0.85} transform={`rotate(${deg + (deg >= 90 ? 25 : -25)} ${x} ${y})`} />
        );
      })}
      <text x="60" y="68" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="26" fill={color} letterSpacing="1">
        {a}
        <tspan fontFamily="'Pinyon Script', cursive" fontSize="20" dx="2" dy="-1">&amp;</tspan>
        <tspan dx="2" dy="1">{b}</tspan>
      </text>
    </svg>
  );
};

export const Divider: React.FC<{ className?: string }> = ({ className = 'w-40 my-6' }) => (
  <div className={`flex items-center justify-center gap-3 mx-auto ${className}`}>
    <span className="h-px flex-1 bg-gradient-to-l from-[#A8833F] to-transparent" />
    <span className="w-1.5 h-1.5 rotate-45 border border-[#A8833F]" />
    <span className="h-px flex-1 bg-gradient-to-r from-[#A8833F] to-transparent" />
  </div>
);

export const Kicker: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`font-engraved font-semibold uppercase tracking-[0.34em] pl-[0.34em] text-[10px] sm:text-[11px] text-[#A8833F] ${className}`}>
    {children}
  </p>
);

export const SectionTitle: React.FC<{ kicker?: React.ReactNode; title: React.ReactNode }> = ({ kicker, title }) => (
  <motion.div {...reveal()} className="text-center">
    {kicker && <Kicker>{kicker}</Kicker>}
    <h2 className="font-display italic text-[2.1rem] sm:text-5xl leading-tight text-[#2A1E12] mt-2">{title}</h2>
    <Divider />
  </motion.div>
);

export const Section: React.FC<{ id?: string; className?: string; children: React.ReactNode }> = ({ id, className = 'bg-[#FBF7EE]', children }) => (
  <section id={id} className={`relative w-full overflow-hidden px-5 py-20 sm:py-28 ${className}`}>
    <div className="relative max-w-3xl mx-auto">{children}</div>
  </section>
);

export const GoldButton: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { solid?: boolean }> = ({ solid, className = '', ...props }) => (
  <a
    {...props}
    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-engraved font-semibold text-[10px] uppercase tracking-[0.22em] transition-colors ${
      solid
        ? 'bg-[#A8833F] text-white hover:bg-[#8E6E36] shadow-[0_8px_20px_-8px_rgba(168,131,63,0.6)]'
        : 'border border-[#A8833F]/70 text-[#7A5C28] hover:bg-[#A8833F] hover:text-white'
    } ${className}`}
  />
);

export const LangSwitch: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang, setLang } = useLang();
  return (
    <div className={`inline-flex rounded-full bg-white/75 backdrop-blur-md border border-[#A8833F]/30 p-1 shadow-[0_6px_20px_rgba(60,40,15,0.12)] ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
            lang === l.code ? 'bg-[#A8833F] text-white' : 'text-[#5E431A] hover:bg-[#A8833F]/10'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};
