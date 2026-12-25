import type {
  Announcement,
  FaqItem,
  Founder,
  PastRide,
  Ride,
  TelemetryStat,
} from '../types'

export const SITE_CONFIG = {
  brandName: 'BIKE MY TRIP',
  city: 'Chennai, Tamil Nadu',
  tagline: "CHENNAI'S MOTORCYCLE RIDING COMMUNITY — 155cc to 650cc. Any Style. One Pack.",
  email: 'admin@bikemytrip.in',
  upiId: 'bikemytrip.chn@okaxis',
  upiPayeeName: 'Bike My Trip Chennai',
  instagramHandle: '@bikemytrip.chennai',
  youtubeHandle: 'Bike My Trip CHN',
  coordinates: '13.0827° N, 80.2707° E',
  seasonLabel: 'SEASON 2026 // CHENNAI CHAPTER',
  urgentBanner: {
    active: true,
    badge: 'LIVE NOTICE',
    message:
      'SUNDAY RIDE LIVE: BMT Sunrise Riders Meet — Dec 27, 2026 to Ennore Thazankuppam Rock Beach. Free ride (155cc–650cc). Register now to unlock the WhatsApp group.',
    ctaLabel: 'View Briefing',
    targetId: 'announcements',
  },
} as const

// Single-source-of-truth telemetry bar metrics
export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'Active Riders',
    value: '20+',
    sublabel: 'Verified Chennai Pack',
    accent: true,
  },
  {
    label: 'Rides Completed',
    value: '2',
    sublabel: 'Zero Major Incidents',
  },
  {
    label: 'Cumulative KM',
    value: '1K',
    sublabel: 'Coast, Ghats & Highways',
  },
  {
    label: 'Eligible Bikes',
    value: '155–650cc',
    sublabel: 'Any Style. One Pack.',
    accent: true,
  },
]

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-01',
    date: '22 DEC 2026',
    category: 'Ride Update',
    title: 'ECR Dawn Run Flag-Off Shifted to 05:15 AM',
    summary:
      'Assembly begins 04:45 AM at Sholinganallur OMR–ECR Junction (opposite Doll House). Briefing mandatory at 05:00 AM sharp — late joiners tail the sweep.',
    urgent: true,
    tag: 'BMT-069',
  },
  {
    id: 'ann-02',
    date: '20 DEC 2026',
    category: 'Weather',
    title: 'Northeast Monsoon Mist Advisory: ECR & Yelagiri',
    summary:
      'Light coastal drizzle possible between Kovalam and Mahabalipuram before 07:00 AM. Carry clear visors, rain liners, and check tire tread depth prior to rollout.',
    tag: 'METEO',
  },
  {
    id: 'ann-03',
    date: '14 DEC 2026',
    category: 'Safety',
    title: 'Updated Riding Gear Policy for All 2027 Overnight Rides',
    summary:
      'All overnight stay rides now require CE Level 2 back armor, ankle-length riding boots, and a working rear tail-light check during morning scrutineering.',
    tag: 'PROTOCOL',
  },
  {
    id: 'ann-04',
    date: '08 DEC 2026',
    category: 'Event',
    title: 'New Rider Orientation & First-Aid Workshop — Guindy',
    summary:
      'Open coffee meet and group-riding hand signal drill for newly inducted 155cc–650cc riders. Hosted by our three founders with a live puncture-repair demo.',
    tag: 'COMMUNITY',
  },
]

