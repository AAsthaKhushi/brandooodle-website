// Single source for contact details and services.
// Mirrors brand-kit/SERVICES.md. The site never shows prices.

export const contact = {
  // WhatsApp buttons go to the first number; both are shown as contact numbers.
  phones: [
    { label: '+91 92048 67393', href: 'tel:+919204867393' },
  ],
  // WhatsApp enquiries. Buttons open the first number; both are listed on the
  // Contact page and in the footer.
  whatsapps: [
    { label: '+91 91175 81223', number: '919117581223' },
    { label: '+91 81498 55502', number: '918149855502' },
  ],
  email: 'business@brandooodle.co.in',
  instagram: 'https://www.instagram.com/brandooodle_official/',
  instagramHandle: '@brandooodle_official',
  linkedin: '', // add the LinkedIn page URL when it is ready
};

// Enquiry form delivery (FormSubmit). The first submission sends a one-time
// activation email to this inbox; click it once and every enquiry after that arrives.
export const formEndpoint = 'https://formsubmit.co/ajax/business@brandooodle.co.in';

export const waLink = (text = "Hi Brandooodle! I'd like to talk about my brand.") =>
  `https://wa.me/${contact.whatsapps[0].number}?text=${encodeURIComponent(text)}`;
export const waLinkTo = (number: string, text = "Hi Brandooodle! I'd like to talk about my brand.") =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

// Main menu. `menu` adds a dropdown (filled in by the layout for Services and Work).
export const nav: { href: string; label: string; menu?: 'services' | 'work' }[] = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services', menu: 'services' },
  { href: '/small-business/', label: 'For businesses' },
  { href: '/educators/', label: 'For educators' },
  { href: '/work/', label: 'Work', menu: 'work' },
  { href: '/originals/', label: 'Originals' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export type Service = {
  id: string;
  name: string;
  short: string;
  pitch: string;
  includes: string[];
  suits: string;
  note?: string;
};

export const services: Service[] = [
  {
    id: 'brand-setup',
    name: 'Brand setup',
    short: 'Logo, colours, fonts, templates',
    pitch: 'Look like a real brand from day one. We build your identity from scratch, so every post, card and profile looks like it belongs to you.',
    includes: [
      'Logo and its variants, made for screens and print',
      'Colour palette and fonts',
      'A short tagline',
      'Social profiles set up: profile picture, bio and banners',
      'Ready-to-use post templates',
    ],
    suits: 'Startups, new businesses and new tutors',
    note: 'One-time',
  },
  {
    id: 'brand-management',
    name: 'Brand management',
    short: 'Consistent everywhere you show up',
    pitch: 'Keep your brand consistent as it grows. Every post, ad and print piece looks and sounds like the same brand.',
    includes: [
      'Your brand guidelines, looked after and kept up to date',
      'Visuals checked and approved before they go out',
      'Assets refreshed as you grow',
      'One look and voice across posts, ads and print',
    ],
    suits: 'Growing businesses showing up on many channels',
  },
  {
    id: 'social-media',
    name: 'Social media management',
    short: 'Posts, reels and stories every week',
    pitch: 'We run your Instagram, LinkedIn, X and Facebook, plus YouTube and Shorts for educators, so you can get on with your work.',
    includes: [
      'A monthly content calendar',
      'Everyday posts, carousels, reels, stories and captions',
      'Scheduling and basic community replies',
      'A simple monthly performance report',
    ],
    suits: 'Every brand that wants to show up every week',
    note: 'Plans of 1, 3 or 6 months',
  },
  {
    id: 'marketing',
    name: 'Marketing and performance ads',
    short: 'Meta, Google and YouTube ads',
    pitch: 'Reach the right people with ads that are planned, made and reported on properly.',
    includes: [
      'Paid ads on Meta (Instagram and Facebook), Google and YouTube',
      'Ad creatives, targeting, running the campaigns and reports',
      'A digital marketing strategy: positioning, audience, channels and a growth plan',
      'Growth Combo: social media and ads together, for less',
    ],
    suits: 'Businesses ready to grow their reach',
    note: 'You pay the ad spend directly to the platform',
  },
  {
    id: 'animations',
    name: 'Animations',
    short: 'Logo, explainer and learning videos',
    pitch: 'Logo animations, explainer and promo reels, and learning animations for educators, voiced in English, Hindi or Hinglish.',
    includes: [
      'Logo animations',
      'Explainer and promo reels',
      'Learning animations for Class 8 to 12, JEE and NEET: theory and solved questions',
      'Voice-over in your own voice or an AI voice',
    ],
    suits: 'Educators, launches and product explainers',
  },
  {
    id: 'ai-content',
    name: 'AI content',
    short: 'More posts, visuals and voice-overs, faster',
    pitch: 'Meta AI and AI-assisted content to make more posts, visuals and voice-overs, faster, always checked by a person before you see it.',
    includes: [
      'AI-assisted visuals and post variations',
      'Meta AI content for your channels',
      'AI voice-overs in English, Hindi or Hinglish',
    ],
    suits: 'Brands that need more content, more often',
  },
];

export const process = [
  { name: 'Discover', text: 'A short chat about your business, your audience and your goals.' },
  { name: 'Design', text: 'We set up or refresh your brand so everything looks like you.' },
  { name: 'Create', text: 'Posts, ads and videos every month. You approve before anything goes out.' },
  { name: 'Grow', text: 'We post, run ads, check what worked, and do more of it.' },
];

export const animationSteps = [
  { name: 'You share', text: 'The chapter, notes or questions' },
  { name: 'We script', text: 'Clear, short and checked with you' },
  { name: 'We voice', text: 'English, Hindi or Hinglish' },
  { name: 'We animate', text: 'Simple visuals that explain' },
  { name: 'You approve', text: 'Nothing goes out without your OK' },
];

export const promises = [
  { name: 'No fake followers, likes or reviews', text: 'Real people only. Bought numbers hurt your brand and your reach.' },
  { name: 'Nothing goes live without you', text: 'You approve every post. Educators approve all academic content.' },
  { name: 'Careful with data', text: "Student data is handled with care, and we need a parent's consent for anyone under 18." },
  { name: 'No made-up guarantees', text: "We won't promise ranks, results or viral posts. We show you what worked, honestly." },
];

export const faqs = [
  { q: 'How much does it cost?', a: 'Every brand needs something different, so we send a clear quote after a free intro call. You know exactly what you get and what it costs before we start.' },
  { q: 'Do I have to sign a long contract?', a: 'No. Social media plans run for 1, 3 or 6 months, and Brand setup is a one-time project.' },
  { q: 'Which languages do you work in?', a: 'English, Hindi and Hinglish, for posts, captions and voice-overs.' },
  { q: 'Will you guarantee followers, leads or student ranks?', a: "No. Nobody honest can. We promise real work, real people and clear reports on what's working." },
  { q: 'Who checks academic content?', a: 'You do. Educators approve every script and video before it is published.' },
  { q: 'Which platforms do you manage?', a: 'Instagram, LinkedIn, X and Facebook, plus YouTube and Shorts for educators. Ads run on Meta, Google and YouTube.' },
  { q: 'How do we get started?', a: 'Send us a message on WhatsApp or fill in the enquiry form. We will set up a free intro call.' },
];
