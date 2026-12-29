export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
  brief: string;
  idea: string;
  work: string;
  deliverables: string[];
  accent: string;
};

export const studio = {
  name: "Apex Creative",
  tagline: "Independent brand & digital studio",
  city: "London",
  founded: "2014",
  address: ["68 Rivington Street", "London EC2A 3AY", "United Kingdom"],
  email: "hello@apexcreative.studio",
  phone: "+44 20 7946 0812",
  phoneHref: "tel:+442079460812",
  hours: "Mon–Fri, 09:30–18:00 GMT",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Are.na", href: "https://www.are.na/" },
  ],
};

export const clients = [
  "Alto Outdoor",
  "Studio Forma",
  "Kiln & Co.",
  "Orbit",
  "Atelier Noma",
  "Meridian Works",
];

export const projects: Project[] = [
  {
    slug: "alto-outdoor",
    index: "01",
    title: "Alto Outdoor",
    category: "Brand identity",
    year: "2025",
    summary:
      "A mountain outfitter with nothing to prove and everything to last. Identity, packaging and a trail-ready web concept.",
    cover: "/images/alto-1.jpg",
    coverAlt: "Snow-capped peaks rising above a sea of cloud at first light",
    gallery: [
      {
        src: "/images/alto-1.jpg",
        alt: "Alpine ridgeline above a blanket of cloud",
        caption: "Photography direction — first light, never golden hour.",
      },
    ],
    brief:
      "Outdoor brands talk in superlatives: the lightest, the toughest, the fastest. Alto wanted the opposite. We were asked to build an outfitter that says less and means more — gear that earns its place on the trail, and a brand a hiker would trust at four thousand metres.",
    idea:
      "The landscape set the rules. A tall, condensed wordmark stands like a flag on a ridge; the palette is pulled straight from the trail — terracotta, stone and one signal orange reserved for decisions. Photography was directed toward early light, weathered fabric and honest wear.",
    work:
      "We built the identity from the type up: wordmark, type scale, colour, labelling and a full packaging language that reads as clearly on a jacket hem as it does on a shipping crate. The web concept borrows its logic from trail signage — wayfinding first, decoration last.",
    deliverables: [
      "Brand strategy & positioning",
      "Wordmark & typography system",
      "Packaging & label language",
      "Photography direction",
      "Web concept & design system",
    ],
    accent: "#ff4d00",
  },
  {
    slug: "studio-forma",
    index: "02",
    title: "Studio Forma",
    category: "Art direction",
    year: "2025",
    summary:
      "Furniture made the way a watchmaker makes movements. A material-led identity that treats construction as the artwork.",
    cover: "/images/forma-1.jpg",
    coverAlt: "A quiet modern interior with a long table, glass wall and staircase",
    gallery: [
      {
        src: "/images/forma-1.jpg",
        alt: "Open-plan interior with concrete floors and timber joinery",
        caption: "Showroom direction — concrete, oak, daylight.",
      },
      {
        src: "/images/forma-2.jpg",
        alt: "A black angled floor lamp against a pale wall",
        caption: "Object No. 4 — the Studio Lamp.",
      },
      {
        src: "/images/forma-3.jpg",
        alt: "A grey sofa with teal cushions in a bright room",
        caption: "The everyday room, photographed as found.",
      },
    ],
    brief:
      "Furniture brands sell aspiration — the perfect room, the perfect life. Forma wanted to sell the process. The challenge was to make making itself the luxury, and to build an identity that felt hand-finished rather than machine-perfect.",
    idea:
      "We took the studio floor as our source material: drafting marks, joinery diagrams, material samples and dimension lines. Technical annotation became the decorative language — nothing is ornament unless it is also information.",
    work:
      "The system moves between two registers — specification and editorial. Spec sheets, price lists and delivery notes are typeset like drawings; the catalogue and lookbook are given the pace of a design journal. Every photograph shows an object in use, in real light.",
    deliverables: [
      "Art direction & visual language",
      "Identity & typographic system",
      "Print & specification collateral",
      "Studio photography direction",
      "Material & texture library",
    ],
    accent: "#1b1b18",
  },
  {
    slug: "kiln-and-co",
    index: "03",
    title: "Kiln & Co.",
    category: "Brand identity",
    year: "2024",
    summary:
      "A ceramics studio with clay on its hands. Naming, identity and packaging for a small-batch maker going wholesale.",
    cover: "/images/kiln-1.jpg",
    coverAlt: "Hands shaping wet clay on a potter's wheel",
    gallery: [
      {
        src: "/images/kiln-1.jpg",
        alt: "Hands centring clay on the wheel",
        caption: "Process is the hero: every label starts at the wheel.",
      },
      {
        src: "/images/kiln-2.jpg",
        alt: "Cream and sand-toned stoneware cups on a white shelf",
        caption: "The Cup No. 2 — glazed in oat and honey.",
      },
      {
        src: "/images/kiln-3.jpg",
        alt: "Three grey stoneware vases against a dark wall",
        caption: "Vase series — slate glaze on speckled stoneware.",
      },
    ],
    brief:
      "Kiln & Co. had outgrown the farmers' market. Their pots were beautiful; their brand was a handwritten sticker. They needed an identity that could sit confidently in a design shop in Copenhagen without losing the fingerprints.",
    idea:
      "We named the pieces like editions and let the variation do the talking. Each vessel carries a stamped maker's mark, a glaze code and the date it left the kiln. The palette takes its cue from the shelf: oat, honey, slate and a deep firing brown.",
    work:
      "A full identity and a modular label system printed on uncoated stock. The website is arranged like a shelf, not a grid of boxes — each piece photographed against its own glaze. A wholesale catalogue and care cards completed the system.",
    deliverables: [
      "Naming & brand strategy",
      "Identity & maker's mark",
      "Modular label system",
      "Wholesale catalogue",
      "E-commerce art direction",
    ],
    accent: "#8c5a3a",
  },
  {
    slug: "orbit",
    index: "04",
    title: "Orbit",
    category: "Digital product",
    year: "2024",
    summary:
      "A research platform that wanted to feel like the product: precise, quiet and fast. Brand, site and a full component library.",
    cover: "/images/orbit-1.jpg",
    coverAlt: "Soft violet and blue spheres floating in gradient light",
    gallery: [
      {
        src: "/images/orbit-1.jpg",
        alt: "Abstract three-dimensional spheres in soft gradient light",
        caption: "The orbit motif — data in, insight out.",
      },
      {
        src: "/images/orbit-2.jpg",
        alt: "A flowing gradient of violet, orange and cyan",
        caption: "Colour system — one deep ink, one warm spectrum.",
      },
    ],
    brief:
      "Research software companies write for procurement committees. Orbit wanted to speak to researchers first — people who value clarity, speed and tools that respect their time.",
    idea:
      "One device organises everything: the orbit. Every page is arranged as a system of things in motion, drawn with clean geometry and restrained movement. Typography does the heavy lifting; colour is a rare event.",
    work:
      "A brand identity, marketing site and 40-component design library, documented so the in-house team could ship without us in the room. Motion principles are short enough to memorise: things enter along their axis, settle once, and never bounce.",
    deliverables: [
      "Information architecture",
      "Interface design & component library",
      "Interaction & motion principles",
      "Documentation site concept",
      "Design system handoff",
    ],
    accent: "#5b3df5",
  },
  {
    slug: "atelier-noma",
    index: "05",
    title: "Atelier Noma",
    category: "Art direction",
    year: "2025",
    summary:
      "A slow-fashion atelier in Copenhagen. Seasonal campaign, lookbook and art direction built around fabric and patience.",
    cover: "/images/atelier-1.jpg",
    coverAlt: "Sage green satin garments hanging on wooden hangers",
    gallery: [
      {
        src: "/images/atelier-1.jpg",
        alt: "Sage satin on wooden hangers",
        caption: "Season 03 — washed satin in eucalyptus.",
      },
      {
        src: "/images/atelier-2.jpg",
        alt: "A model in a belted camel coat on stone steps",
        caption: "The Wrap Coat, photographed on location.",
      },
      {
        src: "/images/atelier-3.jpg",
        alt: "A rack of neutral knitwear and outerwear",
        caption: "The studio rail — oatmeal, bone, camel.",
      },
    ],
    brief:
      "Atelier Noma releases two small collections a year and will not hurry either. The studio wanted art direction that felt like a quarterly journal — considered, textural and unhurried — rather than a seasonal campaign that expires.",
    idea:
      "We built each collection around a single word. Season 03 was 'weight': the drape of washed satin, the density of boiled wool, the quiet heft of a coat you keep for a decade. Every image had to show fabric doing something — falling, folding, moving.",
    work:
      "Casting, location, styling, typography and layout across print lookbook, digital campaign and the atelier's product pages. We wrote the copy too — plain, specific, free of fashion babble.",
    deliverables: [
      "Campaign concept & art direction",
      "Lookbook design & typesetting",
      "Casting, location & styling",
      "Digital campaign templates",
      "Copy & product writing",
    ],
    accent: "#78693f",
  },
  {
    slug: "meridian-works",
    index: "06",
    title: "Meridian Works",
    category: "Brand identity",
    year: "2026",
    summary:
      "An architecture practice named after a line. Identity, signage and a portfolio site built on a grid you can feel.",
    cover: "/images/meridian-1.jpg",
    coverAlt: "A curving white façade with a repeating louvred pattern against blue sky",
    gallery: [
      {
        src: "/images/meridian-1.jpg",
        alt: "A curved louvred building façade against blue sky",
        caption: "Façade study — repetition as rhythm.",
      },
      {
        src: "/images/meridian-2.jpg",
        alt: "A faceted white contemporary building against an overcast sky",
        caption: "Public works — the northern civic wing.",
      },
      {
        src: "/images/meridian-3.jpg",
        alt: "Black and white view between looming office towers",
        caption: "The city as elevation.",
      },
    ],
    brief:
      "Meridian Works builds civic buildings: libraries, bridges, a bus station that won awards. Their old website showed clip-art skylines. They wanted a brand that could stand beside their drawings and not flinch.",
    idea:
      "A meridian is a line of reference. We made one: a single hairline rule that divides every surface the brand owns, at a fixed ratio of 1:1.618. The wordmark is set in three weights of one typeface, spaced like a drawing schedule.",
    work:
      "Identity, stationery, site hoardings, wayfinding and a portfolio site modelled on a drawing sheet — generous margins, a fixed grid, captions in the smallest legible size. Projects are presented as a numbered index, never as a sales pitch.",
    deliverables: [
      "Brand identity & wordmark",
      "Wayfinding & site graphics",
      "Stationery & drawing templates",
      "Portfolio web design",
      "Tender brochure system",
    ],
    accent: "#1c3f94",
  },
];

