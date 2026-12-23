import datamindsLogo from '../assets/creative/dataminds-logo.jpg'
import datamindsInauguration from '../assets/creative/dataminds-inauguration-poster.jpg'
import tervproHiring from '../assets/creative/tervpro-hiring-poster.jpg'
import ootyCollage from '../assets/creative/ooty-roadtrip-collage.jpg'
import moddysCafe from '../assets/creative/moddys-cafe-post.jpg'
import travelDiaries from '../assets/creative/travel-diaries-lovedale.jpg'
import munnarTeaHills from '../assets/creative/munnar-tea-hills.jpg'
import yathra2026Edit from '../assets/creative/yathra-2026-edit.jpg'
import graceInGreens from '../assets/creative/grace-in-greens-munnar.jpg'
import peaceMunnar from '../assets/creative/peace-munnar-collage.jpg'
import munnarBusDoodle from '../assets/creative/munnar-bus-morning-doodle.jpg'
import thanjavurThruMyLens from '../assets/creative/thanjavur-thru-my-lens.jpg'
import somedayHomies from '../assets/creative/someday-somewhere-homies.jpg'
import thanjavurSkyPigeons from '../assets/creative/thanjavur-sky-pigeons.jpg'
import thanjavurFilmSunset from '../assets/creative/thanjavur-film-strip-sunset.jpg'
import thanjavurHeritageFilm from '../assets/creative/thanjavur-heritage-film.jpg'
import thanjavurLilyBirds from '../assets/creative/thanjavur-lily-birds-collage.jpg'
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
  loop?: boolean
}

export const creativeCategories: ('All' | CreativeCategory)[] = [
  'All',
  'Branding & Logo',
  'Poster Design',
  'Invitation Design',
  'Instagram & Social',
  'Videos',
]

