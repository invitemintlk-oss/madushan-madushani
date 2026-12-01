import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'si' | 'ta';
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'si', label: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்' },
];

const en = {
  dear: 'Dear',
  invitedBy: 'Invited by',
  seatsReserved: (n: number) => `${n} ${n === 1 ? 'seat' : 'seats'} reserved in your honour`,
  seatsLimit: (n: number) => `We have reserved ${n} ${n === 1 ? 'seat' : 'seats'} for you.`,
  welcome: 'Welcome to our celebration',
  tapToOpen: 'Tap to play our invitation',
  unfold: 'Unfold our invitation',
  skipAnimation: 'Open without animation',
  musicOn: 'With music · tap to turn off',
  musicOff: 'Music off · tap to play',

  together: 'Together with their families',
  inviteLine: 'request the pleasure of your company to celebrate their wedding',
  venueAt: 'at',
  dearComma: ',',
  blessings: 'With the blessings of our families',
  sonOf: 'Son of',
  daughterOf: 'Daughter of',

  countdownKicker: 'Until our next chapter',
  countdownToday: 'The day is here',
  days: 'days',
  hours: 'hours',
  minutes: 'minutes',
  seconds: 'seconds',

  storyKicker: 'Our little story',
  storyYears: '2019 – 2027',
  storyTagline: 'From a beautiful beginning to forever.',
  story: [
    'It all began in 2019, when we found each other in the most unexpected way.',
    'We shared countless smiles, little arguments, moments of anger, and even times when life took us apart. Through every twist and turn, we eventually realised that no matter how far life took us, our hearts kept finding their way back to each other.',
    "The moment we truly understood how much we needed one another, we knew it was time to take the next step — to choose each other, to build a life together, and to be each other's forever.",
    'With the love and blessings of our families and loved ones, we are ready to begin a beautiful new chapter of our journey.',
    'Your presence and blessings would mean the world to us as we celebrate the beginning of our forever.',
  ],

  dayKicker: 'A day, full of moments',
  eventTitle: 'Wedding ceremony',
  slTime: 'Sri Lanka time',
  onwards: 'onwards',
  auspicious: 'Auspicious time',
  poruwaAscent: 'Poruwa ceremony',
  eventNote: 'Join our families as we begin this new chapter, from the Poruwa to the last dance.',
  findVenue: 'Find the venue',
  addCalendar: 'Add to calendar',
  googleCal: 'Google Calendar',
  appleCal: 'Apple / Outlook',

  rsvpKicker: 'A place for you',
  rsvpLine: 'Let us know if you can share this day with us.',
  yourName: 'Your name',
  namePlaceholder: 'Your name',
  attending: 'Joyfully attending',
  notAttending: 'Unable to attend',
  adults: 'Adults',
  children: 'Children',
  note: 'A private note for the couple',
  notePlaceholder: 'A few words, only for us…',
  send: 'Send our reply',
  sending: 'Sending…',
  thanksYes: 'Thank you! We can’t wait to celebrate with you.',
  thanksNo: 'Thank you for letting us know. You will be in our hearts on the day.',
  changeReply: 'Change my reply',
  rsvpError: 'Your reply could not be sent. Please try again, or message us on WhatsApp.',

  gettingThere: 'Getting there',
  directions: 'Directions',

  callKicker: 'Say hello',
  callLine: 'Questions about the day? Call or message us.',
  groom: 'Groom',
  bride: 'Bride',
  call: 'Call',

  closing: 'We can’t wait to celebrate with you',
};

export type Strings = typeof en;

