// --- REALISTIC JAPANDI & SCANDINAVIAN FURNITURE COLLECTION (12 PIECES) ---
const PRODUCTS = [
  {
    id: 'p1',
    name: 'Komorebi Bouclé 3-Seater Sofa',
    category: 'sofas',
    categoryName: 'Sofas',
    price: 2450,
    rating: 4.9,
    reviewsCount: 38,
    inStock: true,
    tag: 'Best Seller',
    primaryImg: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Deep, cloud-like seating wrapped in tactile organic Italian wool bouclé with a solid white oak plinth.',
    fullDesc: 'Designed to cultivate stillness, the Komorebi Sofa pairs low-slung Scandinavian proportions with Japanese minimalism. Crafted with pocket-coil springs, feather-down layering, and an FSC-certified kiln-dried European oak frame.',
    materials: 'Heavyweight Italian wool-blend bouclé (45,000 Martindale rubs), Solid White Oak, Pocket Coil Core, Ethically Sourced Goose Feather.',
    dimensions: 'W: 230cm × D: 105cm × H: 72cm (Seat Height: 42cm)',
    weight: '68 kg'
  },
  {
    id: 'p2',
    name: 'Asahi Curved Walnut Lounge Chair',
    category: 'chairs',
    categoryName: 'Lounge Chairs',
    price: 1180,
    rating: 5.0,
    reviewsCount: 24,
    inStock: true,
    tag: 'New Design',
    primaryImg: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1580481072645-022f9a6d8310?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580481072645-022f9a6d8310?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Enveloping cocoon lounge chair upholstered in warm oat Belgian linen with steam-bent walnut legs.',
    fullDesc: 'The Asahi Chair invites quiet moments of reading and morning coffee. Its gently sculpted backrest offers ergonomic lumbar support while maintaining a warm, airy silhouette.',
    materials: '70% Belgian Linen / 30% Cotton, Steam-bent American Walnut frame, High-resilience plant-based foam.',
    dimensions: 'W: 84cm × D: 88cm × H: 76cm (Seat Height: 41cm)',
    weight: '22 kg'
  },
  {
    id: 'p3',
    name: 'Norden Solid White Oak Dining Table',
    category: 'tables',
    categoryName: 'Dining Tables',
    price: 1890,
    rating: 4.8,
    reviewsCount: 19,
    inStock: true,
    tag: 'Handcrafted',
    primaryImg: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Generous 6-to-8 seater dining table with chamfered bullnose edges and hand-rubbed matte hardwax oil.',
    fullDesc: 'Gather around authentic solid timber. Each Norden dining table highlights the natural cathedral grain of sustainably harvested European White Oak, finished with zero-VOC natural hardwax oil.',
    materials: '100% Solid European White Oak, Rubio Monocoat Natural Matte Hardwax-Oil.',
    dimensions: 'L: 220cm × W: 95cm × H: 75cm (Tabletop thickness: 3.5cm)',
    weight: '62 kg'
  },
  {
    id: 'p4',
    name: 'Zenith Low-Profile Ash Platform Bed',
    category: 'beds',
    categoryName: 'Beds',
    price: 2100,
    rating: 4.9,
    reviewsCount: 42,
    inStock: true,
    tag: 'Rest Essential',
    primaryImg: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Grounded solid ash wood frame with a removable sand-linen cushioned headboard and silent mortise joinery.',
    fullDesc: 'Transform your bedroom into a soothing sanctuary. The Zenith Bed uses traditional Japanese mortise-and-tenon joinery to eliminate creaks, paired with recessed legs for a gentle floating effect.',
    materials: 'Solid European White Ash, Removable Sand Linen Headboard Cover, Solid Birch Slat System.',
    dimensions: 'Queen: L: 218cm × W: 168cm × H: 90cm (Frame height: 24cm)',
    weight: '74 kg'
  },
  {
    id: 'p5',
    name: 'Wabi Hand-Thrown Stoneware Pendant',
    category: 'lighting',
    categoryName: 'Lighting',
    price: 360,
    rating: 4.7,
    reviewsCount: 15,
    inStock: true,
    tag: 'Artisan',
    primaryImg: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Wheel-thrown unglazed stoneware shade with a warm cream glazed interior for soft golden pools of light.',
    fullDesc: 'Each Wabi pendant light is individually thrown by ceramic artisans. The raw speckled clay exterior contrasts with a satin-glazed inner dome that casts a warm 2700K glow over dining tables or bedside corners.',
    materials: 'High-fire Speckled Stoneware Clay, Brushed Brass Canopy, 2m Twisted Linen Cord (E27 Bulb included).',
    dimensions: 'Diameter: 34cm × Height: 22cm',
    weight: '3.2 kg'
  },
  {
    id: 'p6',
    name: 'Tivoli Honed Travertine Coffee Table',
    category: 'tables',
    categoryName: 'Tables',
    price: 980,
    rating: 4.9,
    reviewsCount: 29,
    inStock: true,
    tag: 'Natural Stone',
    primaryImg: 'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Monolithic Italian vein-cut travertine table with naturally occurring organic pores and soft rounded corners.',
    fullDesc: 'Quarried in Tivoli, Italy, each table celebrates subtle ivory and warm sand veining. Honed to a velvety matte touch and sealed with breathable stone protection against tea and coffee rings.',
    materials: '100% Solid Italian Vein-Cut Roman Travertine.',
    dimensions: 'L: 110cm × W: 70cm × H: 32cm',
    weight: '48 kg'
  },
  {
    id: 'p7',
    name: 'Solace Woven Wool Entry Bench',
    category: 'chairs',
    categoryName: 'Chairs',
    price: 640,
    rating: 4.8,
    reviewsCount: 11,
    inStock: true,
    tag: 'Versatile',
    primaryImg: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Slim, multi-purpose bedroom or hallway bench wrapped in undyed New Zealand wool.',
    fullDesc: 'An understated anchor for quiet spaces. Place it at the foot of your bed for folded throws, or in an entryway to pause and unlace your shoes.',
    materials: '100% Undyed New Zealand Wool Upholstery, Solid FSC Ash Legs.',
    dimensions: 'W: 130cm × D: 45cm × H: 44cm',
    weight: '14 kg'
  },
  {
    id: 'p8',
    name: 'Terracotta Amphora Sculptural Vessel',
    category: 'decor',
    categoryName: 'Decor',
    price: 190,
    rating: 4.9,
    reviewsCount: 56,
    inStock: true,
    tag: 'Hand Crafted',
    primaryImg: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Earthy matte terracotta clay vase with waterproof glazed interior for dried branches or fresh stems.',
    fullDesc: 'Inspired by ancient Mediterranean vessels, its warm burnt-sienna tone brings instant organic warmth to oak sideboards, coffee tables, or sunlit windowsills.',
    materials: 'High-fire Terracotta Earthenware, Waterproof Clear Interior Glaze.',
    dimensions: 'Diameter: 22cm × Height: 38cm',
    weight: '2.8 kg'
  },
  {
    id: 'p9',
    name: 'Akari Mulberry Paper Floor Lantern',
    category: 'lighting',
    categoryName: 'Lighting',
    price: 420,
    rating: 4.9,
    reviewsCount: 33,
    inStock: true,
    tag: 'Cozy Glow',
    primaryImg: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Handcrafted mulberry washi paper lantern on slender blackened steel legs that turns harsh light into candlelight.',
    fullDesc: 'Inspired by traditional Gifu paper lanterns, the Akari Floor Lamp filters light through fibrous kozo mulberry paper, eliminating glare and wrapping evening rooms in a warm amber embrace.',
    materials: 'Handmade Mulberry Washi Paper, Bamboo Ribbing, Powder-coated Matte Steel Legs, Foot Dimmer Switch.',
    dimensions: 'Diameter: 42cm × Height: 125cm',
    weight: '2.4 kg'
  },
  {
    id: 'p10',
    name: 'Kanso Slatted Walnut Media Sideboard',
    category: 'tables',
    categoryName: 'Tables',
    price: 1650,
    rating: 4.8,
    reviewsCount: 17,
    inStock: true,
    tag: 'Storage',
    primaryImg: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Tambour sliding-door credenza in warm oiled walnut with hidden cable routing and adjustable shelves.',
    fullDesc: 'Clutter is the enemy of calm. The Kanso Sideboard conceals books, vinyl records, and media devices behind whisper-quiet slatted tambour doors that glide smoothly around curved corners.',
    materials: 'Solid American Walnut & Walnut Veneer over Birch Core, Soft-close Brass Hardware.',
    dimensions: 'W: 180cm × D: 45cm × H: 68cm',
    weight: '54 kg'
  },
  {
    id: 'p11',
    name: 'Yuka Hand-Braided Jute & Wool Rug',
    category: 'decor',
    categoryName: 'Decor',
    price: 540,
    rating: 4.8,
    reviewsCount: 41,
    inStock: true,
    tag: 'Tactile Soft',
    primaryImg: 'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Chunky, underfoot-cushioning flatweave rug blending golden raw jute with unbleached merino wool.',
    fullDesc: 'Unlike coarse traditional jute, Yuka interweaves soft merino wool loops into braided plant fibers—creating an inviting, warm foundation for bare feet beside the bed or under a sofa.',
    materials: '60% Unbleached Merino Wool, 40% Sustainably Harvested Bengal Jute, Organic Cotton Backing.',
    dimensions: 'W: 200cm × L: 300cm (Pile thickness: 1.8cm)',
    weight: '19 kg'
  },
  {
    id: 'p12',
    name: 'Sora Pebble Bouclé Ottoman Pouf',
    category: 'sofas',
    categoryName: 'Sofas',
    price: 490,
    rating: 4.9,
    reviewsCount: 27,
    inStock: true,
    tag: 'Modular',
    primaryImg: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1200&q=80',
    hoverImg: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1200&q=80'
    ],
    shortDesc: 'Organic river-stone shaped footstool and extra seat upholstered in oatmeal sheep-wool bouclé.',
    fullDesc: 'Lightweight enough to pull beside any armchair yet firm enough to hold a wooden tea tray, the Sora Pouf softens sharp room corners with its gentle pebble silhouette.',
    materials: 'Oatmeal Wool Bouclé, Kiln-dried Pine Internal Frame, High-density Layered Cushioning.',
    dimensions: 'W: 78cm × D: 64cm × H: 40cm',
    weight: '11 kg'
  }
];

