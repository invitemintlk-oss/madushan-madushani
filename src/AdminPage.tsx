import React, { useState } from 'react';
import { Copy, Link as LinkIcon, MessageCircle } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { PREFIXES, Prefix, getDisplayName, buildInviteLink, buildInviteMessage } from './lib/invite';
import { Monogram } from './components/ui';

const label = 'block text-xs font-medium text-[#33241A] mb-2 tracking-wide uppercase';
const field =
  'w-full px-4 py-3 rounded-md border border-[#A8833F]/40 focus:ring-1 focus:ring-[#A8833F] focus:border-[#A8833F] outline-none bg-white text-[#33241A] text-sm';
const sectionTitle = 'text-xs text-[#A8833F] mb-3 uppercase tracking-widest font-semibold';

export function AdminPage() {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [seats, setSeats] = useState(2);
  const [sender, setSender] = useState(() => {
    try {
      return localStorage.getItem('invite-sender') ?? '';
    } catch {
      return '';
    }
  });
  const [generatedData, setGeneratedData] = useState<{ link: string; message: string; displayName: string; summary: string } | null>(null);

  const handleGenerate = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!guestName.trim()) return;

    const displayName = getDisplayName(prefix, guestName);
    const opts = { seats, from: sender };
    const link = buildInviteLink(displayName, opts);
    setGeneratedData({ link, message: buildInviteMessage(displayName, link, opts), displayName, summary: `${seats} ${seats === 1 ? 'seat' : 'seats'} reserved${sender.trim() ? ` · Invited by ${sender.trim()}` : ''}` });
    try {
      localStorage.setItem('invite-sender', sender.trim());
    } catch {
      /* storage unavailable */
    }
  };

  const copy = async (text: string, successMessage: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(successMessage);
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error('Could not copy. Please copy it manually.');
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_50%_40%,#FFFFFF_0%,#FBF7EE_60%,#F1E8D6_100%)] py-12 px-4 sm:px-6 lg:px-8 font-sans flex items-center justify-center">
      <Toaster position="top-center" />
      <div className="w-full max-w-lg bg-[#FFFDF9] rounded-xl shadow-[0_30px_60px_-20px_rgba(120,90,40,0.25)] overflow-hidden border border-[#A8833F]/30">
        <div className="px-6 py-8 sm:p-10">
          <div className="text-center mb-8">
            <Monogram className="w-16 mx-auto mb-4" />
            <h2 className="text-3xl font-display text-[#33241A] mb-2">Invitation Generator</h2>
            <p className="text-[#8E6E36] font-sans text-xs uppercase tracking-[0.2em]">Generate personalized links & messages</p>
          </div>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1">
                <label htmlFor="prefix" className={label}>
                  Prefix
                </label>
                <select id="prefix" value={prefix} onChange={(e) => setPrefix(e.target.value as Prefix)} className={field}>
                  {PREFIXES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="guestName" className={label}>
                  Guest Name
                </label>
                <input
                  type="text"
                  id="guestName"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Sanjaya"
                  className={field}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1">
                <label htmlFor="seats" className={label}>
                  Seats
                </label>
                <select id="seats" value={seats} onChange={(e) => setSeats(Number(e.target.value))} className={field}>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="sender" className={label}>
                  Invited by (optional)
                </label>
                <input
                  type="text"
                  id="sender"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  placeholder="e.g. Mr & Mrs Edirisinghe"
                  className={field}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!guestName.trim()}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-md bg-[#A8833F] text-white font-sans text-xs tracking-[0.2em] uppercase hover:bg-[#8E6E36] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LinkIcon className="w-4 h-4" />
              Generate Link
            </button>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => generatedData && copy(generatedData.link, 'Link copied!')}
                disabled={!generatedData}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-[#A8833F] text-[#8E6E36] rounded-md hover:bg-[#A8833F]/10 transition-colors text-xs tracking-widest uppercase font-medium disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
              >
                <Copy className="w-4 h-4" />
                Copy Link Only
              </button>
              <button
                type="button"
                onClick={() => generatedData && copy(generatedData.message, 'Message copied!')}
                disabled={!generatedData}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#8E6E36] text-white rounded-md hover:bg-[#74561F] transition-colors text-xs tracking-widest uppercase font-medium shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#8E6E36]"
              >
                <MessageCircle className="w-4 h-4" />
                Copy Full Message
              </button>
            </div>
          </form>

          {generatedData && (
            <div className="mt-8 space-y-4">
              <div className="p-5 bg-white border border-[#A8833F]/30 rounded-md shadow-sm">
                <p className={sectionTitle}>Greeting</p>
                <p className="text-[#33241A] font-serif text-lg italic">Dear {generatedData.displayName} ❤️</p>
                <p className="text-sm text-[#8E6E36] mt-1">{generatedData.summary}</p>
              </div>

              <div className="p-5 bg-white border border-[#A8833F]/30 rounded-md shadow-sm">
                <p className={sectionTitle}>Invitation Link</p>
                <a
                  href={generatedData.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-sm text-[#33241A] underline decoration-[#A8833F] underline-offset-4 break-all"
                >
                  {generatedData.link}
                </a>
              </div>

              <div className="p-5 bg-white border border-[#A8833F]/30 rounded-md shadow-sm">
                <p className={sectionTitle}>Full Message</p>
                <p className="text-sm text-[#33241A] whitespace-pre-wrap break-words leading-relaxed">{generatedData.message}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
