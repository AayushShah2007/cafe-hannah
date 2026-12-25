// ---------------------------------------------------------------------------
// Cafe Hannah — central business data
//
// Only details confirmed for Cafe Hannah are filled in here.
// Anything not yet verified is set to `null`. The UI hides those fields until
// you add a value — no component changes are needed.
// ---------------------------------------------------------------------------

const ADDRESS_LINES = [
  'Shop No. 4, Siddharth Chambers, New,',
  'I.C. Colony Cross Road No. 6, I.C. Colony,',
  'Borivali West, Mumbai, Maharashtra 400103',
]

const ADDRESS_FULL =
  'Shop No. 4, Siddharth Chambers, New, I.C. Colony Cross Road No. 6, I.C. Colony, Borivali West, Mumbai, Maharashtra 400103, India'

const MAPS_QUERY = encodeURIComponent(`Cafe Hannah, ${ADDRESS_FULL}`)

export const cafeData = {
  name: 'Cafe Hannah',
  locationLabel: 'I.C. Colony, Borivali West, Mumbai',
  address: {
    lines: ADDRESS_LINES,
    full: ADDRESS_FULL,
  },
  rating: {
    value: 4.8,
    count: 46,
    source: 'Google',
  },
  maps: {
    // Key-free Google Maps embed + links, built from the exact address
    embedUrl: `https://www.google.com/maps?q=${MAPS_QUERY}&z=16&output=embed`,
    placeUrl: `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`,
  },

  // -------------------------------------------------------------------------
  // PLACEHOLDERS — add verified details below. The UI shows them automatically.
  // -------------------------------------------------------------------------
  // phone:     { label: '+91 00000 00000', href: 'tel:+910000000000' },
  // instagram: { label: '@cafehannah', href: 'https://www.instagram.com/cafehannah' },
  // hours:     [{ days: 'Monday – Sunday', time: '9:00 am – 11:00 pm' }],
  phone: null,
  instagram: null,
  hours: null,

  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'story', label: 'Our Story', href: '#story' },
    { id: 'menu', label: 'Menu', href: '#menu' },
    { id: 'gallery', label: 'Gallery', href: '#gallery' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  footerLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#story' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],

  // "Why visit us" highlights — based only on the café's stated identity.
  whyVisit: [
    {
      icon: 'armchair',
      title: 'A Cosy Coffee Escape',
      text: 'A calm, peaceful corner made for slowing down — whether you have ten minutes or a whole afternoon.',
    },
    {
      icon: 'coffee',
      title: 'Coffee & Matcha Favourites',
      text: 'Coffee, Americano and matcha take centre stage, with light bites when you want a little something more.',
    },
    {
      icon: 'heart',
      title: 'A Welcoming Neighbourhood Feel',
      text: 'A friendly spot to relax, meet friends or simply enjoy a quiet moment in I.C. Colony.',
    },
  ],
}
