import { WEDDING } from '../config/wedding';

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof PREFIXES)[number];

// "Dear" is a message-style option: the greeting already starts with "Dear",
// so it adds nothing to the display name.
export function getDisplayName(prefix: Prefix, name: string): string {
  const trimmed = name.trim().replace(/\s+/g, ' ');
  if (prefix === 'Family') return `${trimmed} and Family`;
  if (prefix === 'Dear') return trimmed;
  return `${prefix} ${trimmed}`;
}

export interface InviteOptions {
  seats?: number | null; // seats reserved for this guest
  from?: string | null; // who is sending the invitation
}

export function buildInviteLink(displayName: string, opts: InviteOptions = {}, baseUrl = window.location.origin): string {
  const params = new URLSearchParams();
  if (opts.seats && opts.seats > 0) params.set('seats', String(opts.seats));
  if (opts.from?.trim()) params.set('from', opts.from.trim().replace(/\s+/g, ' '));
  const qs = params.toString().replace(/\+/g, '%20');
  return `${baseUrl}/${encodeURIComponent(displayName)}${qs ? `?${qs}` : ''}`;
}

export function buildInviteMessage(displayName: string, link: string, opts: InviteOptions = {}): string {
  const seatLine =
    opts.seats && opts.seats > 0
      ? `\n\n🪑 We have reserved ${opts.seats} ${opts.seats === 1 ? 'seat' : 'seats'} in your honour.`
      : '';
  const fromLine = opts.from?.trim() ? `\n\nInvited by ${opts.from.trim()}` : '';

  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}${seatLine}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groomName} & ${WEDDING.brideName}${fromLine}`;
}

// Reads the guest display name from the URL path, e.g. "/Mr.%20Sanjaya" -> "Mr. Sanjaya".
export function getGuestNameFromPath(pathname = window.location.pathname): string | null {
  const segment = pathname.replace(/^\/+|\/+$/g, '');
  if (!segment || segment.toLowerCase() === 'admin') return null;
  try {
    return decodeURIComponent(segment).trim() || null;
  } catch {
    return null;
  }
}

// Seats reserved for this guest, from "?seats=2". Null when not set.
export function getSeatsFromUrl(search = window.location.search): number | null {
  const n = parseInt(new URLSearchParams(search).get('seats') ?? '', 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 50) : null;
}

// Name of the person sending the invitation, from "?from=...". Null when not set.
export function getSenderFromUrl(search = window.location.search): string | null {
  const v = new URLSearchParams(search).get('from')?.trim();
  return v ? v.slice(0, 80) : null;
}
