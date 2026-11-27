import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../i18n';
import { Divider, Kicker, reveal } from './ui';

export const OurStory: React.FC = () => {
  const { t } = useLang();
  const [first, ...rest] = t.story;
  const last = rest.pop();

  return (
    <section className="relative w-full overflow-hidden bg-[#FFFDF9] px-6 py-20 sm:py-28">
      <div className="relative max-w-xl mx-auto text-center">
        <motion.div {...reveal()}>
          <Kicker>{t.storyKicker}</Kicker>
          <p className="font-bodoni text-[2.4rem] sm:text-5xl leading-tight text-[#2A1E12] mt-3">{t.storyYears}</p>
          <p className="font-serif italic text-lg sm:text-xl text-[#8E6E36] mt-1">{t.storyTagline} 💍</p>
          <Divider className="w-36 my-8" />
        </motion.div>

        <motion.p {...reveal(0.1)} className="font-display italic text-[1.35rem] sm:text-2xl leading-snug text-[#2A1E12]">
          {first}
        </motion.p>

        <div className="mt-8 space-y-5">
          {rest.map((para, i) => (
            <motion.p key={i} {...reveal(0.1)} className="font-serif text-[17px] sm:text-[19px] leading-relaxed text-[#4A3824]">
              {para}
            </motion.p>
          ))}
        </div>

        {last && (
          <motion.p {...reveal(0.1)} className="mt-10 font-serif italic font-medium text-[18px] sm:text-xl leading-relaxed text-[#5E431A] border-t border-[#A8833F]/30 pt-8">
            {last}
          </motion.p>
        )}
      </div>
    </section>
  );
};
