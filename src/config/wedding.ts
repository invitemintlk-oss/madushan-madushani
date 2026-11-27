// Single source of truth for this invitation's details.
const VENUE_QUERY = 'Nethmi Hotel, Divulapitiya, Sri Lanka';

export const WEDDING = {
  groomName: 'Madushan',
  brideName: 'Madushani',
  monogram: ['M', 'M'] as const,

  groomParents: 'Mr & Mrs E.A.N. Edirisinghe',
  brideParents: 'Mr & Mrs K.G. Premachandra',

  // Sri Lanka time (UTC+05:30)
  start: new Date('2027-03-03T09:00:00+05:30'),
  end: new Date('2027-03-03T16:30:00+05:30'),
  poruwa: new Date('2027-03-03T09:24:00+05:30'),
  dateShort: '03 · 03 · 2027',

  venue: {
    name: 'Nethmi Hotel',
    hall: 'Green Garden Hall',
    town: 'Divulapitiya',
    // Drop a photo of the hotel at public/venue.jpg and it appears in "Getting there".
    photo: '/venue.jpg',
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE_QUERY)}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(VENUE_QUERY)}`,
    embedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(VENUE_QUERY)}&z=15&output=embed`,
  },

  contacts: [
    { who: 'groom', name: 'Madushan', phone: '+94778132136', display: '077 813 2136' },
    { who: 'bride', name: 'Madushani', phone: '+94766913113', display: '076 691 3113' },
  ],

  maxGuests: 10,
} as const;

export const coupleNames = `${WEDDING.groomName} & ${WEDDING.brideName}`;