export const creativeWorks: CreativeWork[] = [
  // ---- PREMIUM LOGO & POSTER DESIGNS ----
  {
    id: 'yj-designs-logo',
    title: 'YJ Designs — Brand Identity',
    subtitle: 'Premium Logo Presentation',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: '/creative/yj-designs-logo.jpg',
    client: 'YJ Designs · Brand Identity',
    description:
      'Minimal premium monogram where Y and J form a pen nib in negative space, presented on a dark luxury brand-identity layout with business card mockup.',
    surface: 'dark',
    badge: 'Premium Design',
    featured: true,
  },
  {
    id: 'velvet-glow-logo',
    title: 'Velvet Glow — Salon Logo',
    subtitle: 'Premium Brand Identity',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: '/creative/velvet-glow-logo.jpg',
    client: 'Velvet Glow · Salon & Spa',
    description:
      'Elegant gold monogram with a hidden leaf and scissors in the negative space, presented in a maroon and gold luxury identity layout.',
    surface: 'dark',
    badge: 'Premium Design',
    featured: true,
  },
  {
    id: 'kaapi-kadai-logo',
    title: 'Kaapi Kadai — Café Logo',
    subtitle: 'Premium Brand Identity',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: '/creative/kaapi-kadai-logo.jpg',
    client: 'Kaapi Kadai · Café',
    description:
      'Clever K monogram forming a coffee cup with rising steam, presented on a warm cream and brown premium identity layout.',
    surface: 'light',
    badge: 'Premium Design',
    featured: true,
  },
  {
    id: 'aroma-logo',
    title: 'Aroma — Biryani House Logo',
    subtitle: 'Premium Brand Identity',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: '/creative/aroma-logo.jpg',
    client: 'Aroma · Biryani House',
    description:
      'Gold A monogram holding a flame in its negative space, presented on a black luxury identity layout with menu card mockup.',
    surface: 'dark',
    badge: 'Premium Design',
    featured: true,
  },
  {
    id: 'swarna-logo',
    title: 'Swarna — Jewellery Logo',
    subtitle: 'Premium Brand Identity',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: '/creative/swarna-logo.jpg',
    client: 'Swarna · Jewellery',
    description:
      'Flowing gold S curve forming a faceted diamond, presented on a deep emerald premium identity layout.',
    surface: 'dark',
    badge: 'Premium Design',
    featured: true,
  },
  {
    id: 'velvet-glow-poster',
    title: 'Velvet Glow — Offer Poster',
    subtitle: 'Logo-Matched Poster Design',
    category: 'Poster Design',
    mediaType: 'image',
    src: '/creative/velvet-glow-poster.jpg',
    client: 'Velvet Glow · Salon & Spa',
    description:
      'Premium salon offer poster carrying the Velvet Glow logo and maroon-gold identity through the full layout.',
    surface: 'dark',
    badge: 'Premium Design',
    featured: true,
  },
  {
    id: 'kaapi-kadai-poster',
    title: 'Kaapi Kadai — Café Poster',
    subtitle: 'Logo-Matched Poster Design',
    category: 'Poster Design',
    mediaType: 'image',
    src: '/creative/kaapi-kadai-poster.jpg',
    client: 'Kaapi Kadai · Café',
    description:
      'Warm café combo poster carrying the Kaapi Kadai logo and cream-brown identity through the full layout.',
    surface: 'light',
    badge: 'Premium Design',
    featured: true,
  },
  {
    id: 'aroma-poster',
    title: 'Aroma — Biryani Poster',
    subtitle: 'Logo-Matched Poster Design',
    category: 'Poster Design',
    mediaType: 'image',
    src: '/creative/aroma-poster.jpg',
    client: 'Aroma · Biryani House',
    description:
      'Premium biryani poster carrying the Aroma flame logo and black-gold identity through the full layout.',
    surface: 'dark',
    badge: 'Premium Design',
    featured: true,
  },
  {
    id: 'swarna-poster',
    title: 'Swarna — Jewellery Poster',
    subtitle: 'Logo-Matched Poster Design',
    category: 'Poster Design',
    mediaType: 'image',
    src: '/creative/swarna-poster.jpg',
    client: 'Swarna · Jewellery',
    description:
      'Festive jewellery collection poster carrying the Swarna logo and emerald-gold identity through the full layout.',
    surface: 'dark',
    badge: 'Premium Design',
    featured: true,
  },

  // ---- CLIENT BRANDING & POSTERS ----
  {
    id: 'dataminds-logo',
    title: 'DATAMINDS — Department Logo',
    subtitle: 'Official Inauguration Identity',
    category: 'Branding & Logo',
    mediaType: 'image',
    src: datamindsLogo,
    client: 'Bannari Amman Institute of Technology · Dept. of AI & DS',
    description:
      'Original emblem logo designed for the inauguration of the DATAMINDS Association (Department of Artificial Intelligence and Data Science) at Bannari Amman Institute of Technology.',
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
      'Corporate recruitment poster crafted for TervPro (Chennai) to advertise open creative roles — Content Manager, Graphic Designer, and Copywriter — with bold purple visual hierarchy and clear application details.',
    surface: 'light',
    badge: 'Client Work',
    featured: true,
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
  {
    id: 'client-instagram-gif-edit',
    title: 'Animated Instagram Post — GIF Edit',
    subtitle: 'Client Social Media Motion Creative',
    category: 'Instagram & Social',
    mediaType: 'video',
    src: '/videos/client-gif-edit.mp4',
    client: 'Client · Instagram Post',
    description:
      'Smooth looping GIF-style motion graphic edited for a client Instagram post (3:4 vertical format), built to grab attention seamlessly in the feed.',
    surface: 'light',
    badge: 'Client Work',
    featured: true,
    loop: true,
  },

  // ---- VIDEO REELS & EDITS ----
  {
    id: 'tervpro-hiring-video',
    title: 'TervPro Chennai — Hiring Promo Video',
    subtitle: 'Client Recruitment Motion Reel',
    category: 'Videos',
    mediaType: 'video',
    src: '/videos/tervpro-hiring-video.mp4',
    client: 'TervPro · Chennai',
    description:
      'Promotional hiring video created for TervPro (Chennai) to announce open roles and attract creative talent across social media.',
    surface: 'dark',
    badge: 'Client Work',
    featured: true,
  },
  {
    id: 'video-reel-01',
    title: 'Travel Reel Edit — 01',
    subtitle: 'Cinematic Short-Form Video',
    category: 'Videos',
    mediaType: 'video',
    src: '/videos/reel-01.mp4',
    client: 'Video Editing & Color Grading',
    description:
      'Short-form cinematic travel reel edited with rhythmic cuts, smooth transitions, and balanced color grading for social media.',
    surface: 'dark',
    badge: 'Video Reel',
  },
  {
    id: 'video-reel-02',
    title: 'Travel Reel Edit — 02',
    subtitle: 'Visual Storytelling Edit',
    category: 'Videos',
    mediaType: 'video',
    src: '/videos/reel-02.mp4',
    client: 'Video Editing & Motion Cuts',
    description:
      'Atmospheric vertical reel highlighting scenic moments and candid motion shots paced for Instagram Reels.',
    surface: 'dark',
    badge: 'Video Reel',
  },
  {
    id: 'video-reel-03',
    title: 'Travel Reel Edit — 03',
    subtitle: 'Highlight Montage',
    category: 'Videos',
    mediaType: 'video',
    src: '/videos/reel-03.mp4',
    client: 'Videography & Post-Production',
    description:
      'Dynamic montage edit capturing location transitions, framing variety, and crisp visual storytelling.',
    surface: 'dark',
    badge: 'Video Reel',
  },

  // ---- INSTAGRAM & SOCIAL CREATIVES ----
  {
    id: 'ooty-roadtrip-collage',
    title: 'Ooty Road Trip — Visual Collage',
    subtitle: 'Instagram Travel Story',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: ootyCollage,
    client: 'Instagram · Travel Aesthetics',
    description:
      'Six-frame editorial travel collage capturing a Nilgiris drive through Ooty anchored with hand-scripted golden typography.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'munnar-tea-hills',
    title: 'Munnar — Tea Hills Edition',
    subtitle: 'Instagram Poster Edit',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: munnarTeaHills,
    client: 'Instagram · Munnar Series',
    description:
      'Vibrant travel poster combining Malayalam calligraphy, directional highway signboards, lush tea plantations, and layered cutout portraiture.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'yathra-2026-edit',
    title: 'Yathra 2026 — Swirl Edit',
    subtitle: 'Conceptual Color-Splash Post',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: yathra2026Edit,
    client: 'Instagram · Editorial Series',
    description:
      'Artistic monochrome-to-color split edit framed with swirl sky textures, Malayalam Yathra lettering, and minimal travel poetry.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'grace-in-greens-munnar',
    title: 'Grace in Greens — Journal',
    subtitle: 'Scrapbook Travel Edit',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: graceInGreens,
    client: 'Instagram · Munnar Series',
    description:
      'Torn-paper journal aesthetic layering a map backdrop, floral cutouts, elevation compass phone mockup, and custom green typography.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'peace-munnar-collage',
    title: 'Peace — Falls & Jeep Escape',
    subtitle: 'Split-Frame Travel Poster',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: peaceMunnar,
    client: 'Instagram · Munnar Series',
    description:
      'Clean dual-panel composition pairing misty waterfalls and an off-road hill jeep with vertical typography and a daisy accent.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'munnar-bus-morning-doodle',
    title: 'Munnar Morning — Doodle Story',
    subtitle: 'Illustrated Food & Road Collage',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: munnarBusDoodle,
    client: 'Instagram · Lifestyle Series',
    description:
      'Playful illustrated story blending a misty KSRTC hill bus shot with hand-doodled chai, grilled corn, and breakfast vignettes.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'thanjavur-thru-my-lens',
    title: 'Thanjavur — Thru My Lens',
    subtitle: 'Heritage Script Poster',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: thanjavurThruMyLens,
    client: 'Instagram · Heritage Series',
    description:
      'Dramatic twilight shot of Brihadeeswarar Temple paired with flowing white brush script, lotus accents, and portrait layering.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'someday-somewhere-homies',
    title: 'Someday Somewhere — Crew',
    subtitle: 'Group Travel Poster',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: somedayHomies,
    client: 'Instagram · Friendship Series',
    description:
      'Misty hilltop group portrait finished with tall condensed display lettering, handwritten subtitle, and balanced atmospheric toning.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'thanjavur-sky-pigeons',
    title: 'Thanjavur — Sky & Flight',
    subtitle: 'Surreal Collage Edit',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: thanjavurSkyPigeons,
    client: 'Instagram · Heritage Series',
    description:
      'Dreamy double-canvas composition suspending temple architecture against deep blue clouds with motion-blurred pigeons in flight.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'thanjavur-film-strip-sunset',
    title: 'Thanjavur — Film Strip Sunset',
    subtitle: '35mm Collage Spread',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: thanjavurFilmSunset,
    client: 'Instagram · Heritage Series',
    description:
      'Warm orange swirl backdrop crossed by diagonal 35mm film strips mixing monochrome and golden-hour temple frames.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'thanjavur-heritage-film',
    title: 'Thanjavur — Golden Heritage',
    subtitle: 'Traditional Portrait Collage',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: thanjavurHeritageFilm,
    client: 'Instagram · Heritage Series',
    description:
      'Layered temple silhouette blended with a 35mm film strip, lotus stems, sunflower detail, and drifting doves.',
    surface: 'light',
    badge: 'Instagram',
  },
  {
    id: 'thanjavur-lily-birds-collage',
    title: 'Thanjavur — Lily & Wings',
    subtitle: 'Moodboard Photo Collage',
    category: 'Instagram & Social',
    mediaType: 'image',
    src: thanjavurLilyBirds,
    client: 'Instagram · Heritage Series',
    description:
      'Editorial moodboard combining candid temple portraits, yellow water lilies, Brihadeeswarar gopuram, and soaring white birds.',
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
      "Warm polaroid-framed café post showcasing artisanal hot chocolate, latte art, and chocolate cake at Moddy's.",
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
      'Four-card stacked Polaroid layout highlighting Lovedale station, hillside chai moments, pine canopies, and valley streams.',
    surface: 'light',
    badge: 'Instagram',
  },
]
