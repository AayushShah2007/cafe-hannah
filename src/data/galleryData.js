// ---------------------------------------------------------------------------
// Cafe Hannah — gallery data
//
// ⚠ PLACEHOLDER PHOTOGRAPHY
// These are licensed Unsplash photographs used as stand-ins until real
// Cafe Hannah photographs are supplied. To swap in real photos:
//   1. Add the files to src/assets/images
//   2. Replace the import and src below
//   3. Update the alt text to describe the real photo
// `aspect` controls the tile shape: 'portrait' | 'tall' | 'wide' | 'square'
// ---------------------------------------------------------------------------

import interiorImg from '../assets/images/about-interior.webp'
import pourImg from '../assets/images/about-pour.webp'
import brewImg from '../assets/images/gallery-brew.webp'
import spaceImg from '../assets/images/gallery-space.webp'
import flatlayImg from '../assets/images/gallery-flatlay.webp'
import icedImg from '../assets/images/gallery-iced.webp'
import handsImg from '../assets/images/gallery-hands.webp'
import matchaImg from '../assets/images/matcha-ceremony.webp'
import croissantImg from '../assets/images/croissant.webp'
import berryCakeImg from '../assets/images/berry-cake.webp'

export const galleryItems = [
  {
    src: interiorImg,
    alt: 'Warm café interior with a wooden counter, pendant lights and shelves',
    label: 'The Space',
    caption: 'Warm wood, soft light and an easy pace.',
    aspect: 'portrait',
  },
  {
    src: brewImg,
    alt: 'Pour-over coffee being brewed through a glass dripper',
    label: 'Slow Brew',
    caption: 'Pour-over coffee, one careful pour at a time.',
    aspect: 'tall',
  },
  {
    src: spaceImg,
    alt: 'Airy café dining room with long wooden tables and large windows',
    label: 'A Quiet Corner',
    caption: 'A long table and window light for unhurried afternoons.',
    aspect: 'wide',
  },
  {
    src: matchaImg,
    alt: 'Matcha powder, a bamboo whisk and a cup of matcha on a wooden table',
    label: 'Matcha Moments',
    caption: 'Matcha powder, a bamboo whisk and a fresh cup.',
    aspect: 'square',
  },
  {
    src: icedImg,
    alt: 'Glass of iced coffee on a wooden café table',
    label: 'Something Cold',
    caption: 'Iced coffee, poured slow over ice.',
    aspect: 'tall',
  },
  {
    src: handsImg,
    alt: 'Friends holding cups of coffee together over a table',
    label: 'Better Together',
    caption: 'Friends, cups raised and a table full of conversation.',
    aspect: 'wide',
  },
  {
    src: flatlayImg,
    alt: 'Flat lay of a portafilter, coffee beans and a flat white on a wooden board',
    label: 'Coffee, Up Close',
    caption: 'Fresh grounds, a warm portafilter and a finished flat white.',
    aspect: 'portrait',
  },
  {
    src: pourImg,
    alt: 'Steamed milk being poured into a cup of espresso',
    label: 'The Pour',
    caption: 'Steamed milk meeting espresso.',
    aspect: 'square',
  },
  {
    src: croissantImg,
    alt: 'Golden croissants dusted with sugar on a dark surface',
    label: 'From the Counter',
    caption: 'Flaky croissants, ready for a coffee break.',
    aspect: 'square',
  },
  {
    src: berryCakeImg,
    alt: 'Slice of berry layer cake topped with fresh raspberries',
    label: 'Something Sweet',
    caption: 'A berry layer cake for the sweet tooth.',
    aspect: 'square',
  },
]
