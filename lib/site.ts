// Site-wide constants and data for Colonel Williams Resort & Suites
// Edit values here to update phone, email, room list, etc.

export const SITE = {
  name: 'Colonel Williams Resort & Suites',
  tagline: 'Hotel in Lake George, NY',
  phone: '(518) 668-5727',
  phoneRaw: '5186685727',
  email: 'info@colonelwilliamsresort.com',
  address: '1787 U.S. 9, Lake George, NY 12845',
  addressMapUrl: 'https://maps.app.goo.gl/vAqAfbAKYT3citwt6',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d24222.795450580856!2d-73.705238!3d43.387755!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89dfc59c8b4f783d%3A0x8895ba353d9724d3!2sColonel%20Williams%20Resort%20and%20Suites!5e1!3m2!1sen!2sin!4v1756325213959!5m2!1sen!2sin',
  facebook:
    'https://www.facebook.com/people/Colonel-Williams-Resort-Suites/61579252144426/',
  youtube: 'https://www.youtube.com/@ColonelWilliamsResort/videos',
};

// Images live in /public/images/ — local paths.
// Run `node scripts/download-images.js` once to pull the real photos
// from colonelwilliamsresort.com into /public/images/.
export const IMG = '/images';

export const NAV: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'Amenities', href: '/amenities' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Story Spotlight', href: '/story-spotlight' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

export type Room = {
  slug: string;
  name: string;
  image: string;
  blurb: string;
  features: string[];
};

export const ROOMS: Room[] = [
  {
    slug: 'queen-two-queen-beds',
    name: 'Queen Room · Two Queen Beds',
    image: `${IMG}/two-queen-bed.jpg`,
    blurb: 'Comfortable room with two queen beds — perfect for families or friends.',
    features: ['Sleeps 4', 'Free Wi-Fi', 'Fridge', 'Smart TV'],
  },
  {
    slug: 'double-two-double-beds',
    name: 'Double Room · Two Double Beds',
    image: `${IMG}/double-room.jpg`,
    blurb: 'Two double beds in a clean, comfortable layout — great for short stays.',
    features: ['Sleeps 4', 'Smart TV', 'AC', 'Microwave'],
  },
  {
    slug: 'junior-suite',
    name: 'Junior Suite',
    image: `${IMG}/junior-suite.jpg`,
    blurb: 'Spacious junior suite with extra living space and a kitchenette.',
    features: ['Sleeps 4', 'Kitchenette', 'Patio', 'AC'],
  },
  {
    slug: 'deluxe-suite',
    name: 'Deluxe Suite',
    image: `${IMG}/deluxe-suite.jpg`,
    blurb: 'Our top suite — separate bedroom, two TVs, kitchenette and ample space.',
    features: ['Sleeps 5', 'Kitchenette', 'Two TVs', 'Living Area'],
  },
  {
    slug: 'king-bed',
    name: 'King Bed Room',
    image: `${IMG}/king-bed.jpg`,
    blurb: 'Plush king bed in a clean, modern room — ideal for couples.',
    features: ['Sleeps 2', 'King Bed', 'Smart TV', 'AC'],
  },
  {
    slug: 'standard-single',
    name: 'Standard Single Room',
    image: `${IMG}/standard-single-room.jpg`,
    blurb: 'Our budget-friendly standard single room — clean, quiet and cozy.',
    features: ['Sleeps 2', 'Single Bed', 'AC', 'Free Wi-Fi'],
  },
];

export const HERO_SLIDES = [
  {
    src: `${IMG}/slider/slider-1.jpg`,
    title: 'Welcome to Lake George',
    subtitle: 'Colonel Williams Resort & Suites',
  },
  {
    src: `${IMG}/slider/slider-2.jpg`,
    title: 'Family-Friendly Comfort',
    subtitle: 'Spacious Rooms · Indoor & Outdoor Pools',
  },
  {
    src: `${IMG}/slider/slider-3.jpg`,
    title: 'Your Adirondack Getaway',
    subtitle: '1787 U.S. 9 · Lake George, NY',
  },
];

