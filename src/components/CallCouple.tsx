import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { useLang } from '../i18n';
import { Section, SectionTitle, reveal } from './ui';

export const CallCouple: React.FC = () => {
  const { t } = useLang();

  return (
    <Section className="bg-[#F6EFE1]">
      <SectionTitle kicker={t.callKicker} title={t.callLine} />
      <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto">
        {WEDDING.contacts.map((c, i) => (
          <motion.div
            key={c.phone}
            {...reveal(0.1 * i)}
            className="rounded-[24px] bg-[#FFFDF8] border border-[#A8833F]/35 p-6 text-center shadow-[0_20px_40px_-25px_rgba(60,40,15,0.35)]"
          >
            <p className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#A8833F]">{c.who === 'groom' ? t.groom : t.bride}</p>
            <p className="font-script text-4xl text-[#2A1E12] leading-tight mt-1">{c.name}</p>
            <p className="text-sm tracking-[0.12em] text-[#6B5640] mt-1">{c.display}</p>
            <div className="mt-5 flex justify-center gap-2">
              <a
                href={`tel:${c.phone}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#A8833F]/60 text-[#7A5C28] text-[13px] font-semibold hover:bg-[#A8833F]/10"
              >
                <Phone className="w-3.5 h-3.5" /> {t.call}
              </a>
              <a
                href={`https://wa.me/${c.phone.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#A8833F] text-white text-[13px] font-semibold hover:bg-[#8E6E36]"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