export const services = [
  {
    number: "01",
    title: "Brand strategy",
    lead: "Decide what you stand for — and what you won't do.",
    body:
      "Before a single mark is drawn, we find out what the brand actually is. Not a deck of adjectives; the hard, useful work of deciding who you are for, what you promise and where you will refuse to go. We run the workshop, then write the short version everyone can remember.",
    deliverables: [
      "Positioning & audience research",
      "Brand architecture",
      "Messaging & voice principles",
      "Naming & concept testing",
      "Strategy workshop facilitation",
    ],
  },
  {
    number: "02",
    title: "Visual identity",
    lead: "A system built to last a decade, not a campaign cycle.",
    body:
      "Wordmark, type, colour and the rules that hold them together — flexible enough for a favicon, strong enough for the side of a building. We design identities a small team can actually use, beautifully, without us in the room.",
    deliverables: [
      "Wordmark & logo system",
      "Typography & colour systems",
      "Identity guidelines",
      "Packaging & print",
      "Signage & environmental graphics",
    ],
  },
  {
    number: "03",
    title: "Digital experience",
    lead: "Websites and products designed as editorial objects.",
    body:
      "Fast, considered and honest. We plan information architecture before pixels, write interfaces that respect the reader's time and leave behind a design system that keeps things coherent as the product grows. Accessibility is the starting point, not a feature.",
    deliverables: [
      "UX strategy & information architecture",
      "Interface design & prototyping",
      "Design systems & component libraries",
      "Front-end build direction",
      "Content & accessibility review",
    ],
  },
  {
    number: "04",
    title: "Art direction",
    lead: "Images, words and layouts that speak in one voice.",
    body:
      "Campaigns, lookbooks, photography and editorial. We direct the whole frame — cast, location, light, type and copy — so that every surface looks like it came from the same mind. Then we write the production plan that gets it shot.",
    deliverables: [
      "Campaign concept & direction",
      "Photography & film direction",
      "Editorial design & typesetting",
      "Copywriting & content strategy",
      "Launch & rollout planning",
    ],
  },
];