export const AMENITIES = [
  { title: 'Outdoor Pool', desc: 'Cushioned lounge chairs and pool towels.' },
  { title: 'Indoor Pool', desc: 'Year-round indoor pool — even on chilly days.' },
  { title: 'Hot Tub', desc: 'Relax and unwind after a day of activities.' },
  { title: 'Sauna', desc: 'Small sauna available for guests.' },
  { title: 'BBQ Grills', desc: 'Grills available in the picnic area.' },
  { title: 'Picnic Area', desc: 'Shaded picnic tables on open grounds.' },
  { title: 'Playground', desc: 'Safe outdoor play area for kids.' },
  { title: 'Kiddie Pool', desc: 'Shallow pool for younger guests.' },
  { title: 'Basketball', desc: 'Outdoor court for guests.' },
  { title: 'Laundry Service', desc: 'On-site self-serve laundry room.' },
  { title: 'Fax Service', desc: 'Business services on request.' },
  { title: 'Photo Copying', desc: 'Photocopy services available.' },
];

export const TESTIMONIALS = [
  {
    body:
      'Just came back from a lovely one-night stay as a family. Had a suite and it was super clean, spacious and well taken care of. Kids had their own bedroom, two televisions, nice kitchenette with fridge, microwave, dishes, cutlery…',
    author: 'Amazer71',
    location: 'Montreal, Canada',
  },
  {
    body:
      'Friendly service in this family-oriented hotel. The rooms are bungalow/cottage style with patio outside the door. Lawn well maintained. Pools are well maintained. Short drive to Million Dollar Beach.',
    author: 'White R',
    location: 'Staten Island, NY',
  },
  {
    body:
      'We were really happy with our choice! Staff was accommodating, beds were very comfortable. Our bathroom was spotless. One family in our group was able to get the deluxe suite and we were floored by how gorgeous it was…',
    author: 'SarahBanana',
    location: 'Montreal, Quebec',
  },
];

export const FAQS = [
  {
    q: 'What time is check-in and check-out?',
    a: 'Check-in usually begins around 3 in the afternoon, and check-out is by 11 in the morning. If you happen to reach Lake George early, you can always stop by, stretch out after the drive, and we will do our best to get you in sooner.',
  },
  {
    q: 'Do you allow pets at the resort?',
    a: 'We love animals, but the property itself is pet-free. A lot of our returning guests have allergies, so keeping the rooms pet-free helps everyone enjoy a comfortable stay.',
  },
  {
    q: 'Is parking and Wi-Fi included?',
    a: 'Yes, both parking and Wi-Fi come at no extra charge. The Wi-Fi works across the property, and if you ever have trouble connecting, the front desk can help right away.',
  },
  {
    q: 'What amenities are available?',
    a: 'Guests can enjoy indoor and outdoor pools, a hot tub, and a small sauna. Families often use the picnic area with the BBQ grills, while kids love spending time in the playground or the kiddie pool.',
  },
  {
    q: 'Do you have a restaurant or offer breakfast?',
    a: 'We do not run a full restaurant here, but plenty of great breakfast spots and family diners are only a few minutes away. You can also bring your own food and use our outdoor picnic tables.',
  },
  {
    q: 'How far are you from Lake George Village and nearby attractions?',
    a: 'We are located roughly two miles from Lake George Village, so it is an easy five-minute drive or a short trolley ride. The trolley stops right in front of the resort throughout the day.',
  },
  {
    q: 'Can you handle group or family bookings?',
    a: 'Yes, we love to host special occasions like family reunions, wedding parties and small travel groups. Let us know your plans in advance so we can place rooms close together.',
  },
  {
    q: 'Do you provide extra beds or cribs?',
    a: 'Our larger suites have enough room to accommodate a crib or small cot. If you need special arrangements, please let us know beforehand so we can help.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'The policy can change depending on the season and the room type. Cancellations must be made 2 days prior for weekdays and 7 days prior for weekends, or a 1-night fee applies.',
  },
  {
    q: 'Are children welcome at the resort?',
    a: 'Absolutely. Families make up a big part of our guests. Children under 18 can stay free in the same room with adults.',
  },
  {
    q: 'What kinds of rooms do you offer?',
    a: 'We have smaller standard rooms with one or two beds, and larger suites with kitchenettes. Every room has air conditioning, cable TV, and a refrigerator.',
  },
  {
    q: 'Do you offer any seasonal specials or discounts?',
    a: 'Yes, we run different specials throughout the year, especially during spring and fall. Call us directly to ask about current rates.',
  },
];

