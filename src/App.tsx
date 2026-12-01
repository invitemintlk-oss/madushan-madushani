import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, VolumeX } from 'lucide-react';
import { Toaster } from 'sonner';

import { WEDDING } from './config/wedding';
import { useLang } from './i18n';
import { IntroVideo } from './components/IntroVideo';
import { CoverVideo } from './components/CoverVideo';
import { Hero } from './components/Hero';
import { CoupleDetails } from './components/CoupleDetails';
import { Countdown } from './components/Countdown';
import { OurStory } from './components/OurStory';
import { DayPlan } from './components/DayPlan';
import { RSVPForm } from './components/RSVPForm';
import { Location } from './components/Location';
import { CallCouple } from './components/CallCouple';
import { FallingGoldLeaf } from './components/FallingGoldLeaf';
import { Divider, Kicker, LangSwitch, Monogram, reveal } from './components/ui';

export default function App() {
  const { t, month } = useLang();
  const [stage, setStage] = useState<'intro' | 'invitation'>('intro');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(encodeURI('/The Perfect Wedding Song I Found My Forever in You.mp3'));
    audio.loop = true;
    audio.volume = 0.3;
    audio.preload = 'auto';
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusic = useCallback(() => {
    audioRef.current
      ?.play()
      .then(() => setIsMusicPlaying(true))
      .catch(() => setIsMusicPlaying(false));
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      startMusic();
    }
  };

  const showInvitation = useCallback(() => {
    setStage('invitation');
    window.scrollTo(0, 0);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {stage === 'intro' ? (
        <motion.div key="intro" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          <IntroVideo onPlay={(withMusic) => withMusic && startMusic()} onComplete={showInvitation} />
        </motion.div>
      ) : (
        <motion.main
          key="invitation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="font-sans text-stone-800 bg-brand-ivory overflow-hidden selection:bg-[#A8833F]/20"
        >
          <Toaster position="top-center" />
          <FallingGoldLeaf />

          {/* Top bar: language + music */}
          <div className="fixed top-4 inset-x-4 z-50 flex items-center justify-between pointer-events-none">
            <LangSwitch className="pointer-events-auto" />
            <button
              type="button"
              onClick={toggleMusic}
              title={isMusicPlaying ? t.musicOn : t.musicOff}
              aria-label={isMusicPlaying ? t.musicOn : t.musicOff}
              className="pointer-events-auto w-11 h-11 bg-white/75 backdrop-blur-md rounded-full shadow-[0_6px_20px_rgba(60,40,15,0.15)] flex items-center justify-center border border-[#A8833F]/30 text-[#5E431A]"
            >
              {isMusicPlaying ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>

          <CoverVideo />
          <Hero />
          <CoupleDetails />
          <Countdown />
          <OurStory />
          <DayPlan />
          <RSVPForm />
          <Location />
          <CallCouple />

          {/* Closing */}
          <footer className="relative flex items-center justify-center overflow-hidden bg-[#FBF7EE] py-28 px-6">
            <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 45%, #FFFFFF 0%, #FBF7EE 60%, #F1E8D6 100%)' }} />
            <motion.div {...reveal()} className="relative z-10 text-center max-w-xl flex flex-col items-center">
              <Monogram className="w-24 sm:w-28 mb-8" />
              <h2 className="font-script text-[3.4rem] sm:text-7xl leading-[1.2] text-[#2A1E12]">
                {WEDDING.groomName} &amp; {WEDDING.brideName}
              </h2>
              <Divider className="w-40 my-6" />
              <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-[#33241A]">{t.closing}</p>
              <Kicker className="mt-6">03 {month} 2027</Kicker>
              <p className="text-[#8E6E36] text-xs mt-12 font-sans tracking-wider">
                Want a beautiful wedding website like this? Create yours with{' '}
                <a
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#5E431A] hover:text-[#A8833F] underline decoration-[#A8833F]/60 underline-offset-4 transition-colors"
                  href="https://wa.me/94707819074"
                >
                  invitemint
                </a>
              </p>
            </motion.div>
          </footer>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
