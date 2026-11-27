import React from 'react';
import { motion } from 'motion/react';
import { WEDDING } from '../config/wedding';
import { useLang } from '../i18n';
import { Divider, Kicker, Monogram, reveal } from './ui';

const Person: React.FC<{ role: string; name: string; relation: string; parents: string; delay: number }> = ({ role, name, relation, parents, delay }) => (
  <motion.div {...reveal(delay)} className="flex-1 flex flex-col items-center">
    <Kicker className="text-[#8E6E36]">{role}</Kicker>
    <h3 className="font-script text-[3.2rem] sm:text-6xl leading-[1.2] text-[#140D08] mt-1">{name}</h3>
    <p className="font-serif italic text-base sm:text-lg text-[#4A3824]">{relation}</p>
    <p className="font-engraved font-semibold text-[13px] sm:text-[15px] tracking-[0.05em] leading-relaxed text-[#2A1E12] mt-1">{parents}</p>
  </motion.div>
);

export const CoupleDetails: React.FC = () => {
  const { t } = useLang();

  return (
    <section className="relative flex justify-center px-4 py-20 sm:py-28 overflow-hidden bg-[#FBF8F1]">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.7)_0%,rgba(236,226,208,0.35)_100%)]" />

      <motion.div
        {...reveal()}
        className="relative w-full max-w-3xl bg-[#FFFDF8] p-2.5 sm:p-3 shadow-[0_30px_60px_-20px_rgba(60,40,15,0.3)]"
      >
        <div className="border border-[#A8833F]/70 p-1.5">
          <div className="relative border border-[#A8833F]/35 px-6 py-12 sm:px-14 sm:py-16 text-center">
            {['top-2 left-2 border-t border-l', 'top-2 right-2 border-t border-r', 'bottom-2 left-2 border-b border-l', 'bottom-2 right-2 border-b border-r'].map((pos) => (
              <span key={pos} className={`absolute ${pos} w-7 h-7 border-[#8E6E36]`} />
            ))}

            <Monogram className="w-16 sm:w-20 mx-auto mb-5" />
            <p className="font-serif italic text-[18px] sm:text-xl text-[#33241A]">{t.blessings}</p>
            <Divider className="w-40 mt-5 mb-10" />

            <div className="flex flex-col md:flex-row gap-8 md:gap-8 justify-between">
              <Person role={t.groom} name={WEDDING.groomName} relation={t.sonOf} parents={WEDDING.groomParents} delay={0.15} />

              <div className="flex md:hidden items-center justify-center gap-3 w-48 mx-auto">
                <span className="h-px flex-1 bg-gradient-to-l from-[#8E6E36] to-transparent" />
                <span className="font-script text-[2.6rem] text-[#A8833F] leading-none">&amp;</span>
                <span className="h-px flex-1 bg-gradient-to-r from-[#8E6E36] to-transparent" />
              </div>
              <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-[#8E6E36]/60 to-transparent" />

              <Person role={t.bride} name={WEDDING.brideName} relation={t.daughterOf} parents={WEDDING.brideParents} delay={0.3} />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