export const STORIES = [
  {
    icon: '💎',
    title: 'A Hidden Gem with Exceptional Value',
    author: 'Rana Nelson',
    quote:
      "I'm low maintenance, however I think this resort is a gem and exceptional value for the price! Lovely heated pool and hot tub, even a sauna. Rooms were nice with a fridge, microwave, and excellent TV selection. Highly recommend!",
    body:
      'At Colonel Williams Resort, guests enjoy all the comforts of home — plus a few luxuries — without breaking the bank.',
  },
  {
    icon: '🏡',
    title: 'Service That Feels Personal',
    author: 'Tracy Lanphere',
    quote:
      'Close to everything. Service was excellent. Rooms smelled so good. Great people that work there. Very helpful when you need things for your room. Very accommodating.',
    body:
      'Our friendly staff goes the extra mile to make sure guests feel cared for, comfortable, and completely at ease.',
  },
  {
    icon: '👨‍👩‍👧‍👦',
    title: 'Family Fun and Spacious Grounds',
    author: 'LRNY',
    quote:
      'Good rooms, indoor and outdoor pools, smart TVs, outside patio seating, and good air conditioning. Spacious grounds with BBQ grills for family and kids, plus a small store on-site.',
    body:
      "Families love the freedom to spread out, cook together, and enjoy both indoor and outdoor activities — all within minutes of Lake George's best attractions.",
  },
  {
    icon: '🛏️',
    title: 'Comfort and Care You Can Count On',
    author: 'Shawn',
    quote:
      "The room wasn't turned down when we arrived and they immediately took care of it and did a wonderful job. The mattress was so comfortable.",
    body:
      'We pride ourselves on prompt, attentive service — ensuring every guest enjoys a clean, cozy, and restful stay.',
  },
  {
    icon: '🌞',
    title: 'Beyond Expectations, Every Time',
    author: 'Tanya Lewis',
    quote:
      'Above and beyond expectations for the price! Everything was clean, the staff was incredible, the grounds crew attentive. Clean playground, great laundry room, indoor and outdoor pool.',
    body:
      'Our mission is to exceed expectations with genuine hospitality and attention to detail.',
  },
  {
    icon: '💦',
    title: 'Rain or Shine, Pool Time!',
    author: 'Mary Everhart',
    quote:
      'We booked a room to have our kids use the pool on a hot day. The room was spotless. The pool was great, especially the indoor pool when it started to thunder.',
    body:
      "With both indoor and outdoor pools, there's always a perfect spot to relax — no matter the weather.",
  },
  {
    icon: '🏖️',
    title: 'A First Visit That Became a Tradition',
    author: 'M. Sierra',
    quote:
      'Our stay was pleasant and comfortable. The price was reasonable, room clean and spacious. The staff fixed a minor issue in seconds! Outdoor pool was clean, porch areas relaxing.',
    body:
      'Stories like these remind us why we love what we do — helping families and travelers create lifelong Lake George memories.',
  },
];

// Gallery: original colonelwilliamsresort.com/images/gallery/{n}.jpg, ids 1..36
export const GALLERY_IDS: number[] = [
  25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
];