const CATEGORIES = [
  { id: 'all', name: 'All Products', count: PRODUCTS.length },
  { id: 'sofas', name: 'Sofas & Poufs', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80' },
  { id: 'chairs', name: 'Chairs & Loungers', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80' },
  { id: 'tables', name: 'Tables & Sideboards', image: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=600&q=80' },
  { id: 'beds', name: 'Beds & Bedrooms', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80' },
  { id: 'lighting', name: 'Muted Lighting', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80' },
  { id: 'decor', name: 'Rugs & Decor', image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=600&q=80' }
];

// --- CURRENCIES ---
const CURRENCIES = [
  { code: 'USD', flag: '🇺🇸', name: 'US Dollar', locale: 'en-US' },
  { code: 'EUR', flag: '🇪🇺', name: 'Euro', locale: 'de-DE' },
  { code: 'KRW', flag: '🇰🇷', name: 'Korean Won', locale: 'ko-KR' },
  { code: 'RUB', flag: '🇷🇺', name: 'Russian Ruble', locale: 'ru-RU' },
  { code: 'GBP', flag: '🇬🇧', name: 'British Pound', locale: 'en-GB' },
  { code: 'JPY', flag: '🇯🇵', name: 'Japanese Yen', locale: 'ja-JP' },
];
const FALLBACK_RATES = { USD: 1, EUR: 0.86, KRW: 1450, RUB: 80, GBP: 0.76, JPY: 155 };
const FREE_DELIVERY_USD = 1500;

// --- PRODUCT TRAITS (Style Quiz) ---
const PRODUCT_TRAITS = {
  p1: { rooms: ['living'], moods: ['warm'], mats: ['fabric', 'wood'] },
  p2: { rooms: ['living', 'bedroom'], moods: ['warm', 'sculpt'], mats: ['fabric', 'wood'] },
  p3: { rooms: ['dining'], moods: ['earthy', 'airy'], mats: ['wood'] },
  p4: { rooms: ['bedroom'], moods: ['airy', 'warm'], mats: ['wood', 'fabric'] },
  p5: { rooms: ['living', 'bedroom', 'dining'], moods: ['warm', 'sculpt'], mats: ['stone'] },
  p6: { rooms: ['living'], moods: ['earthy', 'sculpt'], mats: ['stone'] },
  p7: { rooms: ['bedroom', 'living'], moods: ['airy', 'earthy'], mats: ['fabric', 'wood'] },
  p8: { rooms: ['living', 'dining', 'bedroom'], moods: ['earthy', 'sculpt'], mats: ['stone'] },
  p9: { rooms: ['living', 'bedroom'], moods: ['warm', 'airy'], mats: ['wood'] },
  p10: { rooms: ['living', 'dining'], moods: ['earthy', 'sculpt'], mats: ['wood'] },
  p11: { rooms: ['living', 'bedroom'], moods: ['warm', 'earthy'], mats: ['fabric'] },
  p12: { rooms: ['living', 'bedroom'], moods: ['warm', 'sculpt'], mats: ['fabric'] },
};

// --- FLOOR FOOTPRINTS IN CM (Room Planner) ---
const FOOTPRINTS = {
  p1: { w: 230, d: 105, place: 'wall', need: 90, hint: 'in front of the sofa' },
  p2: { w: 84, d: 88, place: 'wall', need: 80, hint: 'in front of the chair' },
  p3: { w: 220, d: 95, place: 'center', need: 90, hint: 'around the table for chairs' },
  p4: { w: 168, d: 218, place: 'bed', need: 60, hint: 'on each side of the bed' },
  p6: { w: 110, d: 70, place: 'center', need: 60, hint: 'around the table' },
  p7: { w: 130, d: 45, place: 'wall', need: 90, hint: 'in front of the bench' },
  p10: { w: 180, d: 45, place: 'wall', need: 75, hint: 'in front of the sideboard' },
  p11: { w: 300, d: 200, place: 'center', need: 30, hint: 'around the rug border' },
  p12: { w: 78, d: 64, place: 'center', need: 50, hint: 'around the pouf' },
};

// --- WEATHER HELPERS ---
function describeWeather(code, isDay = 1) {
  if (code === 0) return { label: isDay ? 'Clear sky' : 'Clear night', icon: isDay ? '☀️' : '🌙', kind: 'clear' };
  if (code === 1) return { label: 'Mostly clear', icon: isDay ? '🌤️' : '🌙', kind: 'clear' };
  if (code === 2) return { label: 'Partly cloudy', icon: '⛅', kind: 'cloud' };
  if (code === 3) return { label: 'Overcast', icon: '☁️', kind: 'cloud' };
  if (code === 45 || code === 48) return { label: 'Foggy', icon: '🌫️', kind: 'fog' };
  if (code >= 51 && code <= 57) return { label: 'Drizzle', icon: '🌦️', kind: 'rain' };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { label: 'Rain', icon: '🌧️', kind: 'rain' };
  if ((code >= 71 && code <= 77) || (code === 85 || code === 86)) return { label: 'Snow', icon: '❄️', kind: 'snow' };
  if (code >= 95) return { label: 'Thunderstorm', icon: '⛈️', kind: 'storm' };
  return { label: 'Mild', icon: '🌥️', kind: 'cloud' };
}

function cozyAdvice({ feelsC, code, isDay }) {
  const { kind } = describeWeather(code, isDay);
  let score = 50 + (18 - feelsC) * 2.2;
  if (kind === 'rain' || kind === 'storm') score += 18;
  if (kind === 'snow') score += 22;
  if (kind === 'fog') score += 10;
  if (!isDay) score += 8;
  if (kind === 'clear' && feelsC > 22) score -= 15;
  score = Math.max(5, Math.min(99, Math.round(score)));

  if (kind === 'snow' || feelsC <= 3)
    return { score, title: 'Wrap-up-and-stay-in weather', ids: ['p1', 'p9', 'p11'],
      text: 'It is properly cold out. Sink into deep wool bouclé, switch on a warm mulberry paper lantern and let the outside world wait.' };
  if (kind === 'rain' || kind === 'storm')
    return { score, title: 'A rainy-day reading nook', ids: ['p2', 'p5', 'p12'],
      text: 'Rain on the window is the best excuse for a soft walnut lounge chair, a warm ceramic pendant and an ottoman to put your feet up.' };
  if (kind === 'fog')
    return { score, title: 'Soft light for a soft-focus day', ids: ['p9', 'p4', 'p1'],
      text: 'Fog makes everything quiet. Layer warm paper lantern light and a calm bedroom corner to match the mood.' };
  if (feelsC >= 27)
    return { score, title: 'Keep it cool and airy', ids: ['p6', 'p3', 'p8'],
      text: 'Hot day. Cool Italian travertine, light oak and a sculptural vessel keep a room feeling fresh.' };
  if (kind === 'clear')
    return { score, title: 'Bright day, gather-around table', ids: ['p3', 'p10', 'p8'],
      text: 'Beautiful light today. Time for a long lunch around solid oak with flowers in a handmade vessel.' };
  return { score, title: 'A calm, in-between kind of day', ids: ['p2', 'p4', 'p9'],
    text: 'Not too hot, not too cold. A good moment to refresh a corner with a quiet chair, a restful bed and soft light.' };
}

const IMG_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#EDE5D8"/><g fill="none" stroke="#C9BBA6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M220 380v-70a40 40 0 0 1 40-40h280a40 40 0 0 1 40 40v70"/><path d="M200 380h400v40H200z"/></g><text x="400" y="480" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="#A99A84">MEBEL</text></svg>'
);

