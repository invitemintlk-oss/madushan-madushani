import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { WEDDING } from '../config/wedding';
import { useLang } from '../i18n';
import { ease } from './ui';

const VIDEO = '/cover.mp4';
const POSTER = '/cover-poster.jpg';

/** Full-screen looping cover film with the names set over the open floor at the bottom. */
export const CoverVideo: React.FC = () => {
  const { month } = useLang();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 120]);
  const fade = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#F3E6D3]">
      {/* Wide screens: blurred poster fills the sides of the portrait film */}
      <img src={POSTER} alt="" aria-hidden className="hidden sm:block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-60" />

      <motion.div style={{ y }} className="absolute inset-0 flex justify-center">
        <video
          src={VIDEO}
          poster={POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={`${WEDDING.groomName} and ${WEDDING.brideName}`}
          className="h-full w-full object-cover sm:w-auto sm:aspect-[9/16]"
        />
      </motion.div>

      {/* Soft wash at the bottom so the wording reads cleanly */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(251,244,232,0.85) 80%, rgba(251,247,238,0.98) 100%)' }}
      />

      <motion.div style={{ opacity: fade }} className="absolute inset-x-0 bottom-[5svh] px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, ease, delay: 0.4 }}>
          <h1 className="font-script text-[3.2rem] sm:text-7xl leading-[1.15] text-[#2A1E12]">
            {WEDDING.groomName} <span className="text-[#A8833F]">&amp;</span> {WEDDING.brideName}
          </h1>
          <p className="font-engraved font-semibold tracking-[0.3em] text-[11px] sm:text-xs text-[#5E431A] mt-2">03 {month} 2027</p>
        </motion.div>
        <motion.div
          className="mx-auto mt-5 w-px h-7 bg-gradient-to-b from-[#8A6A33] to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>
    </section>
  );
};