const si: Strings = {
  dear: 'ආදරණීය',
  invitedBy: 'ආරාධනා කරන්නේ',
  seatsReserved: (n: number) => `ඔබ වෙනුවෙන් ආසන ${n}ක් වෙන් කර ඇත`,
  seatsLimit: (n: number) => `ඔබ වෙනුවෙන් ආසන ${n}ක් වෙන් කර ඇත.`,
  welcome: 'අපගේ සැමරුමට ඔබව සාදරයෙන් පිළිගනිමු',
  tapToOpen: 'අපගේ ආරාධනය වාදනය කිරීමට ස්පර්ශ කරන්න',
  unfold: 'අපගේ ආරාධනය විවෘත කරන්න',
  skipAnimation: 'සජීවිකරණය නොමැතිව විවෘත කරන්න',
  musicOn: 'සංගීතය සමඟ · නැවැත්වීමට ස්පර්ශ කරන්න',
  musicOff: 'සංගීතය නැත · වාදනයට ස්පර්ශ කරන්න',

  together: 'දෙපාර්ශ්වයේ දෙමාපියන්ගේ ආශීර්වාදය ඇතිව',
  inviteLine: 'අපගේ විවාහ මංගල්‍යයට සහභාගී වන ලෙස ඔබට ගෞරවයෙන් ආරාධනා කරමු',
  venueAt: '',
  dearComma: ',',
  blessings: 'අපගේ දෙපාර්ශවයේ ආශිර්වාදය ඇතිව',
  sonOf: 'පුත්',
  daughterOf: 'දියණිය',

  countdownKicker: 'අපගේ නව පරිච්ඡේදයට තව',
  countdownToday: 'අද එම සුබ දිනයයි',
  days: 'දින',
  hours: 'පැය',
  minutes: 'මිනිත්තු',
  seconds: 'තත්පර',

  storyKicker: 'අපගේ කුඩා කතාව',
  storyYears: '2019 – 2027',
  storyTagline: 'සුන්දර ආරම්භයක සිට සදාකාලයටම.',
  story: [
    'සියල්ල ආරම්භ වූයේ 2019 දී, කිසිසේත් නොසිතූ ආකාරයකින් අපි එකිනෙකා මුණගැසුණු මොහොතේය.',
    'නොකඩවා සිනහවන්, පුංචි වාද විවාද, තරහ ගිය මොහොතවල් මෙන්ම ජීවිතය අප දෙදෙනා වෙන් කළ කාලයන් ද අපි බෙදා ගත්තෙමු. සෑම හැරවුමකදීම, ජීවිතය අප කොතරම් දුරට රැගෙන ගියත් අපගේ හදවත් නැවත නැවතත් එකිනෙකා වෙතම පැමිණි බව අපට වැටහුණි.',
    'අපට එකිනෙකා කොතරම් අවශ්‍යදැයි සැබවින්ම තේරුම් ගත් මොහොතේ, ඊළඟ පියවර තැබීමට කාලය පැමිණ ඇති බව අපි දැන ගත්තෙමු — එකිනෙකා තෝරා ගැනීමට, එක්ව ජීවිතයක් ගොඩනැගීමට සහ සදාකාලිකව එකිනෙකාගේම වීමට.',
    'අපගේ පවුල්වල සහ ආදරණීයයන්ගේ ආදරය හා ආශිර්වාදය ඇතිව, අපගේ ගමනේ සුන්දර නව පරිච්ඡේදයක් ආරම්භ කිරීමට අපි සූදානම්.',
    'අපගේ සදාකාලික ගමනේ ආරම්භය සමරන මේ මොහොතේ, ඔබගේ පැමිණීම සහ ආශිර්වාදය අපට ලොවක් තරම් වටිනවා.',
  ],

  dayKicker: 'සුන්දර මොහොතවල්වලින් පිරි දිනයක්',
  eventTitle: 'මංගල උත්සවය',
  slTime: 'ශ්‍රී ලංකා වේලාව',
  onwards: 'සිට',
  auspicious: 'සුබ මොහොත',
  poruwaAscent: 'පෝරුවේ චාරිත්‍රය',
  eventNote: 'පෝරුවේ සිට අවසාන නර්තනය දක්වා, අපගේ නව පරිච්ඡේදයේ ආරම්භයට අප පවුල් සමඟ එක්වන්න.',
  findVenue: 'ස්ථානය සොයන්න',
  addCalendar: 'දින දර්ශනයට එක් කරන්න',
  googleCal: 'Google Calendar',
  appleCal: 'Apple / Outlook',

  rsvpKicker: 'ඔබට වෙන් වූ ස්ථානයක්',
  rsvpLine: 'මෙම දිනය අප සමඟ බෙදා ගත හැකිදැයි අපට දන්වන්න.',
  yourName: 'ඔබගේ නම',
  namePlaceholder: 'ඔබගේ නම',
  attending: 'සතුටින් පැමිණෙමු',
  notAttending: 'පැමිණිය නොහැක',
  adults: 'වැඩිහිටියන්',
  children: 'ළමුන්',
  note: 'යුවළට පුද්ගලික පණිවිඩයක්',
  notePlaceholder: 'අපට පමණක් වචන කිහිපයක්…',
  send: 'පිළිතුර යවන්න',
  sending: 'යවමින්…',
  thanksYes: 'ස්තූතියි! ඔබ සමඟ සැමරීමට අපි නොඉවසිල්ලෙන් සිටිමු.',
  thanksNo: 'දැනුම් දීමට ස්තූතියි. එදින ඔබ අපගේ සිත් තුළ සිටිනු ඇත.',
  changeReply: 'මගේ පිළිතුර වෙනස් කරන්න',
  rsvpError: 'ඔබගේ පිළිතුර යැවිය නොහැකි විය. නැවත උත්සාහ කරන්න, නැතහොත් WhatsApp හරහා අපට පණිවිඩයක් එවන්න.',

  gettingThere: 'පැමිණෙන ආකාරය',
  directions: 'මඟ පෙන්වීම',

  callKicker: 'අප අමතන්න',
  callLine: 'දිනය ගැන ප්‍රශ්න තිබේද? අපට අමතන්න හෝ පණිවිඩයක් එවන්න.',
  groom: 'මනාලයා',
  bride: 'මනාලිය',
  call: 'අමතන්න',

  closing: 'ඔබ සමඟ සැමරීමට අපි නොඉවසිල්ලෙන් සිටිමු',
};

