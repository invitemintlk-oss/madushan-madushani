import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { useLang } from '../i18n';
import { GoldButton, Section, SectionTitle, reveal } from './ui';

export const Location: React.FC = () => {
  const { t } = useLang();
  const [hasPhoto, setHasPhoto] = useState(true);
  const { venue } = WEDDING;

  return (
    <Section id="venue" className="bg-[#FBF7EE]">
      <SectionTitle kicker={t.gettingThere} title={venue.name} />

      <motion.div
        {...reveal(0.1)}
        className="rounded-[28px] overflow-hidden bg-[#FFFDF8] border border-[#A8833F]/35 shadow-[0_30px_60px_-25px_rgba(60,40,15,0.3)]"
      >
        {hasPhoto && (
          <div className="relative aspect-[16/10] overflow-hidden">
            <motion.img
              src={venue.photo}
              alt={`${venue.name}, ${venue.town}`}
              onError={() => setHasPhoto(false)}
              initial={{ scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 6, ease: 'easeOut' }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A1E12]/55 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-5 right-5 font-display italic text-2xl text-white drop-shadow">{venue.hall}</p>
          </div>
        )}

        <iframe
          title={`Map: ${venue.name}`}
          src={venue.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-64 sm:h-72 border-0 block"
          style={{ filter: 'sepia(0.25) saturate(0.9)' }}
        />

        <div className="p-6 sm:p-8 text-center">
          <p className="font-semibold text-[#2A1E12] flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-[#A8833F]" strokeWidth={1.75} />
            {venue.name} · {venue.hall}
          </p>
          <p className="text-sm text-[#6B5640] mt-1">{venue.town}, Sri Lanka</p>
          <p className="font-serif italic text-[#8E6E36] mt-2">{t.eventTitle} · 9:00 AM – 4:30 PM</p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <GoldButton solid href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
              {t.findVenue}
            </GoldButton>
            <GoldButton href={venue.directionsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation className="w-3.5 h-3.5" strokeWidth={1.75} />
              {t.directions}
            </GoldButton>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};
