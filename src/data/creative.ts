import datamindsLogo from '../assets/creative/dataminds-logo.jpg'
import datamindsInauguration from '../assets/creative/dataminds-inauguration-poster.jpg'
import tervproHiring from '../assets/creative/tervpro-hiring-poster.jpg'
import ootyCollage from '../assets/creative/ooty-roadtrip-collage.jpg'
import moddysCafe from '../assets/creative/moddys-cafe-post.jpg'
import travelDiaries from '../assets/creative/travel-diaries-lovedale.jpg'
import viyugamGold from '../assets/creative/viyugam-2k25-gold.jpg'
import viyugamBlue from '../assets/creative/viyugam-2k25-blue.jpg'
import onamPoster from '../assets/creative/onam-festival-poster.jpg'
import bvlsInvitation from '../assets/creative/bvls-illam-invitation.jpg'
import rgCard from '../assets/creative/rg-paper-bags-card.png'
import rgLogo from '../assets/creative/rg-paper-bags-logo.png'
import gkLogo from '../assets/creative/gk-logo.png'
import rovexLogo from '../assets/creative/rovex-logo.jpg'

export type CreativeCategory =
  | 'Poster Design'
  | 'Branding & Logo'
  | 'Instagram & Social'
  | 'Invitation Design'
  | 'Videos'

export interface CreativeWork {
  id: string
  title: string
  subtitle: string
  category: CreativeCategory
  mediaType: 'image' | 'video'
  src: string
  poster?: string
  client: string
  description: string
  surface?: 'dark' | 'light'
  badge?: string
  featured?: boolean
}

export const creativeCategories: ('All' | CreativeCategory)[] = [
  'All',
  'Poster Design',
  'Branding & Logo',
  'Instagram & Social',
  'Invitation Design',
  'Videos',
]