const ta: Strings = {
  dear: 'அன்புள்ள',
  invitedBy: 'அழைப்பவர்',
  seatsReserved: (n: number) => `உங்களுக்காக ${n} இருக்கைகள் ஒதுக்கப்பட்டுள்ளன`,
  seatsLimit: (n: number) => `உங்களுக்காக ${n} இருக்கைகள் ஒதுக்கப்பட்டுள்ளன.`,
  welcome: 'எங்கள் கொண்டாட்டத்திற்கு உங்களை வரவேற்கிறோம்',
  tapToOpen: 'எங்கள் அழைப்பிதழை இயக்க தொடவும்',
  unfold: 'எங்கள் அழைப்பிதழைத் திறக்கவும்',
  skipAnimation: 'அனிமேஷன் இல்லாமல் திறக்கவும்',
  musicOn: 'இசையுடன் · நிறுத்த தொடவும்',
  musicOff: 'இசை இல்லை · இயக்க தொடவும்',

  together: 'இரு குடும்பங்களின் ஆசியுடன்',
  inviteLine: 'எங்கள் திருமண விழாவில் கலந்துகொள்ள உங்களை அன்புடன் அழைக்கிறோம்',
  venueAt: '',
  dearComma: ',',
  blessings: 'எங்கள் குடும்பங்களின் ஆசீர்வாதத்துடன்',
  sonOf: 'மகன்',
  daughterOf: 'மகள்',

  countdownKicker: 'எங்கள் புதிய அத்தியாயம் வரை',
  countdownToday: 'அந்த நாள் இன்று',
  days: 'நாட்கள்',
  hours: 'மணி',
  minutes: 'நிமிடம்',
  seconds: 'விநாடி',

  storyKicker: 'எங்கள் சிறு கதை',
  storyYears: '2019 – 2027',
  storyTagline: 'அழகான தொடக்கத்திலிருந்து என்றென்றும்.',
  story: [
    '2019 இல், யாரும் எதிர்பாராத விதத்தில் நாங்கள் ஒருவரையொருவர் கண்டபோது எல்லாம் தொடங்கியது.',
    'எண்ணற்ற புன்னகைகள், சிறு வாக்குவாதங்கள், கோபமான தருணங்கள், வாழ்க்கை எங்களைப் பிரித்த காலங்கள் என அனைத்தையும் பகிர்ந்தோம். ஒவ்வொரு திருப்பத்திலும், வாழ்க்கை எங்களை எவ்வளவு தூரம் கொண்டு சென்றாலும் எங்கள் இதயங்கள் மீண்டும் ஒருவரையொருவர் நோக்கியே திரும்பின என்பதை உணர்ந்தோம்.',
    'நாங்கள் ஒருவருக்கொருவர் எவ்வளவு தேவை என்பதை உண்மையாக உணர்ந்த தருணத்தில், அடுத்த அடியை எடுக்க நேரம் வந்துவிட்டது என்று அறிந்தோம் — ஒருவரையொருவர் தேர்ந்தெடுக்க, ஒன்றாக வாழ்க்கையை அமைக்க, என்றென்றும் ஒருவருக்கொருவர் சொந்தமாக.',
    'எங்கள் குடும்பங்கள் மற்றும் அன்புக்குரியவர்களின் அன்புடனும் ஆசீர்வாதத்துடனும், எங்கள் பயணத்தின் அழகான புதிய அத்தியாயத்தைத் தொடங்க நாங்கள் தயாராக உள்ளோம்.',
    'எங்கள் என்றென்றும் தொடக்கத்தைக் கொண்டாடும் இவ்வேளையில், உங்கள் வருகையும் ஆசீர்வாதமும் எங்களுக்கு உலகமே.',
  ],

  dayKicker: 'அழகிய தருணங்கள் நிறைந்த ஒரு நாள்',
  eventTitle: 'திருமண விழா',
  slTime: 'இலங்கை நேரம்',
  onwards: 'முதல்',
  auspicious: 'சுப நேரம்',
  poruwaAscent: 'போருவ சடங்கு',
  eventNote: 'போருவ முதல் கடைசி நடனம் வரை, எங்கள் புதிய அத்தியாயத்தின் தொடக்கத்தில் எங்கள் குடும்பங்களுடன் இணையுங்கள்.',
  findVenue: 'இடத்தைக் கண்டறியவும்',
  addCalendar: 'நாட்காட்டியில் சேர்க்கவும்',
  googleCal: 'Google Calendar',
  appleCal: 'Apple / Outlook',

  rsvpKicker: 'உங்களுக்கான இடம்',
  rsvpLine: 'இந்த நாளை எங்களுடன் பகிர்ந்துகொள்ள முடியுமா என்று தெரிவிக்கவும்.',
  yourName: 'உங்கள் பெயர்',
  namePlaceholder: 'உங்கள் பெயர்',
  attending: 'மகிழ்ச்சியுடன் வருகிறோம்',
  notAttending: 'வர இயலாது',
  adults: 'பெரியவர்கள்',
  children: 'குழந்தைகள்',
  note: 'தம்பதியருக்கு ஒரு தனிப்பட்ட செய்தி',
  notePlaceholder: 'எங்களுக்கு மட்டும் சில வார்த்தைகள்…',
  send: 'பதிலை அனுப்பவும்',
  sending: 'அனுப்புகிறது…',
  thanksYes: 'நன்றி! உங்களுடன் கொண்டாட ஆவலுடன் காத்திருக்கிறோம்.',
  thanksNo: 'தெரிவித்தமைக்கு நன்றி. அந்நாளில் நீங்கள் எங்கள் இதயத்தில் இருப்பீர்கள்.',
  changeReply: 'என் பதிலை மாற்றவும்',
  rsvpError: 'உங்கள் பதிலை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது WhatsApp இல் எங்களுக்கு செய்தி அனுப்பவும்.',

  gettingThere: 'வந்தடையும் வழி',
  directions: 'வழிகாட்டல்',

  callKicker: 'எங்களை அழையுங்கள்',
  callLine: 'நாள் பற்றி கேள்விகள் உள்ளதா? எங்களை அழைக்கவும் அல்லது செய்தி அனுப்பவும்.',
  groom: 'மணமகன்',
  bride: 'மணமகள்',
  call: 'அழைக்கவும்',

  closing: 'உங்களுடன் கொண்டாட ஆவலுடன் காத்திருக்கிறோம்',
};

const STRINGS: Record<Lang, Strings> = { en, si, ta };
const MONTHS: Record<Lang, string> = { en: 'March', si: 'මාර්තු', ta: 'மார்ச்' };
const MONTHS_SHORT: Record<Lang, string> = { en: 'Mar', si: 'මාර්තු', ta: 'மார்ச்' };
const WEEKDAYS: Record<Lang, string> = { en: 'Wednesday', si: 'බදාදා', ta: 'புதன்கிழமை' };

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Strings; month: string; monthShort: string; weekday: string }>({
  lang: 'en',
  setLang: () => {},
  t: en,
  month: MONTHS.en,
  monthShort: MONTHS_SHORT.en,
  weekday: WEEKDAYS.en,
});

const STORAGE_KEY = 'invite-lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'si' || saved === 'ta') return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: STRINGS[lang], month: MONTHS[lang], monthShort: MONTHS_SHORT[lang], weekday: WEEKDAYS[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