export const FOUNDERS: Founder[] = [
  {
    id: 'surya',
    number: '01',
    name: 'SURYA',
    role: 'Co-Founder & Safety Director',
    bike: 'Kawasaki Versys ',
    engineCc: '300cc',
    kmLogged: '1000+ KM',
    bio: 'The brain behind every Bike My Trip itinerary and the voice of every morning briefing. From mapping sunrise routes and fuel halts to holding the staggered 2×2 pack together on the highway, Surya ensures every rider—whether on a 155cc or a 650cc—rolls out sharp and gets home safe.',
    portrait: '/images/founder-surya.jpg',
    instagram: 'https://www.instagram.com/suryayash07?evlk=ZjltYmY4bnlzeXRs',
    email: 'admin@bikemytrip.in',
  },
  {
    id: 'arjun',
    number: '02',
    name: 'ARJUN',
    role: 'Co-Founder & Lead Marshal',
    bike: 'Suzuki Vstrom',
    engineCc: '250cc',
    kmLogged: '28,500+ KM',
    bio: 'Keeps every Bike My Trip rollout running like clockwork. From locking down ride itineraries and coordinating rider groups to leading the pack from the front as Lead Marshal, Arjun makes sure every stop, timing, and highway stretch stays tight and hassle-free.',
    portrait: '/images/founder-arjun.jpg',
    instagram: 'https://www.instagram.com/nagarjunraja?jplx=MWg2aWNqdGZoczV1MA==',
    email: 'admin@bikemytrip.in',
  },
  {
    id: 'vignesh',
    number: '03',
    name: 'VIGNESH',
    role: 'Co-Founder & Ops / Media',
    bike: 'KTM 390 Adventure',
    engineCc: '373cc',
    kmLogged: '32,200+ KM',
    bio: "Powers the tech and keeps the pack moving on the tarmac. Between managing Bike My Trip's digital platforms, registration flows, and behind-the-scenes systems, Vignesh rides as a Marshal—ensuring every rollout runs smoothly both online and on the highway.",
    portrait: '/images/founder-vignesh.jpg',
    instagram: 'https://www.instagram.com/v_ke_?cnvx=MTJveDEwdTZneDdkbQ%3D%3D&utm_source=qr',
    email: 'admin@bikemytrip.in',
  },
]

// PUBLIC UPCOMING RIDES — Zero WhatsApp URLs live in client-side code!
export const UPCOMING_RIDES: Ride[] = [
  {
    id: 'ecr-dawn-jan-2027',
    code: 'DEP // 069',
    title: 'ECR Coastal Breakfast Run',
    subtitle: 'Free community Sunday rollout to Mahabalipuram',
    date: 'SUN, 03 JAN 2027',
    flagOffTime: '05:15 AM IST',
    route: 'Sholinganallur → Kovalam → Mahabalipuram',
    meetingPoint: 'Sholinganallur Toll Gate (ECR Link)',
    distanceKm: 112,
    durationLabel: 'Half Day (Back by 10:30 AM)',
    difficulty: 'Cruiser Friendly',
    terrain: 'Coastal 4-Lane Tarmac',
    weatherBadge: 'Partly Cloudy · Light Sea Mist',
    weatherTemp: '24°C',
    rideType: 'FREE',
    priceInr: 0,
    totalSlots: 30,
    slotsRemaining: 9,
    status: 'FILLING FAST',
    image: '/images/ride-ecr.jpg',
    highlights: [
      'Staggered 2-by-2 formation briefing',
      'Sunrise halt at Kovalam surf beach turnout',
      'Group South Indian filter coffee & breakfast stop',
    ],
  },
  {
    id: 'yelagiri-stay-jan-2027',
    code: 'DEP // 070',
    title: 'Yelagiri Hills Overnight Stay',
    subtitle: '14 sweeping hairpins, ridge camp stay & campfire briefing',
    date: 'SAT–SUN, 16–17 JAN 2027',
    flagOffTime: '04:30 AM IST',
    route: 'Chennai (Porur) → Vellore → Yelagiri Hills',
    meetingPoint: 'Porur Toll Plaza Service Bay',
    distanceKm: 465,
    durationLabel: '2 Days / 1 Night Stay',
    difficulty: 'Moderate Twisties',
    terrain: 'NH48 Highway + 14 Ghat Hairpins',
    weatherBadge: 'Cool Ridge Fog · Dry Tarmac',
    weatherTemp: '17°C',
    rideType: 'PAID',
    priceInr: 3499,
    fareBreakdown: [
      { label: 'Twin-sharing Hill Estate Stay (1 Night)', amount: 2100 },
      { label: 'Meals (Sat Dinner + Sun Breakfast + Highway Chai)', amount: 950 },
      { label: 'Support Backup, First-Aid & Marshal Logistics', amount: 449 },
    ],
    totalSlots: 20,
    slotsRemaining: 6,
    status: 'OPEN',
    image: '/images/ride-yelagiri.jpg',
    highlights: [
      'Dedicated sweep & tool-kit backup',
      'Evening motorcycle photography session at sunset point',
      'Protected twin-share estate parking for all bikes',
    ],
  },
  {
    id: 'kodaikanal-long-feb-2027',
    code: 'DEP // 071',
    title: 'Kodaikanal Pine Ridge Ride',
    subtitle: 'Flagship long-distance Western Ghats stay expedition',
    date: 'FRI–SUN, 12–14 FEB 2027',
    flagOffTime: '04:00 AM IST',
    route: 'Chennai → Trichy → Dindigul → Kodaikanal',
    meetingPoint: 'Perungalathur Highway Hub',
    distanceKm: 1055,
    durationLabel: '3 Days / 2 Nights Stay',
    difficulty: 'Endurance Touring',
    terrain: 'Expressway + Steep Alpine Ghats',
    weatherBadge: 'Mist Advisory · Cold Night',
    weatherTemp: '11°C',
    rideType: 'PAID',
    priceInr: 6899,
    fareBreakdown: [
      { label: 'Pine Forest Boutique Stay (2 Nights Twin-Share)', amount: 4200 },
      { label: 'Breakfasts, Dinners & Route Refreshments', amount: 1850 },
      { label: 'Support Car, Spare Tubes, First-Aid & Permits', amount: 849 },
    ],
    totalSlots: 16,
    slotsRemaining: 4,
    status: 'FILLING FAST',
    image: '/images/ride-alt2.jpg',
    highlights: [
      'Support vehicle for luggage & emergencies',
      'Vattakanal & Mannavanur sunrise loop',
      'Pre-ride chain lube & brake inspection required',
    ],
  },
  {
    id: 'tada-forest-dec-2026',
    code: 'DEP // 068',
    title: 'Tada Forest Dawn Run',
    subtitle: 'Quick NH16 highway sprint & forest canopy turnaround',
    date: 'SUN, 27 DEC 2026',
    flagOffTime: '05:00 AM IST',
    route: 'Koyambedu → Red Hills → Tada',
    meetingPoint: 'Koyambedu Flyover Bus Bay',
    distanceKm: 182,
    durationLabel: 'Half Day (Back by 11:30 AM)',
    difficulty: 'Cruiser Friendly',
    terrain: 'NH16 + Single-Lane Forest Road',
    weatherBadge: 'Clear · High Visibility',
    weatherTemp: '23°C',
    rideType: 'FREE',
    priceInr: 0,
    totalSlots: 28,
    slotsRemaining: 0,
    status: 'WAITLIST',
    image: '/images/ride-tada.jpg',
    highlights: [
      'Pack at full capacity — waitlist open for cancellations',
      'Early notification if a slot opens before Saturday 6 PM',
    ],
  },
]

