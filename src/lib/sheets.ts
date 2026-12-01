import { getGuestNameFromPath, getSeatsFromUrl, getSenderFromUrl } from './invite';

// Web App URL from Apps Script (Deploy > Manage deployments).
// RSVP sheet: https://docs.google.com/spreadsheets/d/1RaNXlhbSbWMMpeihf68edq1HuL7HeOL2Invj1ro4vR8/edit
export const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwelHesLSuiIDME4N36r5-37Jxx_Kiv8xoG7UihJoJUMQj2iL1CxOf9ZPc-_FlMrMBp/exec';

export const submitToSheet = async (sheet: 'RSVP' | 'Wishes', data: Record<string, string>) => {
  // URL-encoded body is a "simple" request, so it avoids CORS preflight and
  // Apps Script parses it straight into e.parameter.
  if (!SCRIPT_URL) throw new Error('RSVP sheet is not connected yet (SCRIPT_URL is empty).');
  const payload = new URLSearchParams({
    sheet,
    invitedAs: getGuestNameFromPath() ?? '',
    seatsReserved: String(getSeatsFromUrl() ?? ''),
    invitedBy: getSenderFromUrl() ?? '',
    ...data,
  });

  await fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: payload.toString(),
  });
};

export interface SheetWish {
  name: string;
  message: string;
  createdAt: string;
}

export const fetchWishes = async (): Promise<SheetWish[]> => {
  if (!SCRIPT_URL) return [];
  const res = await fetch(`${SCRIPT_URL}?sheet=Wishes`);
  const json = await res.json();
  return json.ok && Array.isArray(json.wishes) ? json.wishes : [];
};
