import svcHaircut from '../assets/images/svc-haircut.webp';
import svcShaving from '../assets/images/svc-shaving.webp';
import svcChild from '../assets/images/svc-child.webp';
import svcColoring from '../assets/images/svc-coloring.webp';
import svcCurly from '../assets/images/svc-curly.webp';

export const BUSINESS = {
  name: 'Bright & Beauty Salon',
  short: 'Bright & Beauty',
  phoneDisplay: '+91 98435 33553',
  phoneTel: '+919843533553',
  whatsappNumber: '919843533553',
  address: 'Arun Complex, 101, Nehru Ji Nagar, Arakkonam, Tamil Nadu, India',
  instagramHandle: '@brightandbeauty_saon',
  instagramUrl: 'https://www.instagram.com/brightandbeauty_saon/',
  mapsUrl: 'https://maps.app.goo.gl/junCMo5sHtBfTYjK6',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES = [
  {
    name: 'Haircut',
    tagline: 'Couture architecture',
    image: svcHaircut,
    alt: 'Precision men’s haircut with a clean taper fade',
  },
  {
    name: 'Shaving & Beard',
    tagline: 'Sculpting & hot towel',
    image: svcShaving,
    alt: 'Barber shaping a beard with lather and razor',
  },
  {
    name: 'Child Cut',
    tagline: 'Junior gent care',
    image: svcChild,
    alt: 'Young boy with a neat modern fade haircut',
    position: 'top',
  },
  {
    name: 'Hair Coloring',
    tagline: 'Tone & pigment mastery',
    image: svcColoring,
    alt: 'Men’s hair with blonde highlights and creative coloring',
  },
  {
    name: 'Curly Hair',
    tagline: 'Texture, wave & volume',
    image: svcCurly,
    alt: 'Defined curls styled on top with a faded side',
  },
];

export const SERVICE_NAMES = SERVICES.map((s) => s.name);

export const PILLARS = [
  {
    icon: 'shield',
    title: 'Local Trust',
    text: 'An established grooming destination in Arakkonam with a sterling multi-year reputation.',
  },
  {
    icon: 'userSearch',
    title: 'Personal Attention',
    text: 'Understanding every individual customer’s unique hair type, head shape, and styling preferences.',
  },
  {
    icon: 'scissors',
    title: 'Precision & Style',
    text: 'Microscopic attention to line symmetry and balance in every haircut and hot towel treatment.',
  },
  {
    icon: 'star',
    title: 'Satisfaction',
    text: 'A steadfast, heartfelt commitment to making every single chair visit deeply worthwhile.',
  },
];

// Genuine reviews supplied with the project. Names and text are kept exactly as provided.
export const REVIEWS = [
  {
    name: 'Fazul Deen',
    text: '“Am new to shop..... He treat me as well.. So friendly... He give more ideas to maintain hair and skin...”',
  },
  {
    name: 'Yuke Surya',
    text: '“Today my friend visits this saloon, he told mullet cut and the saloon brother cuts him hair that\'s amazing💯👏 ----all are visit this saloon”',
  },
  {
    name: 'Sathya Moorthy',
    text: '“அருமையான சர்வீஸ், மிகச் சிறந்த முடித்திருத்தம் மற்றும் நண்பகமான அணுகுமுறை...”',
    lang: 'ta',
  },
];