/**
 * =========================================================================
 * PAST RIDES ARCHIVE — HOW TO ADD FUTURE RIDES:
 * Simply prepend a new object to the `PAST_RIDES` array below with:
 *   id: unique slug (e.g. 'valparai-dec-2026')
 *   title: short ride name (e.g. 'Valparai 40 Hairpins')
 *   route: 'Start → Destination'
 *   distance: formatted string (e.g. '1,180 KM')
 *   bikes: count string (e.g. '17 Bikes')
 *   date: 'MMM YYYY' (e.g. 'DEC 2026')
 *   image: local path in /public/images/ or verified HTTPS URL
 * Both the infinite parallax marquee AND the "View All Rides" grid
 * automatically pick up every entry added here.
 * =========================================================================
 */
export const PAST_RIDES: PastRide[] = [
  {
    id: 'ecr-dawn-run-nov-2026',
    title: 'ECR Dawn Run',
    route: 'Sholinganallur → Mahabalipuram',
    distance: '110 KM',
    bikes: '28 Bikes',
    date: 'NOV 2026',
    terrain: 'Coastal Tarmac',
    leadMarshal: 'Surya (Speed 400)',
    image: '/images/ride-ecr.jpg',
    story:
      'Twenty-eight bikes rolled out in crisp staggered formation through cool coastal blue hour. Clean sea breeze from Kovalam to Mahabalipuram, zero lane splits, and a long table breakfast overlooking the bay.',
    highlights: ['05:15 AM sharp rollout', 'Zero mechanical drops', 'Mix of 160cc to 650cc bikes'],
    coordinates: '12.6208° N, 80.1945° E',
  },
  {
    id: 'yelagiri-hairpins-oct-2026',
    title: 'Yelagiri Hairpins',
    route: 'Chennai → Yelagiri Hills',
    distance: '460 KM',
    bikes: '19 Bikes',
    date: 'OCT 2026',
    terrain: 'Highway + 14 Hairpins',
    leadMarshal: 'Arjun (Himalayan 450)',
    image: '/images/ride-yelagiri.jpg',
    story:
      'Fourteen clean switchbacks climbed in tight rhythm as morning clouds parted above Tirupattur. Every rider held smooth throttle discipline with a sunset regroup at Punganur ridge.',
    highlights: ['14 numbered hairpin bends', 'Full armor scrutineering passed', 'Twin-share hill stay'],
    coordinates: '12.5795° N, 78.6345° E',
  },
  {
    id: 'tada-waterfalls-sep-2026',
    title: 'Tada Waterfalls Breakfast',
    route: 'Koyambedu → Tada',
    distance: '180 KM',
    bikes: '34 Bikes',
    date: 'SEP 2026',
    terrain: 'NH16 + Forest Strip',
    leadMarshal: 'Vignesh (KTM 390 ADV)',
    image: '/images/ride-tada.jpg',
    story:
      'Our largest breakfast turnout of the season. Thirty-four motorcycles threaded seamlessly from Red Hills into lush Andhra canopy roads before sunrise heat kicked in.',
    highlights: ['34 verified riders', '2-pack staggered split', 'New-rider orientation cohort'],
    coordinates: '13.5917° N, 80.0329° E',
  },
  {
    id: 'yercaud-stay-aug-2026',
    title: 'Yercaud Stay Ride',
    route: 'Chennai → Kodaikanal',
    distance: '1,050 KM',
    bikes: '15 Bikes',
    date: 'AUG 2026',
    terrain: 'Expressway + Misty Ghats',
    leadMarshal: 'Surya & Arjun',
    image: '/images/ride-kodai.jpg',
    story:
      'An endurance-grade monsoon tour cutting through dense mountain fog and pine-lined ridges. Fifteen machines completed the full circuit with support sweep and zero incidents.',
    highlights: ['1,050 KM total telemetry', 'Heavy fog convoy lights drill', 'Estate overnight campfire'],
    coordinates: '10.2381° N, 77.4892° E',
  },
  // Extra archive card using our other verified mountain photo so the marquee feels lush & balanced
  {
    id: 'kolli-ridge-jul-2026',
    title: 'Kolli Cloudline Loop',
    route: 'Chennai → Kolli Hills',
    distance: '720 KM',
    bikes: '16 Bikes',
    date: 'JUL 2026',
    terrain: '70 Hairpin Switchbacks',
    leadMarshal: 'Arjun (Himalayan 450)',
    image: '/images/ride-alt1.jpg',
    story:
      'Overcast cloud decks sitting right across the Eastern Ghats ridge turned every corner of Kolli Hills into pure motorsport theater. Disciplined engine braking all the way back down.',
    highlights: ['70 hairpin climb', 'Wet-surface braking clinic', 'Zero overtaking in bends'],
    coordinates: '11.2485° N, 78.3387° E',
  },
]

