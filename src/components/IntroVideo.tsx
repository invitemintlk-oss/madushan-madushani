import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Volume2, VolumeX } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { getGuestNameFromPath } from '../lib/invite';
import { useLang } from '../i18n';
import { LangSwitch, ease } from './ui';

const VIDEO = '/opening.mp4';
const POSTER = '/opening-poster.jpg';

interface Props {
  onPlay: (withMusic: boolean) => void; // user gesture happened: safe to start music
  onComplete: () => void; // film finished or skipped: show the invitation
}

/** Rose petals drifting down over the first frame (CSS animation, negative delays so some are already falling). */
const Petals: React.FC = () => {
  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: (i * 61) % 100,
        size: 9 + ((i * 7) % 8),
        duration: 9 + ((i * 5) % 7),
        delay: -((i * 1.7) % 12),
        color: ['#F4C9CF', '#F9DDE0', '#EFB8C0', '#FBE8E3'][i % 4],
      })),
    [],
  );
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal absolute top-0"
          style={{ left: `${p.left}%`, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }}
        >
          <svg width={p.size} height={p.size * 1.25} viewBox="0 0 20 25" style={{ color: p.color }}>
            <path d="M10 0C4 6 0 12 3 19c2 4 5 6 7 6s5-2 7-6c3-7-1-13-7-19Z" fill="currentColor" opacity="0.85" />
          </svg>
        </span>
      ))}
    </div>
  );
};

/**
 * First screen: the opening film's first frame with the couple's names and a
 * personal greeting. "Unfold our invitation" plays the film once, then the
 * invitation opens.
 */
export const IntroVideo: React.FC<Props> = ({ onPlay, onComplete }) => {
  const { t } = useLang();
  const guestName = getGuestNameFromPath();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const play = () => {
    if (playing) return;
    onPlay(soundOn);
    setPlaying(true);
    // If playback fails, don't leave the guest stuck on this screen.
    videoRef.current?.play().catch(onComplete);
  };

  const skip = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlay(soundOn);
    onComplete();
  };

  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div onClick={play} className={`fixed inset-0 z-50 bg-[#F3E6D3] flex items-center justify-center overflow-hidden ${playing ? '' : 'cursor-pointer'}`}>
      {/* Wide screens: blurred first frame fills the sides of the portrait film */}
      <img src={POSTER} alt="" aria-hidden className="hidden sm:block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-60" />

      <div className="relative w-full h-full sm:w-auto sm:aspect-[9/16] sm:shadow-[0_0_80px_rgba(120,90,40,0.25)]">
        <video
          ref={videoRef}
          src={VIDEO}
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          onEnded={onComplete}
          onError={() => playing && onComplete()}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Start screen over the first frame */}
        <motion.div
          initial={false}
          animate={{ opacity: playing ? 0 : 1 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
          style={{ pointerEvents: playing ? 'none' : 'auto' }}
        >
          {/* Ivory mist rising from the floor so the wording sits on calm ground */}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(251,247,238,0.35) 0%, transparent 18%, transparent 46%, rgba(252,244,236,0.55) 62%, rgba(252,246,240,0.9) 82%, rgba(252,247,242,0.97) 100%)' }}
          />
          <Petals />

          {/* Top bar */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-center" onClick={stop}>
            <LangSwitch />
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-label={soundOn ? t.musicOn : t.musicOff}
              title={soundOn ? t.musicOn : t.musicOff}
              className="absolute right-0 w-10 h-10 rounded-full bg-white/75 backdrop-blur-md border border-[#A8833F]/30 text-[#5E431A] flex items-center justify-center shadow-[0_6px_20px_rgba(60,40,15,0.12)]"
            >
              {soundOn ? <Volume2 className="w-[18px] h-[18px]" /> : <VolumeX className="w-[18px] h-[18px]" />}
            </button>
          </div>

          {/* Wording */}
          <div className="absolute inset-x-0 bottom-[5svh] px-6 flex flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ duration: 1.8, ease, delay: 0.3 }}
              className="font-engraved font-semibold uppercase text-[10px] sm:text-[11px] text-[#7A5C28] pl-[0.32em]"
            >
              {t.welcome}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.8, ease, delay: 0.6 }}
              className="mt-3"
            >
              <p className="font-display italic text-[2.7rem] sm:text-[3.2rem] leading-[1.05] text-[#5E431A]">{WEDDING.groomName}</p>
              <div className="flex items-center justify-center gap-3 w-36 mx-auto my-1">
                <span className="h-px flex-1 bg-gradient-to-l from-[#A8833F] to-transparent" />
                <span className="font-script text-2xl text-[#A8833F] leading-none">&amp;</span>
                <span className="h-px flex-1 bg-gradient-to-r from-[#A8833F] to-transparent" />
              </div>
              <p className="font-display italic text-[2.7rem] sm:text-[3.2rem] leading-[1.05] text-[#5E431A]">{WEDDING.brideName}</p>
            </motion.div>

            {guestName && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.4, delay: 1.2 }}
                className="font-display text-[1.35rem] sm:text-[1.7rem] leading-snug text-[#2A1E12] mt-3"
              >
                <span className="italic font-normal">{t.dear}</span> <span className="font-semibold">{guestName}</span>
              </motion.p>
            )}

            <motion.button
              type="button"
              onClick={(e) => {
                stop(e);
                play();
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease, delay: 1.5 }}
              className="group mt-6 inline-flex items-center gap-3 rounded-full border border-[#A8833F]/70 bg-white/55 backdrop-blur-sm px-7 py-3.5 font-engraved font-semibold uppercase tracking-[0.22em] text-[11px] sm:text-xs text-[#5E431A] shadow-[0_10px_30px_-12px_rgba(120,90,40,0.45)] hover:bg-[#A8833F] hover:text-white transition-colors"
            >
              {t.unfold}
              <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
                <ArrowDown className="w-4 h-4" strokeWidth={1.75} />
              </motion.span>
            </motion.button>

            <motion.button
              type="button"
              onClick={skip}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.9 }}
              className="mt-3 text-[12px] text-[#7A6650] underline underline-offset-4 hover:text-[#A8833F]"
            >
              {t.skipAnimation}
            </motion.button>
          </div>
        </motion.div>

        {/* Skip while the film plays */}
        {playing && (
          <button
            type="button"
            onClick={skip}
            className="absolute bottom-6 right-5 z-10 px-5 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-[#A8833F]/50 text-[#7A5C28] text-[11px] font-semibold tracking-[0.15em] uppercase"
          >
            Skip ›
          </button>
        )}
      </div>
    </div>
  );
};