export const process = [
  {
    step: "01",
    title: "Listen",
    text: "Two weeks of questions. We read everything, talk to your customers and find the one thing only you can say.",
  },
  {
    step: "02",
    title: "Frame",
    text: "A written strategy, one page long. If it needs ten pages to explain, it isn't a position yet.",
  },
  {
    step: "03",
    title: "Make",
    text: "Design in the open, in weekly reviews. One direction, pushed properly, rather than six safe ones.",
  },
  {
    step: "04",
    title: "Hand over",
    text: "Files, guidelines and a working system. We stay close for a month after launch — and we answer the phone after that.",
  },
];

export const team = [
  { name: "Mara Ellison", role: "Founder, Creative Director", note: "Previously brand lead at a century-old publishing house. Believes a logo is the least interesting part of an identity." },
  { name: "Theo Okafor", role: "Strategy Director", note: "Ex-journalist. Writes the one-pager, asks the awkward question, keeps the work honest." },
  { name: "Ines Duarte", role: "Design Director", note: "Type obsessive. Sets everything in two weights and somehow makes it feel like plenty." },
  { name: "Callum Reid", role: "Digital Director", note: "Builds the prototypes and the design systems. Allergic to decoration without a job." },
  { name: "Yuki Tanabe", role: "Art Director", note: "Photography, film and styling. Shoots at first light and still makes it look unhurried." },
  { name: "Priya Sethi", role: "Producer", note: "Runs the studio calendar, the print proofs and the budgets. Nothing ships late." },
];

export const facts = [
  { label: "Founded", value: "2014" },
  { label: "Studio", value: "London" },
  { label: "Team", value: "11 people" },
  { label: "Practice", value: "Brand, digital, art direction" },
];

export const conceptNote =
  "The projects shown here are self-initiated studio concepts — built to test ideas and sharpen craft. No client metrics or awards are claimed.";