export const CODE_PILLARS = [
  {
    index: '01',
    title: 'DISCIPLINE',
    desc: 'Arrive fuelled before briefing. Hold staggered lane position. Respect flag-off times and sweep signals.',
  },
  {
    index: '02',
    title: 'SAFETY',
    desc: 'Full certified armor every single ride. No heroics on public roads, no blind overtaking, zero ego.',
  },
  {
    index: '03',
    title: 'BROTHERHOOD',
    desc: 'One pack leaves, one pack returns. Mechanical drop or fatigue? Nobody rides alone in the dark.',
  },
  {
    index: '04',
    title: 'RESPECT',
    desc: 'Share tarmac calmly with locals, pedestrians, and highway traffic. Leave every ghat cleaner than we found it.',
  },
]

export const MANDATORY_GEAR = [
  {
    item: 'ECE / DOT / ISI Full-Face Helmet',
    detail: 'Properly fitted chin strap. Open-face / half-helmets strictly rejected at rollout.',
  },
  {
    item: 'Armored Riding Jacket',
    detail: 'CE-rated shoulder, elbow, and back protection required even on short breakfast runs.',
  },
  {
    item: 'Full-Finger Riding Gloves',
    detail: 'Hard knuckle protection with palm slider or reinforced leather.',
  },
  {
    item: 'Riding Boots / Ankle-High Shoes',
    detail: 'Over-the-ankle sturdy footwear covering the heel and toe box. No sneakers or crocs.',
  },
  {
    item: 'Knee Guards / Riding Pants',
    detail: 'CE knee armor or strap-on hard-shell guards under heavy denim/riding trousers.',
  },
]

