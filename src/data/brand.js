// Images
import lashLuxury from '../assets/lashLuxury.jpg'
import lashTreatment from '../assets/lashTreatment.jpg'
import bracesPink from '../assets/bracesPink.jpg'
import bracesBlue from '../assets/bracesBlue.jpg'
import lashesTray from '../assets/lashesTray.jpg'
import bracesBlack from '../assets/bracesBlack.jpg'
import piercing from '../assets/piercing.jpg'
import waxing from '../assets/waxing.jpg'
import whitening from '../assets/whitening.jpg'
import scalp from '../assets/scalp.jpg'

export const IMAGES = {
  lashLuxury,
  lashTreatment,
  bracesPink,
  bracesBlue,
  lashesTray,
  bracesBlack,
  piercing,
  waxing,
  whitening,
  scalp,
}

export const SERVICES = [
  {
    id: 'lashes',
    name: 'Lash Extensions',
    tagline: 'Soft. Full. Flawless.',
    desc: 'Handcrafted lash sets designed to enhance your natural eye shape. From wispy naturals to dramatic volumes, every set is a work of art.',
    img: lashLuxury,
    imgAlt: lashTreatment,
    accent: '#c49b78',
    detail: 'Classic · Hybrid · Volume · Mega Volume',
    duration: '2-3 hrs',
    icon: '👁️',
  },
  {
    id: 'braces',
    name: 'Fashion Braces',
    tagline: 'Style that smiles back.',
    desc: 'Confidence-boosting fashion braces in multiple colour options. A bold statement that makes every smile completely unforgettable.',
    img: bracesPink,
    imgAlt: bracesBlue,
    accent: '#d4a0b0',
    detail: 'Pink · Blue · Black · Multi-colour',
    duration: '1 hr',
    icon: '✨',
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening',
    tagline: 'Brighter. Whiter. Bolder.',
    desc: 'Professional-grade LED whitening treatments that deliver visible results in a single session. Leave with a smile that commands every room.',
    img: whitening,
    imgAlt: bracesBlack,
    accent: '#b8c4cc',
    detail: 'LED whitening · Same-day results · Safe and effective',
    duration: '45 min',
    icon: '🦷',
  },
  {
    id: 'waxing',
    name: 'Body Waxing',
    tagline: 'Smooth skin, effortlessly.',
    desc: 'Say goodbye to razors for good. Our precision waxing services leave your skin silky smooth and hair-free for weeks at a time.',
    img: waxing,
    imgAlt: lashesTray,
    accent: '#c4a882',
    detail: 'Full body · Bikini · Underarm · Legs · Brazilian',
    duration: '30-60 min',
    icon: '🌸',
  },
  {
    id: 'piercing',
    name: 'Piercing',
    tagline: 'Small spot. Big attitude.',
    desc: 'Safe, professional piercing services with premium jewellery. Express yourself with rook, lobe, helix, belly and more.',
    img: piercing,
    imgAlt: lashTreatment,
    accent: '#a8bbc4',
    detail: 'Ear · Nose · Rook · Helix · Belly · Cartilage',
    duration: '15-30 min',
    icon: '💎',
  },
  {
    id: 'scalp',
    name: 'Scalp Treatment',
    tagline: 'Healthy roots. Radiant glow.',
    desc: 'Deep scalp cleansing and polishing treatments that restore balance, eliminate buildup, and promote visibly healthier hair growth.',
    img: scalp,
    imgAlt: lashesTray,
    accent: '#9eb5a0',
    detail: 'Scaling · Polishing · Deep cleanse · Growth treatment',
    duration: '1-2 hrs',
    icon: '🌿',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Chiamaka O.',
    service: 'Lash Extensions',
    stars: 5,
    text: "PP Beauty Hub gave me the most beautiful lashes I have ever had. The quality is absolutely unmatched in Lagos. I get compliments literally everywhere I go!",
    location: 'Lekki, Lagos',
  },
  {
    name: 'Temi A.',
    service: 'Fashion Braces',
    stars: 5,
    text: "Got my pink fashion braces done here and I honestly feel like a whole new person. So professional, so clean, and so worth every kobo. Absolutely obsessed!",
    location: 'VI, Lagos',
  },
  {
    name: 'Adaeze N.',
    service: 'Teeth Whitening',
    stars: 5,
    text: "I was so nervous about teeth whitening but the team made me feel completely at ease. The results after just ONE session were absolutely incredible.",
    location: 'Ajah, Lagos',
  },
  {
    name: 'Blessing K.',
    service: 'Body Waxing',
    stars: 5,
    text: "Best waxing experience I have ever had in my life. Clean, precise, and the results last so long. I will never go anywhere else. PP is truly the standard.",
    location: 'Surulere, Lagos',
  },
  {
    name: 'Seun F.',
    service: 'Piercing',
    stars: 5,
    text: "Got my rook piercing here and it was such a smooth experience. Zero pain, beautiful jewellery, and it healed perfectly. These guys are absolute pros!",
    location: 'Ikoyi, Lagos',
  },
]

export const STATS = [
  { num: '500+', label: 'Happy Clients' },
  { num: '1,200+', label: 'Appointments Done' },
  { num: '4.9', label: 'Star Rating' },
  { num: '88.6K', label: 'TikTok Likes' },
]

export const TIKTOK_POSTS = [
  { views: '471.9K', caption: "The world did not end when I started posting my business!", tag: 'Viral' },
  { views: '330.3K', caption: "It is 2026 and you are still shaving? Stop that.", tag: 'Trending' },
  { views: '66.4K', caption: 'POV: You fixed wire fashion braces in Lagos', tag: 'Popular' },
  { views: '26.4K', caption: 'Influencer trusted me with her smile', tag: 'Featured' },
  { views: '6,964', caption: 'Once you start waxing, shaving becomes so frustrating', tag: 'New' },
  { views: '6,464', caption: 'Rook piercing — small spot, BIG attitude', tag: 'New' },
]

export const WA_NUMBER = '2349033070470'
export const WA_LINK = `https://wa.me/${WA_NUMBER}`
export const TIKTOK_LINK = 'https://www.tiktok.com/@pp_beautyhub'
export const IG_LINK = 'https://www.instagram.com/pp_beautyhub'
