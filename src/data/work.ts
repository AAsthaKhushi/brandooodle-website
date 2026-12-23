// Case studies. Tiffinwala Co. and Mitti & Mane are Brandooodle Originals:
// invented brands, never presented as clients. Workshops and events is a set of
// self-initiated campaign ideas, also never presented as client work.

export type Img = { src: string; alt: string; wide?: boolean; caption?: string };
export type Swatch = { name: string; hex: string; ink?: string };
export type Section = { label: string; title: string; text: string; images?: Img[]; swatches?: Swatch[] };

export type Clip = { src: string; poster: string; title: string; text: string };

export type CaseStudy = {
  slug: string;
  name: string;
  kind: 'concept' | 'own' | 'client' | 'campaign';
  kindLabel: string;
  category: string[]; // filter tags on the Work page
  oneLine: string;
  industry: string;
  scope: string[];
  year: string;
  tagline: string;
  thumb: Img;
  hero: Img;
  theme: { bg: string; fg: string; accent: string };
  reel?: { src: string; poster: string; caption: string };
  clips?: { title: string; note: string; items: Clip[] }; // several short videos side by side
  cta?: { title: string; mark: string };
  intro: { brief: string; challenge: string; approach: string };
  disclaimer?: string;
  sections: Section[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'tiffinwala-co',
    name: 'Tiffinwala Co.',
    kind: 'concept',
    kindLabel: 'Concept brand · Brandooodle Originals',
    category: ['Brand kits', 'Social media', 'Animations', 'Concept brands'],
    oneLine: 'A brand for home-cooked lunches delivered to office desks.',
    industry: 'Food and daily meal delivery',
    scope: ['Brand identity', 'Packaging', 'Labels', 'Illustration', 'Social', 'Reel'],
    year: '2026',
    tagline: 'Ghar ka khaana, desk tak.',
    thumb: { src: '/work/tiffinwala/brand-cards.webp', alt: 'Tiffinwala Co. logo, brand cards and stickers in mustard, cream and brown' },
    hero: { src: '/work/tiffinwala/packaging.webp', alt: 'Tiffinwala Co. packaging range: gable box, steel tiffin, takeaway box and carry bag' },
    theme: { bg: '#FBF1DE', fg: '#3B1A10', accent: '#FBB40F' },
    reel: { src: '/work/tiffinwala/reel.mp4', poster: '/work/tiffinwala/reel-poster.webp', caption: 'Case study reel, 55 seconds' },
    intro: {
      brief: 'A home-cooked tiffin service for office workers: rajma chawal, dal tadka, phulka and a little halwa on Fridays, cooked by real home cooks and delivered by 1 PM.',
      challenge: 'Food delivery is a sea of loud apps and anonymous cloud kitchens. A homemade tiffin has to earn trust in one glance: warm enough to feel personal, organised enough to feel reliable every day.',
      approach: 'We built the identity around one object everyone knows, the stacked steel tiffin, and wrapped it in turmeric yellow, masala brown and a playful "fresh out of the kitchen" spark.',
    },
    disclaimer: 'Tiffinwala Co. is an invented brand. We made it to show what a full Brandooodle brand kit looks like for a small food business.',
    sections: [
      {
        label: 'Logo',
        title: 'A wordmark with lunch inside it.',
        text: 'A heavy, rounded wordmark carries the name. Through its centre runs a line-drawn tiffin in chilli red, so the product sits right in the logo. Behind it, a soft signature blob; above it, three quick strokes for something just packed and still warm.',
        images: [
          { src: '/work/tiffinwala/brand-cards.webp', alt: 'Tiffinwala Co. logo, brand cards and stickers', wide: true },
          { src: '/work/tiffinwala/brand-elements.webp', alt: 'Tiffinwala Co. brand elements: signature blob, checker pattern, steam and tiffin doodle', wide: true },
        ],
      },
      {
        label: 'Colour',
        title: 'A kitchen palette.',
        text: 'Four colours taken from the food itself: haldi, masala, red chilli and the cream of a fresh phulka. Mustard and brown do most of the work; red is the spice, used in small doses.',
        swatches: [
          { name: 'Tiffin Mustard', hex: '#FBB40F', ink: '#3B1A10' },
          { name: 'Masala Brown', hex: '#3B1A10', ink: '#FBF1DE' },
          { name: 'Chilli Red', hex: '#D4361B', ink: '#FBF1DE' },
          { name: 'Chai Cream', hex: '#FBF1DE', ink: '#3B1A10' },
        ],
      },
      {
        label: 'Illustration',
        title: 'The people behind every tiffin.',
        text: 'A warm line-and-fill set in thick brown outlines: the aunty at the stove, the rider on his scooter, a tiffin open beside a laptop, and a roti that doubles as a 1 PM clock.',
        images: [{ src: '/work/tiffinwala/illustrations.webp', alt: 'Illustrations of a home cook, steel tiffin, delivery rider, desk lunch and dishes', wide: true }],
      },
      {
        label: 'Packaging',
        title: 'From steel dabba to paper bag.',
        text: 'One system across every container, in two colourways: cream for everyday orders and masala brown for a richer feel. Every pack shares the blob, the check and the line "Ghar ka khaana, desk tak."',
        images: [
          { src: '/work/tiffinwala/takeaway-box.webp', alt: 'Takeaway box with tag: A little comfort, packed fresh.' },
          { src: '/work/tiffinwala/kraft-box.webp', alt: 'Kraft gift box with card: Thank you for choosing homemade.' },
          { src: '/work/tiffinwala/lunchbox.webp', alt: 'Branded steel lunchbox', wide: true },
        ],
      },
      {
        label: 'Labels',
        title: 'Every meal signed by its cook.',
        text: 'The meal label is where trust is earned. Each one names the dish, credits the home cook by name and states the packing date.',
        images: [{ src: '/work/tiffinwala/meal-labels.webp', alt: 'Meal labels naming the dish and the home cook', wide: true }],
      },
      {
        label: 'Social media',
        title: 'A feed you can set your lunch by.',
        text: 'The grid builds warmth with brand promises and value pillars. Stories sell today\'s menu, with the same template rotating through cream, brown and mustard.',
        images: [
          { src: '/work/tiffinwala/instagram-grid.webp', alt: 'Tiffinwala Co. Instagram grid' },
          { src: '/work/tiffinwala/monday-menu.webp', alt: 'Monday menu story: order by 9 AM, delivery by 1 PM' },
        ],
      },
    ],
  },
  {
    slug: 'mitti-and-mane',
    name: 'Mitti & Mane',
    kind: 'concept',
    kindLabel: 'Concept brand · Brandooodle Originals',
    category: ['Brand kits', 'Animations', 'Concept brands'],
    oneLine: 'A calm, premium botanical haircare brand, imagined from the roots up.',
    industry: 'Botanical haircare',
    scope: ['Naming', 'Brand identity', 'Packaging', 'Art direction', 'Copy guardrails', 'Reel'],
    year: '2026',
    tagline: 'From earth to everyday.',
    thumb: { src: '/work/mitti-and-mane/collection.webp', alt: 'Mitti & Mane haircare range in forest green and warm ivory' },
    hero: { src: '/work/mitti-and-mane/slide-cover.webp', alt: 'Mitti & Mane brand concept cover' },
    theme: { bg: '#EDE8D8', fg: '#354C36', accent: '#C7A76B' },
    reel: { src: '/work/mitti-and-mane/reel.mp4', poster: '/work/mitti-and-mane/reel-poster.webp', caption: 'Brand reel, 20 seconds' },
    intro: {
      brief: 'A haircare brand that keeps the heritage of bhringraj, amla, neem and rice water, but feels calm, modern and premium enough for a design-led bathroom.',
      challenge: 'Indian botanical haircare is a loud shelf. Illustrated leaves, gold seals and rows of claim badges all say "natural" the same way, and the ingredients get lost.',
      approach: 'Natural without a leaf on every label, premium without ornament. A quiet wordmark, an earthy palette and graphics borrowed from soil layers and the movement of hair.',
    },
    disclaimer: 'Mitti & Mane is a self-initiated concept, not commissioned by a client. Product visuals are AI-generated and ingredients are illustrative, not validated formulations.',
    sections: [
      {
        label: 'Name',
        title: 'Mitti, for earth. Mane, for hair.',
        text: 'Mitti is Hindi for earth and soil, where every ingredient begins. Mane is a full, healthy head of hair, where the care ends up, and a word that travels beyond India.',
      },
      {
        label: 'Logo',
        title: 'Confident, spacious and quiet.',
        text: 'We explored a floral monogram and set it aside. A bold, widely spaced uppercase wordmark works from a 50 ml serum to a billboard and lets the packaging do the talking.',
        images: [{ src: '/work/mitti-and-mane/slide-logo.webp', alt: 'Mitti & Mane wordmark on ivory and on forest green', wide: true }],
      },
      {
        label: 'Colour',
        title: 'Taken from soil, leaf and bark.',
        text: 'Forest green and warm ivory carry every pack; sage, bark and ochre are the quiet accents.',
        swatches: [
          { name: 'Forest Green', hex: '#354C36', ink: '#EDE8D8' },
          { name: 'Warm Ivory', hex: '#EDE8D8', ink: '#354C36' },
          { name: 'Sage', hex: '#A2A584', ink: '#1A1A1A' },
          { name: 'Bark', hex: '#5C4435', ink: '#EDE8D8' },
          { name: 'Ochre', hex: '#C7A76B', ink: '#1A1A1A' },
        ],
      },
      {
        label: 'Signature graphics',
        title: 'Earth contours and the movement of hair.',
        text: 'Instead of drawing leaves, the graphics borrow from flowing hair, layered soil and simple geometry. One motif leads each layout, with about 60% open space.',
        images: [{ src: '/work/mitti-and-mane/slide-graphics.webp', alt: 'Mitti & Mane patterns: flow contours, earth layers, rhythm lines, cropped geometry', wide: true }],
      },
      {
        label: 'Packaging',
        title: 'Six products, one connected family.',
        text: 'Shampoo and conditioner share complementary curves; the mask is stacked and ribbed; the exfoliant is a smooth pebble. One flowing wave near the base ties every pack together.',
        images: [
          { src: '/work/mitti-and-mane/slide-range.webp', alt: 'The six-product Mitti & Mane range', wide: true },
          { src: '/work/mitti-and-mane/flat-lay.webp', alt: 'Mitti & Mane products in a spa flat lay' },
          { src: '/work/mitti-and-mane/warm-light.webp', alt: 'Mitti & Mane products in warm light' },
        ],
      },
      {
        label: 'The ritual',
        title: 'A simple routine, not a shelf of choices.',
        text: 'Sold as three steps, Cleanse, Nourish, and Care and refresh, so a first-time buyer knows where to start and what to add next.',
        images: [{ src: '/work/mitti-and-mane/ritual.webp', alt: 'Mitti & Mane everyday hair ritual layout', wide: true }],
      },
      {
        label: 'Honest by design',
        title: 'Beautiful packs still have to tell the truth.',
        text: 'We wrote copy guardrails alongside the design: no "chemical-free" or "clinically proven" without evidence, no "guaranteed growth", and benefits written as care, not cures.',
        images: [{ src: '/work/mitti-and-mane/slide-art-direction.webp', alt: 'Mitti & Mane art direction: warm daylight, stone and quiet', wide: true }],
      },
    ],
  },
  {
    slug: 'brandooodle',
    name: 'Brandooodle',
    kind: 'own',
    kindLabel: 'Our own brand',
    category: ['Brand kits', 'Social media'],
    oneLine: 'Our own identity: three rings, one pink, and a lot of white space.',
    industry: 'Creative brand studio',
    scope: ['Logo suite', 'Colour and type', 'Guidelines', 'Social kit', 'Launch posts'],
    year: '2026',
    tagline: 'Brands, doodled to life.',
    thumb: { src: '/work/brandooodle/thumb.webp', alt: 'The Brandooodle primary logo on ink' },
    hero: { src: '/work/brandooodle/guide-cover.webp', alt: 'Brandooodle brand guidelines cover' },
    theme: { bg: '#FBF7F4', fg: '#1A1A1A', accent: '#FF3D7F' },
    intro: {
      brief: 'A name, a look and a voice for a new studio that serves small startups, small businesses and small educators.',
      challenge: 'Look creative without looking chaotic, and feel friendly to a tutor or a café owner while still feeling like a serious agency.',
      approach: 'One idea: the "ooo" in the name becomes three rings, the first one filled, like a carousel indicator or someone typing. Everything else stays calm around it.',
    },
    sections: [
      {
        label: 'Logo',
        title: 'Three rings in the middle of the name.',
        text: 'A lowercase wordmark where the "ooo" becomes three rings, the first one filled. It comes with a services line, a tagline lock-up, a short "b" mark and the rings alone.',
        images: [
          { src: '/work/brandooodle/guide-logo-versions.webp', alt: 'Brandooodle logo versions on white, cream, ink and pink', wide: true },
          { src: '/work/brandooodle/guide-b-mark.webp', alt: 'Brandooodle b mark and rings symbol', wide: true },
        ],
      },
      {
        label: 'Colour',
        title: 'Ink, cream and one bright pink.',
        text: '60% ink or cream, 30% white, 10% Doodle Pink. Every text pair is checked for contrast, and small pink text uses the deeper shade.',
        swatches: [
          { name: 'Ink', hex: '#1A1A1A', ink: '#FFFFFF' },
          { name: 'Doodle Pink', hex: '#FF3D7F', ink: '#1A1A1A' },
          { name: 'Cream', hex: '#FBF7F4', ink: '#1A1A1A' },
          { name: 'White', hex: '#FFFFFF', ink: '#1A1A1A' },
          { name: 'Deep Pink', hex: '#C2185B', ink: '#FFFFFF' },
        ],
      },
      {
        label: 'Graphic elements',
        title: 'The rings do all the work.',
        text: 'Ring patterns, carousel counters, ring bullets and a hand-drawn ring around one key word. No clip art, no emoji, no other shapes.',
        images: [{ src: '/work/brandooodle/guide-graphic-elements.webp', alt: 'Brandooodle ring pattern, counters, bullets and highlight', wide: true }],
      },
      {
        label: 'In use',
        title: 'Ready for every channel from day one.',
        text: 'Profile pictures, LinkedIn covers, business cards, email signatures and a first set of launch posts, all from the same kit we give our clients.',
        images: [
          { src: '/work/brandooodle/guide-in-use.webp', alt: 'Brandooodle brand applied to posts, profile and business cards', wide: true },
          { src: '/work/hello-world.webp', alt: 'Launch post: Brands, doodled to life.' },
          { src: '/work/carousel-3-what-we-do.webp', alt: 'Carousel slide: what we do' },
        ],
      },
    ],
  },
  {
    slug: 'workshops-and-events',
    name: 'Workshops and events',
    kind: 'campaign',
    kindLabel: 'Original concept',
    category: ['Social media', 'Animations'],
    oneLine: 'Posts and animations that make people want to turn up.',
    industry: 'Workshops, camps and events',
    scope: ['Campaign idea', 'Illustration', 'Social posts', 'Animations'],
    year: '2026',
    tagline: 'Who ate the rosogolla?',
    thumb: { src: '/work/workshops/thumb.webp', alt: 'A schoolgirl with a magnifying glass, an empty clay pot and a guilty-looking cat' },
    hero: { src: '/work/workshops/cover.webp', alt: 'Three workshop posts side by side: Who ate the rosogolla?, Which one are you? and Black ink can\'t keep a secret' },
    theme: { bg: '#FFC533', fg: '#1C1C4E', accent: '#E8432E' },
    clips: {
      title: 'The ideas, in motion.',
      note: 'Two short animations for Instagram and WhatsApp.',
      items: [
        { src: '/work/workshops/missing-rosogolla.mp4', poster: '/work/workshops/missing-rosogolla-poster.webp', title: 'The case of the missing rosogolla', text: 'A 29-second mystery with three clues and one suspicious cat.' },
        { src: '/work/workshops/loop-whorl-arch.mp4', poster: '/work/workshops/loop-whorl-arch-poster.webp', title: 'Loop, whorl, arch', text: 'Three fingerprint types in 17 seconds.' },
      ],
    },
    intro: {
      brief: 'Announce a hands-on forensic science workshop for school students, on social media.',
      challenge: 'Most workshop posts are a date, a venue and a list of topics. Students scroll past, and parents have no reason to stop.',
      approach: 'Start with something to solve. Each post opens with a question or a small surprise, and the details come after.',
    },
    disclaimer: 'This is our own concept, not client work. The school and event details are made up.',
    sections: [
      {
        label: 'Post one',
        title: 'Who ate the rosogolla?',
        text: 'Forensic science as a kitchen mystery: an empty pot, a young detective and a cat who knows something. You get the story before you read a word of detail.',
        images: [{ src: '/work/workshops/who-ate-the-rosogolla.webp', alt: 'Post: Who ate the rosogolla? A schoolgirl looks through a magnifying glass beside an empty pot and a cat' }],
      },
      {
        label: 'Post two',
        title: 'Which one are you?',
        text: 'Loop, whorl or arch. The post gets people to look at their own fingertip, so they have started learning before they sign up.',
        images: [{ src: '/work/workshops/which-one-are-you.webp', alt: 'Post: Which one are you? Loop, whorl and arch fingerprints in pink, yellow and mint' }],
      },
      {
        label: 'Post three',
        title: "Black ink can't keep a secret.",
        text: 'Black ink is a mix of colours, and water pulls them apart. One line of handwriting shows the whole experiment, for older students.',
        images: [{ src: '/work/workshops/black-ink.webp', alt: "Post: Black ink can't keep a secret. The handwritten words It wasn't me bleed into bands of colour" }],
      },
      {
        label: 'For anyone',
        title: 'Not only for schools.',
        text: 'The same thinking works for a summer camp, a pottery class, a museum day, a product launch or a team event. Tell us what is happening and who should come, and we find the fun in it.',
      },
    ],
    cta: { title: 'Planning a workshop or an event?', mark: 'workshop' },
  },
];

export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug)!;