export const OVERNIGHT_EXTRAS = [
  {
    item: 'Hydration Pack / 2L Bladder',
    detail: 'Critical on warm NH48 & NH45 stretches to stay sharp without excessive halts.',
  },
  {
    item: 'Waterproof Rain Liner & Boot Covers',
    detail: 'Ghat weather shifts in minutes. Keep electronics in dry-bagged tail packs.',
  },
  {
    item: 'Puncture Kit & Compact Tool Roll',
    detail: 'Tubeless plug kit, portable inflator or CO2 cartridges, chain lube & spare fuse.',
  },
  {
    item: 'High-Vis Reflective Vest',
    detail: 'Mandatory for pre-dawn rollouts, fog advisories, and night sweep emergencies.',
  },
  {
    item: 'Original RC, Insurance & PUC Copies',
    detail: 'Physical or DigiLocker copies checked for state border ghat crossings.',
  },
]

export const HAND_SIGNALS = [
  {
    code: 'SIG-01',
    name: 'Single File',
    gesture: 'Left arm raised, index finger up',
    action: 'Collapse staggered formation into tight single line for ghats or narrow roads.',
  },
  {
    code: 'SIG-02',
    name: 'Staggered Formation',
    gesture: 'Left arm raised, two fingers (V)',
    action: 'Resume staggered 2-second buffer formation on open 4-lane highways.',
  },
  {
    code: 'SIG-03',
    name: 'Road Hazard',
    gesture: 'Point down with foot (right) or hand (left)',
    action: 'Alert pack to potholes, oil patches, sand, or stray cattle on that side.',
  },
  {
    code: 'SIG-04',
    name: 'Slow / Regroup',
    gesture: 'Left arm extended, palm pulsing downward',
    action: 'Ease off throttle smoothly; prepare for stop, toll, or signal halt.',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    tag: 'MEMBERSHIP',
    question: 'Who can join Bike My Trip Chennai?',
    answer:
      'Any disciplined motorcyclist in and around Chennai aged 18+ with a valid two-wheeler driving license (MCWG), legal RC, active insurance, and valid PUC. Whether you ride your first 155cc naked or a 650cc twin tourer, attitude and safety mindset matter more than engine badge.',
  },
  {
    id: 'faq-2',
    tag: 'ELIGIBILITY',
    question: 'Why the 155cc to 650cc bike rule?',
    answer:
      'Keeping the displacement band between 155cc and 650cc helps us maintain a safe, cohesive cruising speed (75–95 km/h on highways) without forcing smaller bikes past their limit or holding back large-capacity groups awkwardly. All bike styles — naked, cruiser, ADV, faired, and retro — are equally welcome.',
  },
  {
    id: 'faq-3',
    tag: 'SAFETY GEAR',
    question: 'Is full riding gear mandatory even for short ECR breakfast rides?',
    answer:
      'Yes — zero exceptions. Asphalt doesn’t care if a ride is 50 km or 500 km. Every rider (and pillion) must arrive wearing a certified full-face helmet, armored jacket, full-finger gloves, ankle-high riding boots/shoes, and knee guards or riding pants. Riders without gear will politely not be cleared at flag-off.',
  },
  {
    id: 'faq-4',
    tag: 'PAYMENTS & REFUNDS',
    question: 'What is the refund policy for free vs. paid overnight stay rides?',
    answer:
      'Free breakfast rides carry zero fee — simply notify us on WhatsApp if plans change so waitlisted riders can take your slot. For paid overnight/stay rides: 100% refund up to 7 days before flag-off, 50% credit/transfer up to 72 hours before flag-off, and non-refundable within 72 hours once estate rooms & meals are locked (slot transfer to another verified rider is allowed).',
  },
  {
    id: 'faq-5',
    tag: 'PILLIONS',
    question: 'Are pillions allowed on Bike My Trip rides?',
    answer:
      'Yes, pillions are welcome on both breakfast and stay rides provided they wear the exact same mandatory safety gear as the rider (full-face certified helmet, jacket, gloves, knee protection, and ankle boots). For paid stay rides, pillions require an individual stay slot registration.',
  },
]
