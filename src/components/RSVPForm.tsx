import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Loader2, Minus, Plus, X } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { submitToSheet } from '../lib/sheets';
import { getGuestNameFromPath, getSeatsFromUrl } from '../lib/invite';
import { useLang } from '../i18n';
import { Section, SectionTitle, reveal } from './ui';

const NOTE_MAX = 500;

const Stepper: React.FC<{ label: string; value: number; min: number; max: number; onChange: (n: number) => void }> = ({ label, value, min, max, onChange }) => (
  <div className="flex items-center justify-between rounded-2xl border border-[#A8833F]/35 bg-white/60 px-4 py-3">
    <span className="text-[15px] text-[#2A1E12]">{label}</span>
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label={`- ${label}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="w-9 h-9 rounded-full border border-[#A8833F]/60 text-[#7A5C28] flex items-center justify-center disabled:opacity-30 hover:bg-[#A8833F]/10"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-6 text-center font-bodoni text-2xl text-[#140D08]">{value}</span>
      <button
        type="button"
        aria-label={`+ ${label}`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="w-9 h-9 rounded-full border border-[#A8833F]/60 text-[#7A5C28] flex items-center justify-center disabled:opacity-30 hover:bg-[#A8833F]/10"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  </div>
);

export const RSVPForm: React.FC = () => {
  const { t } = useLang();
  const invitedName = getGuestNameFromPath() ?? '';
  const seats = getSeatsFromUrl();
  const maxGuests = seats ?? WEDDING.maxGuests;

  const [name, setName] = useState(invitedName);
  const [attending, setAttending] = useState<boolean | null>(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (attending === null) return;
    setStatus('loading');
    try {
      await submitToSheet('RSVP', {
        name: name.trim(),
        attendance: attending ? 'Attending' : 'Unable to attend',
        adults: attending ? String(adults) : '0',
        children: attending ? String(children) : '0',
        guests: attending ? String(adults + children) : '0',
        note: note.trim(),
      });
      setStatus('success');
    } catch (error) {
      console.error('Error sending RSVP:', error);
      setStatus('error');
    }
  };

  const choice = (active: boolean) =>
    `flex-1 flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-[14px] font-semibold transition-colors border ${
      active ? 'bg-[#A8833F] border-[#A8833F] text-white' : 'border-[#A8833F]/50 text-[#5E431A] hover:bg-[#A8833F]/10'
    }`;

  return (
    <Section id="rsvp" className="bg-[#F6EFE1]">
      <SectionTitle kicker="R · S · V · P" title={t.rsvpKicker} />
      <motion.p {...reveal(0.1)} className="text-center font-serif italic text-lg text-[#4A3824] -mt-2 mb-10">
        {t.rsvpLine}
      </motion.p>

      <motion.div
        {...reveal(0.15)}
        className="max-w-lg mx-auto rounded-[28px] bg-[#FFFDF8] border border-[#A8833F]/35 shadow-[0_30px_60px_-25px_rgba(60,40,15,0.3)] p-6 sm:p-9"
      >
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center py-6">
              <p className="font-script text-5xl text-[#2A1E12]">{attending ? '♡' : '✦'}</p>
              <p className="font-serif italic text-xl text-[#2A1E12] mt-4">{attending ? t.thanksYes : t.thanksNo}</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-8 px-6 py-3 rounded-full border border-[#A8833F]/70 text-[#7A5C28] font-engraved font-semibold text-[10px] uppercase tracking-[0.22em] hover:bg-[#A8833F]/10"
              >
                {t.changeReply}
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="space-y-6">
              <label className="block">
                <span className="block text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8E6E36] mb-2">{t.yourName}</span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-2xl border border-[#A8833F]/35 bg-white/60 px-4 py-3 text-[16px] text-[#140D08] focus:outline-none focus:border-[#A8833F]"
                />
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <button type="button" aria-pressed={attending === true} onClick={() => setAttending(true)} className={choice(attending === true)}>
                  <Check className="w-4 h-4" /> {t.attending}
                </button>
                <button type="button" aria-pressed={attending === false} onClick={() => setAttending(false)} className={choice(attending === false)}>
                  <X className="w-4 h-4" /> {t.notAttending}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {attending && (
                  <motion.div
                    key="counts"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="space-y-3 overflow-hidden"
                  >
                    {seats && (
                      <p className="text-center text-[14px] font-semibold text-[#5E431A] rounded-2xl bg-[#A8833F]/10 border border-[#A8833F]/30 px-4 py-2.5">
                        {t.seatsLimit(seats)}
                      </p>
                    )}
                    <Stepper label={t.adults} value={adults} min={1} max={maxGuests - children} onChange={setAdults} />
                    <Stepper label={t.children} value={children} min={0} max={maxGuests - adults} onChange={setChildren} />
                  </motion.div>
                )}
              </AnimatePresence>

              <label className="block">
                <span className="block text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8E6E36] mb-2">{t.note}</span>
                <textarea
                  rows={3}
                  maxLength={NOTE_MAX}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.notePlaceholder}
                  className="w-full rounded-2xl border border-[#A8833F]/35 bg-white/60 px-4 py-3 text-[16px] text-[#140D08] resize-none focus:outline-none focus:border-[#A8833F]"
                />
                <span className="block text-right text-xs text-[#8E7A62] mt-1">
                  {note.length}/{NOTE_MAX}
                </span>
              </label>

              <button
                type="submit"
                disabled={attending === null || status === 'loading'}
                className="w-full rounded-full bg-[#A8833F] hover:bg-[#8E6E36] disabled:opacity-40 disabled:hover:bg-[#A8833F] text-white py-4 font-engraved font-semibold text-[11px] uppercase tracking-[0.26em] flex items-center justify-center gap-2 transition-colors"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> {t.sending}
                  </>
                ) : (
                  t.send
                )}
              </button>

              {status === 'error' && <p className="text-center text-sm text-[#8A2E1F]">{t.rsvpError}</p>}
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};