export const creativeWorks: CreativeWork[] = [
  {
    id: 'dataminds-logo',
    title: 'DATAMINDS — Official Department Logo',
    subtitle: 'Department Inauguration Identity',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: datamindsLogo,
    client: 'Bannari Amman Institute of Technology · Dept. of AI & DS',
    description:
      'Original emblem logo designed for the inauguration of the DATAMINDS Association (Department of Artificial Intelligence and Data Science) at Bannari Amman Institute of Technology, pairing a laurel-framed shield, graduation cap, and geometric cube monogram.',
    surface: 'light',
    badge: 'Client Work',
    featured: true,
  },
  {
    id: 'dataminds-inauguration-poster',
    title: 'AIDS DATAMINDS — Inauguration Poster',
    subtitle: 'Guest Speaker Announcement',
    category: 'Poster Design',
    mediaType: 'image',
    src: datamindsInauguration,
    client: 'Bannari Amman Institute of Technology · Dept. of AI & DS',
    description:
      'Official inauguration ceremony poster for the AIDS DATAMINDS Association featuring keynote speaker Mr. Ganesh (Director, C3 Tech, Coimbatore), venue details, and the custom DATAMINDS crest.',
    surface: 'light',
    badge: 'Client Work',
    featured: true,
  },
  {
    id: 'tervpro-hiring-poster',
    title: 'TervPro Chennai — Hiring Campaign',
    subtitle: 'Recruitment Poster Design',
    category: 'Poster Design',
    mediaType: 'image',
    src: tervproHiring,
    client: 'TervPro · Chennai',
    description:
      'Corporate recruitment poster crafted for TervPro (Chennai) to advertise open creative roles — Content Manager, Graphic Designer, and Copywriter — with bold purple-and-charcoal visual hierarchy and clear application details.',
    surface: 'light',
    badge: 'Client Work',
    featured: true,
  },
  {
    id: 'ooty-roadtrip-collage',
    title: 'Ooty Road Trip — Visual Collage',
    subtitle: 'Instagram Travel Story',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: ootyCollage,
    client: 'Instagram · Travel Aesthetics',
    description:
      'Six-frame editorial travel collage capturing a Nilgiris drive through Ooty — forest canopies, café stops, hillside tracks, and misty mountain streams — anchored with hand-scripted golden typography.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'moddys-cafe-post',
    title: "Moddy's Café — Lifestyle Feature",
    subtitle: 'Instagram Food & Café Post',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: moddysCafe,
    client: "Instagram · Moddy's Ooty",
    description:
      "Warm polaroid-framed café post showcasing artisanal hot chocolate, latte art, and chocolate cake at Moddy's with soft drop shadows and custom brown script branding.",
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'travel-diaries-lovedale',
    title: 'Travel Diaries — Lovedale & Hills',
    subtitle: 'Instagram Polaroid Spread',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: travelDiaries,
    client: 'Instagram · Nilgiris Series',
    description:
      'Four-card stacked Polaroid layout highlighting Lovedale station, hillside chai moments, pine canopies, and green valley streams layered over a scenic mountain sky backdrop.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'viyugam-2k25-gold',
    title: 'Viyugam 2K25 — Gold Edition',
    subtitle: 'National Level Symposium',
    category: 'Poster Design',
    mediaType: 'image',
    src: viyugamGold,
    client: 'PPG Institute of Technology · Dept. of ECE',
    description:
      'Event poster for Viyugam 2K25 (Electro Sparks) combining technical and non-technical event listings, QR registration, and coordinator details on a dark geometric gold layout.',
    surface: 'dark',
    badge: 'Client Work',
  },
  {
    id: 'viyugam-2k25-blue',
    title: 'Viyugam 2K25 — Cyber Blue',
    subtitle: 'National Level Symposium',
    category: 'Poster Design',
    mediaType: 'image',
    src: viyugamBlue,
    client: 'PPG Institute of Technology · Dept. of ECE',
    description:
      'Alternate sci-fi blue concept poster for Viyugam 2K25 (Electro Sparks), featuring glowing HUD rings, QR code registration, and a metallic fee emblem.',
    surface: 'dark',
    badge: 'Client Work',
  },
  {
    id: 'onam-festival-poster',
    title: 'Onam Festival Celebration',
    subtitle: 'Cultural Event Poster',
    category: 'Poster Design',
    mediaType: 'image',
    src: onamPoster,
    client: 'PPG Institute of Technology',
    description:
      'Festive event poster celebrating Onam Festival (Thursday, 4 September), blending traditional Kerala art motifs, illustrated performers, and patron credits.',
    surface: 'light',
    badge: 'Client Work',
  },
  {
    id: 'bvls-illam-invitation',
    title: 'BVLS Illam — Housewarming',
    subtitle: 'Tamil Cultural Invitation',
    category: 'Invitation Design',
    mediaType: 'image',
    src: bvlsInvitation,
    client: 'BVLS Illam · Karamadai',
    description:
      'Traditional Tamil housewarming invitation featuring marigold garland borders, Lord Ganesha artwork, event schedule typography, and a scannable location QR code.',
    surface: 'light',
    badge: 'Client Work',
  },
  {
    id: 'rg-paper-bags-card',
    title: 'RG Paper Bags — Business Card',
    subtitle: 'Visiting Card Design',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: rgCard,
    client: 'RG Paper Bags · Karamadai',
    description:
      'Modern split-layout visiting card pairing crisp white and charcoal panels with golden yellow contact icons and curved divider accents.',
    surface: 'light',
    badge: 'Client Work',
  },
  {
    id: 'rg-paper-bags-logo',
    title: 'RG Paper Bags — Monogram',
    subtitle: 'Brand Identity & Back Card',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: rgLogo,
    client: 'RG Paper Bags · Karamadai',
    description:
      'Minimal serif interlocking RG monogram designed for the reverse side of the RG Paper Bags visiting card and brand identity.',
    surface: 'light',
    badge: 'Client Work',
  },
  {
    id: 'gk-monogram-logo',
    title: 'GK Monogram Logo',
    subtitle: 'Emblem Logo Design',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: gkLogo,
    client: 'GK · Client Brand Identity',
    description:
      'Metallic interlocking GK monogram framed by dual-tone red and blue orbital arcs with a geometric star accent.',
    surface: 'light',
    badge: 'Client Work',
  },
  {
    id: 'rovex-emblem-logo',
    title: 'ROVEX Emblem Logo',
    subtitle: 'Sticker & Brand Mark',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: rovexLogo,
    client: 'ROVEX · Client Brand Mark',
    description:
      'Bold monochrome circular emblem combining arched ROVEX display lettering with a stylized classic scooter front silhouette.',
    surface: 'light',
    badge: 'Client Work',
  },
]
